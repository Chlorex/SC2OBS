import test from 'node:test';
import assert from 'node:assert/strict';
import { canChart,defaultHistory,transparency,chartNumber,HistorySeries } from '../public/history.js';
import { fieldById } from '../catalog.mjs';
import { TelemetryState } from '../state.mjs';

test('history uses quantitative single values, heart rate default, display units and strict transparency',()=>{
 for(const id of ['actor.vitals.heartRate','vehicle.state.flight.instruments.speed','actor.vitals.bodyTemperature','game.debug.fps','game.debug.network.pingMs','adaptive.health'])assert.ok(canChart(fieldById.get(id)),id);
 for(const id of ['header.sequence','actor.state.trackedContract.revision','actor.state.playerName','vehicle.state.type','vehicle.state.shields.faces','weapons.presetIndex','game.menuOpen']){assert.ok(fieldById.has(id),id);assert.equal(canChart(fieldById.get(id)),false,id);}
 assert.equal(defaultHistory(fieldById.get('actor.vitals.heartRate')),true);
 assert.equal(defaultHistory(fieldById.get('game.debug.fps')),false);
 assert.equal(chartNumber(fieldById.get('vehicle.state.shields.level'),{number:.42}),42);
 assert.equal(chartNumber(fieldById.get('actor.vitals.pressure'),{number:1}),1013.25);
 assert.equal(chartNumber(fieldById.get('actor.vitals.heartRate'),{number:0}),0);
 assert.equal(chartNumber(fieldById.get('actor.vitals.heartRate'),{number:NaN}),null);
 for(const value of [null,undefined,'','-1','101','0x10','NaN','<script>'])assert.equal(transparency(value),50,String(value));
 for(const value of [0,50,100])assert.equal(transparency(String(value)),value);
});

test('history stays bounded, ignores duplicate SSE frames, clears gaps and separates contexts',()=>{
 const s=new HistorySeries();
 for(let at=10000;at<=130000;at+=100)s.push(at/1000,at,'player');
 assert.ok(s.points.length<=122);assert.ok(s.points[0].at>=70000);
 const old=JSON.stringify(s.points);s.push(900,130000,'player');s.push(800,129999,'player');assert.equal(JSON.stringify(s.points),old);
 const curve=s.geometry();assert.ok(curve.path.includes('L'));assert.doesNotMatch(curve.path,/NaN|Infinity/);assert.ok(curve.tip.y>=4&&curve.tip.y<=30);
 s.push(20,130500,'ship');assert.equal(s.points.length,1);
 s.push(10,133000,'ship');assert.equal(s.points.length,1);
 s.push(null,133500,'ship');assert.equal(s.geometry(),null);
 s.push(0,134000,'ship');const flat=s.geometry(true);assert.equal(flat.min,0);assert.equal(flat.max,100);assert.ok(Number.isFinite(flat.tip.y));
});

test('sample timestamps stay fixed without new telemetry and history epoch changes on respawn or reset',()=>{
 let now=10000;const state=new TelemetryState(()=>now);
 const frame=n=>({header:{sequence:String(n)},game:{state:3},actor:{state:{crewRole:0,locomotion:1},vitals:{heartRate:70}}});
 state.consume(frame(1));const first=state.snapshot();now+=500;
 assert.equal(state.snapshot().sampleAt,10000);state.consume(frame(1));assert.equal(state.snapshot().sampleAt,10000);
 const moving=frame(2);moving.actor.state.locomotion=2;state.consume(moving);assert.equal(state.snapshot().historyEpoch,first.historyEpoch);
 now+=500;const death=frame(3);death.events={events:[{type:5}]};state.consume(death);assert.notEqual(state.snapshot().historyEpoch,first.historyEpoch);
 const epoch=state.snapshot().historyEpoch;state.reset();now+=500;state.consume(frame(1));assert.notEqual(state.snapshot().historyEpoch,epoch);
});
