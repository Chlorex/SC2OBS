import { resolveSdkDirectory } from '../sdk-path.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import grpc from '@grpc/grpc-js';
import loader from '@grpc/proto-loader';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const schemas = path.join(resolveSdkDirectory(root),'crates/sc-telemetry-proto/proto');
const definition = loader.loadSync(path.join(schemas, 'sc/game/telemetry/v1/api.proto'), { includeDirs: [schemas], defaults: true, oneofs: true, longs: String });
const service = grpc.loadPackageDefinition(definition).sc.game.telemetry.v1.GameTelemetryService.service;
const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
async function until(fn, timeout = 6000) { const end = Date.now() + timeout; while (Date.now() < end) { const result = await fn(); if (result) return result; await wait(40); } throw new Error('Timed out'); }

test('real gRPC serialization, auth, SSE, missing values, demo and shutdown', { timeout: 20000 }, async t => {
  const mock = new grpc.Server(); let stream, requests = 0;
  mock.addService(service, { telemetryStream(call) {
    requests++;
    if (call.metadata.get('authorization')[0] !== 'Bearer correct') {
      call.emit('error', { code: grpc.status.UNAUTHENTICATED, details: 'Rejected' }); return;
    }
    stream = call;
  } });
  const gamePort = await new Promise((resolve, reject) => mock.bindAsync('127.0.0.1:0', grpc.ServerCredentials.createInsecure(), (err, port) => err ? reject(err) : resolve(port)));
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'citizen-hud-test-'));
  const port = 29521;
  const start = () => spawn(process.env.HUD_TEST_EXE || process.execPath, process.env.HUD_TEST_EXE ? ['--headless'] : ['server.mjs'], { cwd: root, env: { ...process.env, CITIZEN_HUD_PORT: String(port), CITIZEN_HUD_DATA: dir, CITIZEN_HUD_GAME_ENDPOINT: `127.0.0.1:${gamePort}` }, stdio: 'ignore' });
  let child = start();
  const abort = new AbortController();
  t.after(() => {
    abort.abort(); child.kill(); mock.forceShutdown();
    const target = path.resolve(dir);
    assert.equal(path.dirname(target), path.resolve(os.tmpdir()));
    assert.ok(path.basename(target).startsWith('citizen-hud-test-'));
    fs.rmSync(target, { recursive: true, force: true });
  });
  const base = `http://127.0.0.1:${port}`;
  await until(() => fetch(base + '/health').then(r => r.ok).catch(() => false));
  const page=await fetch(base+'/').then(r=>r.text());
  assert.match(page, /SC<span>DDB<\/span>/);assert.match(page,/Cloud Imperium Rights LLC/);
  assert.match(page, /action="https:\/\/www.paypal.com\/donate"/);
  assert.match(page, /name="hosted_button_id" value="UEJWNQLDVGCX2"/);
  assert.ok(page.indexOf('class="version"')<page.indexOf('id="donation"'));
  assert.ok(page.indexOf('03 / OBS-LINK')<page.indexOf('04 / OVERLAY-FARBEN'));
  assert.match(page,/id="background-transparency"[^>]*value="50"/);
  const overlay=await fetch(base+'/overlay?field=actor.vitals.heartRate&history=1&transparency=50').then(r=>r.text());
  assert.doesNotMatch(overlay,/PROJEKT1492\.DE \/ CHLOREX|SC \/ LIVE/);
  assert.match(overlay,/src="\/overlay.js"/);assert.equal((await fetch(base+'/history.js')).status,200);assert.equal((await fetch(base+'/instrument.js')).status,200);
  for(const [file,mime,signature] of [['paypal-donate.gif','image/gif','47494638'],['paypal-donate-en.gif','image/gif','47494638'],['paypal-donate-fr.gif','image/gif','47494638'],['scddb.ico','image/x-icon','00000100'],['scddb-icon-256.png','image/png','89504e47']]){
    const asset=await fetch(base+'/branding/'+file);assert.equal(asset.status,200);assert.equal(asset.headers.get('content-type'),mime);
    assert.equal(Buffer.from(await asset.arrayBuffer()).subarray(0,4).toString('hex'),signature);
  }
  assert.equal((await fetch(base+'/branding/private.json')).status,404);
  const catalog=await fetch(base+'/catalog').then(r=>r.json());assert.equal(catalog.fields.length,210);assert.equal(catalog.version,'0.7.0-beta');
  assert.ok(catalog.categories.some(c=>c.id==='contracts'));
  assert.equal((await fetch(base+'/dashboard')).status,200);
  assert.equal((await fetch(base+'/api/ui-session',{method:'POST',headers:{'X-SCDDB-UI':'1'}})).status,403);
  const ui=await fetch(base+'/api/ui-session',{method:'POST',headers:{'X-SCDDB-UI':'1',Origin:base}}).then(r=>r.json());
  const displayPost=input=>fetch(base+'/api/settings',{method:'POST',headers:{'Content-Type':'application/json','X-Settings-Token':ui.token,Origin:base},body:JSON.stringify(input)});
  assert.equal((await fetch(base+'/api/stop',{method:'POST',headers:{'X-Admin-Token':ui.token}})).status,403);
  const profileInput={op:'profile',scope:'default',field:'actor.vitals.heartRate',theme:'rsi',colors:['#75E9F1','#E3F8FC','#081920','#FF6278'],transparency:50,history:true};
  const display=await displayPost(profileInput).then(r=>r.json());const sourceId=display.defaults[profileInput.field];assert.ok(sourceId);
  const edited=await displayPost({...profileInput,transparency:70}).then(r=>r.json());assert.equal(edited.defaults[profileInput.field],sourceId);
  assert.equal((await fetch(base+'/settings').then(r=>r.json())).profiles[sourceId].transparency,70);
  assert.equal((await displayPost({...profileInput,transparency:101})).status,400);
  const session = JSON.parse(fs.readFileSync(path.join(dir, 'session.json')));
  let token = session.url.split('#')[1];
  const post = (name, value, extra = {}) => fetch(base + '/api/' + name, { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Admin-Token': token, ...extra }, body: JSON.stringify(value || {}) });
  assert.equal((await fetch(base + '/api/demo', { method: 'POST' })).status, 403);
  assert.equal((await post('demo', {}, { Origin: 'https://other.invalid' })).status, 403);
  assert.equal((await post('connect', { passphrase: 'wrong', remember: false })).status, 200);
  const response = await fetch(base + '/events', { signal: abort.signal });
  let latest; let eventBuffer = '';
  const consume = (async () => { try { for await (const chunk of response.body) { eventBuffer += new TextDecoder().decode(chunk); let end; while ((end = eventBuffer.indexOf('\n\n')) >= 0) { const entry = eventBuffer.slice(0, end); eventBuffer = eventBuffer.slice(end + 2); if (entry.startsWith('data: ')) latest = JSON.parse(entry.slice(6)); } } } catch {} })();
  await until(() => latest?.status.includes('abgelehnt')); const rejectedRequests = requests;
  await wait(2300); assert.equal(requests, rejectedRequests, 'wrong passphrase must not retry automatically');
  assert.equal((await post('connect', { passphrase: 'correct', remember: false })).status, 200);
  await until(() => stream);
  const frame = { header: { sequence: '1' }, game: { state: 3 }, actor: { state: { crewRole: 1, locomotion: 3 }, vitals: { heartRate:72,health: { current: 80, max: 100 } } }, vehicle: { state: { type: 1, name: 'Test', flight: { instruments: { speed: 0 } }, shields: { level: .6 } } } };
  stream.write(frame);
  await until(() => latest?.shields != null);
  assert.equal(latest.settingsRevision,edited.revision);
  assert.equal(latest.health, null, 'absent optional protobuf health must not become zero');
  assert.equal(latest.speed, 0); assert.equal(latest.demo, false); assert.equal(latest.enemies, null);
  assert.equal(latest.values['vehicle.state.flight.instruments.speed'].text,'0');
  assert.equal(latest.values['actor.vitals.heartRate'].number,72);
  assert.ok(Number.isFinite(latest.sampleAt));assert.ok(Number.isInteger(latest.historyEpoch));
  assert.equal(JSON.stringify(latest).includes('correct'), false, 'secret never sent to overlays');
  frame.header.sequence = '2'; frame.vehicle.state.health = .8; stream.write(frame);
  await until(() => latest?.health != null); assert.ok(Math.abs(latest.health - .8) < .001);
  await until(() => latest?.health == null, 4000);
  stream = null;
  assert.equal((await post('connect', { passphrase: 'correct', remember: true })).status, 200);
  await until(() => stream);
  const protectedSecret = fs.readFileSync(path.join(dir, 'passphrase.dpapi'), 'utf8');
  assert.ok(protectedSecret.length > 50);
  assert.equal(protectedSecret.includes('correct'), false, 'saved passphrase must not be plaintext');
  assert.equal((await post('demo')).status, 200); await until(() => latest?.demo && latest.health != null);
  assert.equal((await post('disconnect')).status, 200); await until(() => !latest?.demo && latest?.health == null);
  assert.equal((await fetch(base + '/overlay?widget=health')).status, 200);
  assert.equal((await fetch(base + '/themes.js')).status, 200);
  assert.equal((await post('viewer')).status, 404);
  assert.equal((await post('stop')).status, 200);
  await until(() => child.exitCode !== null); abort.abort(); await consume;
  stream = null; child = start();
  await until(() => fetch(base + '/health').then(r => r.ok).catch(() => false));
  token = JSON.parse(fs.readFileSync(path.join(dir, 'session.json'))).url.split('#')[1];
  assert.equal((await fetch(base+'/settings').then(r=>r.json())).profiles[sourceId].transparency,70);
  await until(() => stream); // DPAPI-decrypted saved secret authenticated with the mock after restart.
  assert.equal((await post('stop')).status, 200); await until(() => child.exitCode !== null);
});
