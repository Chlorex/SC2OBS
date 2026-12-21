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
const schemas = path.resolve(root, '../starcitizen-sdk-sc-5.0.4/crates/sc-telemetry-proto/proto');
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
  const start = () => spawn(process.execPath, ['server.mjs'], { cwd: root, env: { ...process.env, CITIZEN_HUD_PORT: String(port), CITIZEN_HUD_DATA: dir, CITIZEN_HUD_GAME_ENDPOINT: `127.0.0.1:${gamePort}` }, stdio: 'ignore' });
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
  const frame = { header: { sequence: '1' }, game: { state: 3 }, actor: { state: { crewRole: 1, locomotion: 3 }, vitals: { health: { current: 80, max: 100 } } }, vehicle: { state: { type: 1, name: 'Test', flight: { instruments: { speed: 0 } }, shields: { level: .6 } } } };
  stream.write(frame);
  await until(() => latest?.shields != null);
  assert.equal(latest.health, null, 'absent optional protobuf health must not become zero');
  assert.equal(latest.speed, 0); assert.equal(latest.demo, false); assert.equal(latest.enemies, null);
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
  assert.equal((await post('stop')).status, 200);
  await until(() => child.exitCode !== null); abort.abort(); await consume;
  stream = null; child = start();
  await until(() => fetch(base + '/health').then(r => r.ok).catch(() => false));
  token = JSON.parse(fs.readFileSync(path.join(dir, 'session.json'))).url.split('#')[1];
  await until(() => stream); // DPAPI-decrypted saved secret authenticated with the mock after restart.
  assert.equal((await post('stop')).status, 200); await until(() => child.exitCode !== null);
});
