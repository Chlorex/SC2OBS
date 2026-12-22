import test from 'node:test';
import assert from 'node:assert/strict';
import { TelemetryState } from '../state.mjs';
function frame(sequence, { pilot = true, health = .9, shields = .8, current = 100, event, name = 'Aurora' } = {}) {
  return { header: { sequence: String(sequence) }, game: { state: 3 },
    actor: { state: { crewRole: pilot ? 1 : 0, locomotion: pilot ? 3 : 1, playerName: 'Pilot' }, vitals: { health: { current, max: 100 } } },
    vehicle: pilot ? { state: { name, className: name, type: 1, health, shields: { level: shields }, flight: { instruments: { speed: 0 } } } } : undefined,
    events: event ? { events: [{ type: event }] } : undefined };
}
test('switches actor/ship health; zero speed and zero health are valid', () => {
  const state = new TelemetryState(() => 10000);
  state.consume(frame(1, { health: 0 })); assert.equal(state.snapshot().health, 0); assert.equal(state.snapshot().speed, 0);
  state.consume(frame(2, { pilot: false, current: 61 })); assert.equal(state.snapshot().health, .61); assert.equal(state.snapshot().shields, null);
  const passenger = frame(3); passenger.actor.state.crewRole = 3;
  state.consume(passenger); assert.equal(state.snapshot().healthLabel, 'SPIELERGESUNDHEIT'); assert.equal(state.snapshot().health, 1);
});
test('damage pulses only on decreases; healing and role changes are not hits', () => {
  let now = 10000; const state = new TelemetryState(() => now);
  state.consume(frame(1)); now += 400;
  state.consume(frame(2, { health: .7, shields: .6 })); assert.equal(state.snapshot().pulses.health, now); assert.equal(state.snapshot().pulses.shields, now);
  now += 400; state.consume(frame(3, { health: 1, shields: 1 })); assert.equal(state.snapshot().pulses.health, 10400);
  now += 400; state.consume(frame(4, { pilot: false, current: 20 })); assert.equal(state.snapshot().pulses.health, 0);
  now += 400; state.consume(frame(5, { pilot: false, current: 10 })); assert.equal(state.snapshot().pulses.health, now);
});
test('stale data, reconnects, respawns and vehicle changes never create false damage', () => {
  let now = 10000; const state = new TelemetryState(() => now); state.consume(frame(1));
  now += 2001; assert.equal(state.snapshot().health, null);
  state.consume(frame(2, { health: .1 })); assert.equal(state.snapshot().pulses.health, 0);
  now += 400; state.consume(frame(3, { health: 0, event: 5 })); assert.equal(state.snapshot().pulses.health, 0);
  now += 400; state.consume(frame(4, { name: 'Prospector', health: 0 })); assert.equal(state.snapshot().pulses.health, 0);
  state.reset(); now += 400; state.consume(frame(1, { health: .1 })); assert.equal(state.snapshot().pulses.health, 0);
});
test('missing optional ship health stays hidden; enemies are never inferred from objective counts', () => {
  const state = new TelemetryState(() => 10000); const f = frame(1); delete f.vehicle.state.health;
  f.actor.state.trackedContract = { details: { objectivesCompleted: 3, objectivesTotal: 10, currentObjective: { text: 'Eliminate 3/10 enemies' } } };
  state.consume(f); assert.equal(state.snapshot().health, null); assert.equal(state.snapshot().enemies, null);
});
test('repeated frame sequence cannot keep stale values alive', () => {
  let now = 10000; const state = new TelemetryState(() => now); state.consume(frame(1)); now += 2100; state.consume(frame(1)); assert.equal(state.snapshot().health, null);
});
