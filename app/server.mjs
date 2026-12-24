import {OverlayControl} from './overlay-control.mjs';
import http from 'node:http';
import { UpdateChecker } from './updates.mjs';
import { NetworkAccess } from './network.mjs';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { spawn } from 'node:child_process';
import { isSea, getAsset } from 'node:sea';
import grpc from '@grpc/grpc-js';
import loader from '@grpc/proto-loader';
import { TelemetryState } from './state.mjs';
import { catalog } from './catalog.mjs';
import { resolveSdkDirectory } from './sdk-path.mjs';
import { SettingsStore,SettingsError } from './settings.mjs';

const packaged = isSea();
const root = path.dirname(packaged ? process.execPath : fileURLToPath(import.meta.url));
const port = Number(process.env.SCDDB_PORT || process.env.CITIZEN_HUD_PORT || 29420);
const origin = `http://127.0.0.1:${port}`;
const updates=new UpdateChecker('0.8.5-beta');
const adminToken = crypto.randomBytes(32).toString('hex');
const dataDir = process.env.SCDDB_DATA || process.env.CITIZEN_HUD_DATA || path.join(process.env.LOCALAPPDATA || root, 'SCDDB');
fs.mkdirSync(dataDir, { recursive: true });
const legacyDataDir=path.join(process.env.LOCALAPPDATA||root,'CitizenHUD');
if(!process.env.SCDDB_DATA&&!process.env.CITIZEN_HUD_DATA)for(const file of ['passphrase.dpapi','display-settings.json','language.txt']){const old=path.join(legacyDataDir,file),dest=path.join(dataDir,file);if(!fs.existsSync(dest)&&fs.existsSync(old))fs.copyFileSync(old,dest);}
const secretFile = path.join(dataDir, 'passphrase.dpapi');
const displaySettings=new SettingsStore(dataDir),settingsToken=crypto.randomBytes(32).toString('hex');
const schemaRoot = path.join(resolveSdkDirectory(root),'crates/sc-telemetry-proto/proto');
const loadOptions = { includeDirs: [schemaRoot], longs: String, enums: Number, defaults: true, oneofs: true };
const definition = packaged
  ? loader.fromJSON(JSON.parse(getAsset('sdk.json', 'utf8')), loadOptions)
  : loader.loadSync(path.join(schemaRoot, 'sc/game/telemetry/v1/api.proto'), loadOptions);
const Service = grpc.loadPackageDefinition(definition).sc.game.telemetry.v1.GameTelemetryService;
const gameEndpoint = process.env.SCDDB_GAME_ENDPOINT || process.env.CITIZEN_HUD_GAME_ENDPOINT || '127.0.0.1:2942';
if (!/^127\.0\.0\.1:\d+$/.test(gameEndpoint)) throw new Error('Nur lokale Spielverbindungen erlaubt.');
const state = new TelemetryState(),overlayControl=new OverlayControl();
let client, call, retry, demoTimer, secret = '', status = 'Nicht verbunden', demo = false, generation = 0, triggerableActions = [];
let shutdown = false;
const streams = new Set();
const json = (res, code, body) => { res.writeHead(code, { 'Content-Type': 'application/json; charset=utf-8' }); res.end(JSON.stringify(body)); };
function dpapi(value, decrypt = false) {
  return new Promise((resolve, reject) => {
    const prelude = '[void][Reflection.Assembly]::LoadWithPartialName("System.Security");$v=[Console]::In.ReadToEnd();';
    const script = prelude + (decrypt
      ? 'try{$b=[Security.Cryptography.ProtectedData]::Unprotect([Convert]::FromBase64String($v),$null,[Security.Cryptography.DataProtectionScope]::CurrentUser);[Console]::Out.Write([Text.Encoding]::UTF8.GetString($b))}catch{exit 1}'
      : 'try{$b=[Security.Cryptography.ProtectedData]::Protect([Text.Encoding]::UTF8.GetBytes($v),$null,[Security.Cryptography.DataProtectionScope]::CurrentUser);[Console]::Out.Write([Convert]::ToBase64String($b))}catch{exit 1}');
    const proc = spawn('powershell.exe', ['-NoProfile', '-NonInteractive', '-Command', script], { windowsHide: true, stdio: ['pipe', 'pipe', 'ignore'] });
    let output = ''; proc.stdout.on('data', chunk => output += chunk);
    proc.on('error', reject); proc.on('close', code => code === 0 ? resolve(output.trim()) : reject(new Error('Windows-Speicherung fehlgeschlagen')));
    proc.stdin.end(value);
  });
}
function stopConnection() {
  generation++; clearTimeout(retry); clearInterval(demoTimer); demoTimer = null;
  const old = call; call = null; old?.cancel(); client?.close(); client = null;
  state.reset(); overlayControl.reset(); demo = false; triggerableActions = [];
}
function connect() {
  stopConnection();
  const active = generation;
  function dial() {
    if (active !== generation || shutdown) return;
    status = 'Warte auf Star Citizen …';
    client = new Service(gameEndpoint, grpc.credentials.createInsecure(), {
      'grpc.max_receive_message_length': 4 * 1024 * 1024,
    });
    const metadata = new grpc.Metadata(); metadata.set('authorization', `Bearer ${secret}`);
    client.listTriggerableActions({}, metadata, (err, response) => {
      if (active !== generation) return;
      triggerableActions = err ? [] : (response?.actions || []).map(action => ({ actionName: action.actionName, category: action.category || 'Sonstige', holdable: Boolean(action.holdable) }));
    });
    const stream = client.telemetryStream({}, metadata); call = stream;
    let ended = false;
    const finish = err => {
      if (ended || active !== generation) return; ended = true;
      state.reset(); overlayControl.reset(); client?.close(); client = null; call = null;
      if (err?.code === grpc.status.UNAUTHENTICATED) {
        status = 'Passphrase abgelehnt. Bitte neu eingeben.'; return;
      }
      status = 'Verbindung getrennt. Neuer Versuch …'; retry = setTimeout(dial, 2000);
    };
    stream.on('data', frame => { if (active === generation && !ended) { state.consume(frame); status = 'Mit Star Citizen verbunden'; } });
    stream.on('error', finish); stream.on('end', () => finish());
  }
  dial();
}
function startDemo() {
  stopConnection(); demo = true; status = 'DEMO – simulierte Daten'; let tick = 0;
  demoTimer = setInterval(() => {
    tick++; const pilot = Math.floor(tick / 100) % 2 === 0;
    state.consume({ header: { sequence: String(tick) }, game: { state: 3 },
      actor: { state: { crewRole: pilot ? 1 : 0, locomotion: pilot ? 3 : 1, playerName: 'DEMO' },
        vitals: { heartRate:72+12*Math.sin(tick/14)+3*Math.sin(tick/4),health: { current: 100 - (Math.floor(tick / 10) % 6) * 7, max: 100 } } },
      vehicle: pilot ? { state: { type: 1, name: 'DEMO', className: 'DEMO', health: 1 - (Math.floor(tick / 20) % 5) * 0.05,
        shields: { level: 1 - (Math.floor(tick / 10) % 8) * 0.08 }, flight: { instruments: { speed: 220 + 100 * Math.sin(tick / 20) } } } } : undefined,
    });
  }, 100);
}
function openDesktop(url) {
  if (process.argv.includes('--headless')) return;
  const edge = path.join(process.env['ProgramFiles(x86)'] || 'C:/Program Files (x86)', 'Microsoft/Edge/Application/msedge.exe');
  const proc = fs.existsSync(edge)
    ? spawn(edge, [`--app=${url}`, '--window-size=1100,900'], { detached: true, stdio: 'ignore' })
    : spawn('rundll32.exe', ['url.dll,FileProtocolHandler', url], { detached: true, stdio: 'ignore' });
  proc.on('error', () => {}); proc.unref();
}
async function body(req) {
  let value = ''; for await (const chunk of req) { value += chunk; if (value.length > 4096) throw new Error('Anfrage zu groß'); }
  return JSON.parse(value || '{}');
}
const handler = async (req, res) => {
  const requestOrigin=req.scddbLanOrigin||origin;
  res.setHeader('Cache-Control', 'no-store'); res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Content-Security-Policy', "default-src 'self'; style-src 'self'; script-src 'self'; connect-src 'self'; frame-ancestors 'self'; form-action https://www.paypal.com");
  if (!req.scddbLanOrigin && req.headers.host !== `127.0.0.1:${port}`) return json(res, 403, { error: 'Ungültiger Host' });
  const url = new URL(req.url, origin);
  try {
    if (url.pathname === '/health' && req.method === 'GET') return json(res, 200, { app: 'scddb', version: '0.8.5-beta' });
    if (url.pathname === '/actions' && req.method === 'GET') return json(res, 200, { enabled: triggerableActions.length > 0, actions: triggerableActions });
    if (url.pathname === '/updates' && req.method === 'GET') return json(res,200,updates.snapshot());
    if (url.pathname === '/catalog' && req.method === 'GET') return json(res, 200, catalog);
    if (url.pathname === '/settings' && req.method === 'GET') return json(res,200,displaySettings.snapshot());
    if (url.pathname === '/api/ui-session' && req.method === 'POST') {
      if(req.headers['x-scddb-ui']!=='1'||(req.headers.origin!==requestOrigin&&req.headers['sec-fetch-site']!=='same-origin'))return json(res,403,{error:'origin'});
      return json(res,200,{token:settingsToken});
    }
    if (url.pathname === '/api/action') {
      if(req.method!=='POST'||req.headers['x-settings-token']!==settingsToken||(req.headers.origin&&req.headers.origin!==requestOrigin))return json(res,403,{error:'origin'});
      const input=await body(req),action=triggerableActions.find(v=>v.actionName===input.actionName);if(!action||!client||demo)return json(res,409,{error:'action-unavailable'});
      const metadata=new grpc.Metadata();metadata.set('authorization','Bearer '+secret);
      return client.triggerGameAction({actionName:action.actionName},metadata,{deadline:Date.now()+3000},(err,response)=>{if(err)return json(res,502,{error:'action-failed'});if(Number(response.status)===1)overlayControl.actionSucceeded(action.actionName);json(res,200,{ok:Number(response.status)===1,status:Number(response.status)});});
    }
    if (url.pathname === '/api/settings' || url.pathname === '/api/desktop/dashboard') {
      if(req.method!=='POST'||req.headers['x-settings-token']!==settingsToken||(req.headers.origin&&req.headers.origin!==requestOrigin))return json(res,403,{error:'origin'});
      const input=await body(req);
      if(url.pathname==='/api/settings'){
        try{const result=displaySettings.apply(input);if(input.op==='window-recover')overlayControl.reactivate();return json(res,200,result);}catch(e){if(e instanceof SettingsError)return json(res,400,{error:e.code});throw e;}
      }
      const desktop=path.join(root,'SCDDB.exe');
      if(!packaged||!fs.existsSync(desktop))return json(res,409,{error:'desktop'});
      const dashboardProcess=spawn(desktop,['--dashboard'],{detached:true,stdio:'ignore',windowsHide:false});dashboardProcess.on('error',()=>{});dashboardProcess.unref();
      return json(res,200,{ok:true});
    }
    if (url.pathname === '/events' && req.method === 'GET') {
      res.writeHead(200, { 'Content-Type': 'text/event-stream', Connection: 'keep-alive' }); res.write(': connected\n\n');
      streams.add(res); req.on('close', () => streams.delete(res)); return;
    }
    if (url.pathname.startsWith('/api/')) {
      if (req.headers['x-admin-token'] !== adminToken || (req.headers.origin && req.headers.origin !== requestOrigin)) return json(res, 403, { error: 'Einrichtungsfenster über die Verknüpfung öffnen.' });
      if (req.method !== 'POST') return json(res, 405, { error: 'POST erforderlich' });
      const input = await body(req);
      if (url.pathname === '/api/network') {
        if(input.enabled===true&&input.consent!==true)return json(res,400,{error:'consent'});
        try{if(input.enabled===true)return json(res,200,await network.enable());network.disable();return json(res,200,await network.status());}catch(e){return json(res,409,{error:e.code||e.message});}
      }
      if (url.pathname === '/api/network/status') return json(res,200,await network.status());
      if (url.pathname === '/api/connect') {
        if (typeof input.passphrase !== 'string' || !/^[\x21-\x7e](?:[\x20-\x7e]{0,126}[\x21-\x7e])?$/.test(input.passphrase)) return json(res, 400, { error: 'Passphrase: 1–128 druckbare ASCII-Zeichen, außen keine Leerzeichen.' });
        if (input.remember) fs.writeFileSync(secretFile, await dpapi(input.passphrase), { mode: 0o600 });
        else if (fs.existsSync(secretFile)) fs.unlinkSync(secretFile);
        secret = input.passphrase; connect(); return json(res, 200, { ok: true });
      }
      if (url.pathname === '/api/demo') { startDemo(); return json(res, 200, { ok: true }); }
      if (url.pathname === '/api/disconnect') { stopConnection(); status = 'Nicht verbunden'; return json(res, 200, { ok: true }); }
      if (url.pathname === '/api/stop') { json(res, 200, { ok: true }); setTimeout(close, 100); return; }
      return json(res, 404, { error: 'Unbekannte Aktion' });
    }
    if (req.method !== 'GET') return json(res, 405, { error: 'GET erforderlich' });
    const assets = { '/tile-catalog.js':['tile-catalog.js','text/javascript'], '/tile-editor.js':['tile-editor.js','text/javascript'], '/tile-presentation.js':['tile-presentation.js','text/javascript'], '/overlay-policy.js':['overlay-policy.js','text/javascript'], '/window-options.js':['window-options.js','text/javascript'], '/layout.js':['layout.js','text/javascript'], '/dashboard':['dashboard.html','text/html'], '/network-ui.js':['network-ui.js','text/javascript'], '/update-ui.js':['update-ui.js','text/javascript'], '/dashboard-tabs.js':['dashboard-tabs.js','text/javascript'], '/dashboard.js':['dashboard.js','text/javascript'], '/dashboard.css':['dashboard.css','text/css'], '/instrument.js':['instrument.js','text/javascript'], '/settings-client.js':['settings-client.js','text/javascript'], '/i18n.js':['i18n.js','text/javascript'], '/locales.json':['locales.json','application/json'], '/history.js': ['history.js','text/javascript'], '/': ['index.html', 'text/html'], '/overlay': ['overlay.html', 'text/html'], '/app.js': ['app.js', 'text/javascript'], '/overlay.js': ['overlay.js', 'text/javascript'], '/themes.js': ['themes.js', 'text/javascript'], '/style.css': ['style.css', 'text/css'] };
    for (const [file,mime] of [['projekt1492.jpeg','image/jpeg'],['paypal-donate.gif','image/gif'],['paypal-donate-en.gif','image/gif'],['paypal-donate-fr.gif','image/gif'],['scddb-icon-128.png','image/png'],['scddb.ico','image/x-icon'],['scddb-icon-192.png','image/png'],['scddb-icon-256.png','image/png'],['scddb-logo.png','image/png']]) assets['/branding/'+file]=['branding/'+file,mime];
    const asset = assets[url.pathname]; if (!asset) return json(res, 404, { error: 'Nicht gefunden' });
    res.writeHead(200, { 'Content-Type': asset[1] + (asset[1].startsWith('image/') ? '' : '; charset=utf-8') });
    if (packaged) res.end(Buffer.from(getAsset('public/' + asset[0])));
    else fs.createReadStream(path.join(root, 'public', asset[0])).pipe(res);
  } catch { if (!res.headersSent) json(res, 500, { error: 'Aktion fehlgeschlagen. Verbindung und lokale Speicherung prüfen.' }); else res.end(); }
};
const server=http.createServer(handler);
const network=new NetworkAccess(handler,Number(process.env.SCDDB_LAN_PORT||port+1));
const broadcast = setInterval(() => {
  const snapshot = state.snapshot();
  const message = 'data: ' + JSON.stringify({ ...snapshot, overlayControl:overlayControl.snapshot(), demo, settingsRevision:displaySettings.value.revision,status: snapshot.mode === 'offline' && status === 'Mit Star Citizen verbunden' ? 'Warte auf aktuelle Spieldaten …' : status }) + '\n\n';
  for (const res of streams) { if (res.writableLength > 65536) { res.destroy(); streams.delete(res); } else res.write(message); }
}, 100);
function close() {
  if (shutdown) return; shutdown = true; network.disable(); stopConnection(); clearInterval(broadcast);
  for (const res of streams) res.end();
  const sessionFile = path.join(dataDir, 'session.json');
  try { const session = JSON.parse(fs.readFileSync(sessionFile)); if (session.pid === process.pid) fs.unlinkSync(sessionFile); } catch {}
  server.close(() => process.exit(0)); setTimeout(() => process.exit(0), 1500).unref();
}
process.on('SIGINT', close); process.on('SIGTERM', close);
server.on('error', async err => {
  if (packaged && err.code === 'EADDRINUSE') {
    try {
      const response = await fetch(origin + '/health'); const health = await response.json();
      const session = JSON.parse(fs.readFileSync(path.join(health.app==='citizen-hud'?legacyDataDir:dataDir, 'session.json'), 'utf8'));
      if (['citizen-hud','scddb'].includes(health.app) && typeof session.url === 'string'
          && session.url.startsWith(origin + '/#') && /^#[a-f0-9]{64}$/.test(new URL(session.url).hash)) {
        if(health.version!=='0.8.5-beta'){
          const stopped=await fetch(origin+'/api/stop',{method:'POST',headers:{'X-Admin-Token':new URL(session.url).hash.slice(1),'Content-Type':'application/json'},body:'{}'});
          if(!stopped.ok)throw Error('Vorherige Version konnte nicht beendet werden');
          let free=false;
          for(let attempt=0;attempt<50;attempt++){
            await new Promise(resolve=>setTimeout(resolve,100));
            try{await fetch(origin+'/health');}catch{free=true;break;}
          }
          if(!free)throw Error('Vorherige Version belegt den Port');
          const replacement=spawn(process.execPath,process.argv.slice(1),{detached:true,stdio:'ignore',windowsHide:true});
          replacement.on('error',()=>{});replacement.unref();process.exit(0);
        }
        openDesktop(session.url); process.exit(0);
      }
    } catch {}
  }
  fs.appendFileSync(path.join(dataDir, 'error.log'), 'SCDDB: ' + (err.code === 'EADDRINUSE' ? 'Port bereits belegt.' : 'Lokaler Server konnte nicht starten.') + '\n');
  process.exit(1);
});
server.listen(port, '127.0.0.1', async () => {
  fs.writeFileSync(path.join(dataDir, 'session.json'), JSON.stringify({ pid: process.pid, url: `${origin}/#${adminToken}`, port }), { mode: 0o600 });
  console.log(`SCDDB: ${origin}`);
  void updates.check();
  if (packaged) openDesktop(`${origin}/#${adminToken}`);
  if (fs.existsSync(secretFile)) { try { secret = await dpapi(fs.readFileSync(secretFile, 'utf8'), true); connect(); } catch { status = 'Gespeicherte Passphrase nicht lesbar. Bitte neu eingeben.'; } }
});
