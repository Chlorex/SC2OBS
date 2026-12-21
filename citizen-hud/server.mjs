import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { spawn, execFile } from 'node:child_process';
import grpc from '@grpc/grpc-js';
import loader from '@grpc/proto-loader';
import { TelemetryState } from './state.mjs';

const root = path.dirname(fileURLToPath(import.meta.url));
const port = Number(process.env.CITIZEN_HUD_PORT || 29420);
const origin = `http://127.0.0.1:${port}`;
const adminToken = crypto.randomBytes(32).toString('hex');
const dataDir = process.env.CITIZEN_HUD_DATA || path.join(process.env.LOCALAPPDATA || root, 'CitizenHUD');
fs.mkdirSync(dataDir, { recursive: true });
const secretFile = path.join(dataDir, 'passphrase.dpapi');
const schemaRoot = path.resolve(root, '../starcitizen-sdk-sc-5.0.4/crates/sc-telemetry-proto/proto');
const definition = loader.loadSync(path.join(schemaRoot, 'sc/game/telemetry/v1/api.proto'), {
  includeDirs: [schemaRoot], longs: String, enums: Number, defaults: true, oneofs: true,
});
const Service = grpc.loadPackageDefinition(definition).sc.game.telemetry.v1.GameTelemetryService;
const gameEndpoint = process.env.CITIZEN_HUD_GAME_ENDPOINT || '127.0.0.1:2942';
if (!/^127\.0\.0\.1:\d+$/.test(gameEndpoint)) throw new Error('Nur lokale Spielverbindungen erlaubt.');
const state = new TelemetryState();
let client, call, retry, demoTimer, secret = '', status = 'Nicht verbunden', demo = false, generation = 0;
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
  state.reset(); demo = false;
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
    const stream = client.telemetryStream({}, metadata); call = stream;
    let ended = false;
    const finish = err => {
      if (ended || active !== generation) return; ended = true;
      state.reset(); client?.close(); client = null; call = null;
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
        vitals: { health: { current: 100 - (Math.floor(tick / 10) % 6) * 7, max: 100 } } },
      vehicle: pilot ? { state: { type: 1, name: 'DEMO', className: 'DEMO', health: 1 - (Math.floor(tick / 20) % 5) * 0.05,
        shields: { level: 1 - (Math.floor(tick / 10) % 8) * 0.08 }, flight: { instruments: { speed: 220 + 100 * Math.sin(tick / 20) } } } } : undefined,
    });
  }, 100);
}
function launchViewer() {
  const viewer = path.resolve(root, '../starcitizen-sdk-sc-5.0.4/bin/telemetry-viewer.exe');
  // An existing viewer is retained rather than duplicated.
  execFile('tasklist.exe', ['/FI', 'IMAGENAME eq telemetry-viewer.exe', '/NH'], { windowsHide: true }, (err, output) => {
    if (!err && /telemetry-viewer\.exe/i.test(output)) return;
    if (fs.existsSync(viewer)) { const proc = spawn(viewer, ['--connect'], { detached: true, stdio: 'ignore', windowsHide: false }); proc.on('error', () => {}); proc.unref(); }
  });
}
async function body(req) {
  let value = ''; for await (const chunk of req) { value += chunk; if (value.length > 4096) throw new Error('Anfrage zu groß'); }
  return JSON.parse(value || '{}');
}
const server = http.createServer(async (req, res) => {
  res.setHeader('Cache-Control', 'no-store'); res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Content-Security-Policy', "default-src 'self'; style-src 'self'; script-src 'self'; connect-src 'self'; frame-ancestors 'self'");
  if (req.headers.host !== `127.0.0.1:${port}`) return json(res, 403, { error: 'Ungültiger Host' });
  const url = new URL(req.url, origin);
  try {
    if (url.pathname === '/health' && req.method === 'GET') return json(res, 200, { app: 'citizen-hud', version: '0.1.0-alpha' });
    if (url.pathname === '/events' && req.method === 'GET') {
      res.writeHead(200, { 'Content-Type': 'text/event-stream', Connection: 'keep-alive' }); res.write(': connected\n\n');
      streams.add(res); req.on('close', () => streams.delete(res)); return;
    }
    if (url.pathname.startsWith('/api/')) {
      if (req.headers['x-admin-token'] !== adminToken || (req.headers.origin && req.headers.origin !== origin)) return json(res, 403, { error: 'Einrichtungsfenster über die Verknüpfung öffnen.' });
      if (req.method !== 'POST') return json(res, 405, { error: 'POST erforderlich' });
      const input = await body(req);
      if (url.pathname === '/api/connect') {
        if (typeof input.passphrase !== 'string' || !/^[\x21-\x7e](?:[\x20-\x7e]{0,126}[\x21-\x7e])?$/.test(input.passphrase)) return json(res, 400, { error: 'Passphrase: 1–128 druckbare ASCII-Zeichen, außen keine Leerzeichen.' });
        if (input.remember) fs.writeFileSync(secretFile, await dpapi(input.passphrase), { mode: 0o600 });
        else if (fs.existsSync(secretFile)) fs.unlinkSync(secretFile);
        secret = input.passphrase; connect(); return json(res, 200, { ok: true });
      }
      if (url.pathname === '/api/demo') { startDemo(); return json(res, 200, { ok: true }); }
      if (url.pathname === '/api/disconnect') { stopConnection(); status = 'Nicht verbunden'; return json(res, 200, { ok: true }); }
      if (url.pathname === '/api/viewer') { launchViewer(); return json(res, 200, { ok: true }); }
      if (url.pathname === '/api/stop') { json(res, 200, { ok: true }); setTimeout(close, 100); return; }
      return json(res, 404, { error: 'Unbekannte Aktion' });
    }
    if (req.method !== 'GET') return json(res, 405, { error: 'GET erforderlich' });
    const assets = { '/': ['index.html', 'text/html'], '/overlay': ['overlay.html', 'text/html'], '/app.js': ['app.js', 'text/javascript'], '/overlay.js': ['overlay.js', 'text/javascript'], '/style.css': ['style.css', 'text/css'] };
    const asset = assets[url.pathname]; if (!asset) return json(res, 404, { error: 'Nicht gefunden' });
    res.writeHead(200, { 'Content-Type': asset[1] + '; charset=utf-8' }); fs.createReadStream(path.join(root, 'public', asset[0])).pipe(res);
  } catch { if (!res.headersSent) json(res, 500, { error: 'Aktion fehlgeschlagen. Verbindung und lokale Speicherung prüfen.' }); else res.end(); }
});
const broadcast = setInterval(() => {
  const snapshot = state.snapshot();
  const message = 'data: ' + JSON.stringify({ ...snapshot, demo, status: snapshot.mode === 'offline' && status === 'Mit Star Citizen verbunden' ? 'Warte auf aktuelle Spieldaten …' : status }) + '\n\n';
  for (const res of streams) { if (res.writableLength > 65536) { res.destroy(); streams.delete(res); } else res.write(message); }
}, 100);
function close() {
  if (shutdown) return; shutdown = true; stopConnection(); clearInterval(broadcast);
  for (const res of streams) res.end();
  const sessionFile = path.join(dataDir, 'session.json');
  try { const session = JSON.parse(fs.readFileSync(sessionFile)); if (session.pid === process.pid) fs.unlinkSync(sessionFile); } catch {}
  server.close(() => process.exit(0)); setTimeout(() => process.exit(0), 1500).unref();
}
process.on('SIGINT', close); process.on('SIGTERM', close);
server.on('error', err => { console.error(err.code === 'EADDRINUSE' ? 'Port bereits belegt.' : 'Lokaler Server konnte nicht starten.'); process.exit(1); });
server.listen(port, '127.0.0.1', async () => {
  fs.writeFileSync(path.join(dataDir, 'session.json'), JSON.stringify({ pid: process.pid, url: `${origin}/#${adminToken}`, port }), { mode: 0o600 });
  console.log(`Citizen HUD: ${origin}`);
  if (fs.existsSync(secretFile)) { try { secret = await dpapi(fs.readFileSync(secretFile, 'utf8'), true); connect(); } catch { status = 'Gespeicherte Passphrase nicht lesbar. Bitte neu eingeben.'; } }
});
