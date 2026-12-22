import { resolveSdkDirectory } from '../sdk-path.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import protobuf from 'protobufjs';
import { catalog,fieldById,instrumentValues,formatValue } from '../catalog.mjs';
import { TelemetryState } from '../state.mjs';
import { palette,themes,hsvToRgb,rgbToHsv,rgbToHex,hexToRgb } from '../public/themes.js';
test('catalog covers every scalar and repeated SDK leaf exactly once',()=>{
 const root=new protobuf.Root(),dir=path.join(resolveSdkDirectory(path.resolve(import.meta.dirname,'..')),'crates/sc-telemetry-proto/proto');
 root.resolvePath=(_,target)=>path.isAbsolute(target)?target:path.join(dir,target);root.loadSync(path.join(dir,'sc/game/telemetry/v1/api.proto'));root.resolveAll();
 const leaves=[];function visit(type,p=[]){for(const f of type.fieldsArray){const n=[...p,f.name];if(f.resolvedType instanceof protobuf.Type)visit(f.resolvedType,f.repeated?[...n,'*']:n);else leaves.push(n.join('.'));}}
 visit(root.lookupType('sc.game.telemetry.v1.TelemetryStreamResponse'));
 assert.equal(new Set(catalog.fields.map(f=>f.id)).size,catalog.fields.length);
 assert.ok(catalog.fields.every(f=>f.label.trim().length>0));
 for(const leaf of leaves)assert.ok(fieldById.has(leaf),leaf);
 assert.equal(leaves.length,179);assert.equal(catalog.fields.length,210);
});
test('formats booleans, unknown enums, repeated weapons, gauges, G-force and missing data',()=>{
 const values=instrumentValues({vehicle:{state:{flight:{instruments:{gMeter:{current:2,max:6},speed:0}}}},weapons:{weapons:[{name:'Laser A',readyToFire:true},{name:'Laser B',readyToFire:false}]}},{health:null,pulses:{shields:0,health:0}});
 assert.equal(values['vehicle.state.flight.instruments.speed'].text,'0');
 assert.equal(values['vehicle.state.flight.instruments.gMeter'].text,'2.0');assert.equal(values['vehicle.state.flight.instruments.gMeter'].unit,'G');
 assert.equal(values['weapons.weapons.*.name'].text,'1: Laser A · 2: Laser B');
 assert.equal(values['derived.weapons.ready'].number,1);assert.equal(values['derived.weapons.total'].number,2);
 assert.equal(values['actor.vitals.health'],undefined);
 assert.match(formatValue(fieldById.get('game.state'),99).text,/Unbekannt/);
 assert.equal(formatValue(fieldById.get('actor.vitals.bodyTemperature'),{current:36.7,max:0}).text,'36.7');
});
test('contract details latch only inside one revision and clear when contract disappears',()=>{
 let now=10000;const state=new TelemetryState(()=>now);
 const frame=(seq,contract)=>({header:{sequence:String(seq)},game:{state:3},actor:{state:{trackedContract:contract}}});
 state.consume(frame(1,{revision:1,details:{title:'Testmission'}}));now+=50;
 state.consume(frame(2,{revision:1}));assert.equal(state.snapshot().values['actor.state.trackedContract.details.title'].text,'Testmission');
 now+=50;state.consume(frame(3,{revision:2}));assert.equal(state.snapshot().values['actor.state.trackedContract.details.title'],undefined);
 now+=50;state.consume(frame(4,null));assert.equal(state.snapshot().values['actor.state.trackedContract.details.title'],undefined);
});
test('four theme colors round-trip and reject malformed URL values',()=>{
 for(const theme of themes){assert.equal(theme.colors.length,4);for(const hex of theme.colors){assert.equal(rgbToHex(hexToRgb(hex)),hex);const rgb=hexToRgb(hex);const round=hsvToRgb(...rgbToHsv(...rgb));assert.ok(round.every((v,i)=>Math.abs(v-rgb[i])<=1));}}
 assert.deepEqual(palette(new URLSearchParams('theme=unknown')),themes[0].colors);
 assert.deepEqual(palette(new URLSearchParams('theme=manual&c0=FF0000&c1=bad&c2=000000&c3=00FF00')),['#FF0000',themes[0].colors[1],'#000000','#00FF00']);
});
test('current web pages and server have no removed integration references',()=>{
 for(const file of ['public/index.html','public/app.js','public/overlay.html','server.mjs','Start-HUD.ps1'])assert.doesNotMatch(fs.readFileSync(path.resolve(import.meta.dirname,'..',file),'utf8'),/telemetry.?viewer|api\/viewer|launchViewer/i,file);
});
