import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { SettingsStore } from '../settings.mjs';
import { themes } from '../public/themes.js';
function store(t){const dir=fs.mkdtempSync(path.join(os.tmpdir(),'scddb-settings-test-'));t.after(()=>{const target=path.resolve(dir);if(target.startsWith(path.resolve(os.tmpdir())+path.sep+'scddb-settings-test-'))fs.rmSync(target,{recursive:true,force:true});});return {dir,store:new SettingsStore(dir)};}
const options=(field='actor.vitals.heartRate')=>({field,theme:'rsi',colors:[...themes[0].colors],transparency:50,history:true});

test('default sources retain identity, persist changes and expose only display data',t=>{
 const {dir,store:s}=store(t);let value=s.apply({op:'profile',scope:'default',...options(),passphrase:'NEVER-PERSIST'});const id=value.defaults['actor.vitals.heartRate'];
 value=s.apply({op:'profile',scope:'default',...options(),theme:'drake',colors:[...themes[1].colors],transparency:75,history:false});assert.equal(value.defaults['actor.vitals.heartRate'],id);assert.equal(value.profiles[id].transparency,75);
 const revision=value.revision;s.apply({op:'profile',scope:'default',...options(),theme:'drake',colors:[...themes[1].colors],transparency:75,history:false});assert.equal(s.value.revision,revision);
 s.apply({op:'language',language:'fr'});const reloaded=new SettingsStore(dir);assert.equal(reloaded.value.language,'fr');assert.equal(reloaded.value.defaults['actor.vitals.heartRate'],id);assert.equal(fs.readFileSync(path.join(dir,'language.txt'),'utf8'),'fr');assert.doesNotMatch(fs.readFileSync(s.file,'utf8'),/passphrase|NEVER-PERSIST/);
});
test('dashboard sources are independent, moves swap positions and locks are enforced',t=>{
 const {store:s}=store(t);s.apply({op:'profile',scope:'default',...options()});s.apply({op:'tile-add',profile:options()});s.apply({op:'tile-add',profile:options('vehicle.state.flight.instruments.speed')});
 let [a,b]=s.value.dashboards[0].tiles;assert.notEqual(a.source,s.value.defaults['actor.vitals.heartRate']);s.apply({op:'tile-move',id:a.id,x:1,y:0});[a,b]=s.value.dashboards[0].tiles;assert.equal(a.x,1);assert.equal(b.x,0);
 s.apply({op:'tile-lock',id:a.id,locked:true});assert.throws(()=>s.apply({op:'tile-move',id:a.id,x:2,y:0}),/locked/);assert.throws(()=>s.apply({op:'profile',id:a.source,...options(),transparency:0}),/locked/);assert.throws(()=>s.apply({op:'tile-remove',id:a.id}),/locked/);
 s.apply({op:'profile',scope:'default',...options(),transparency:100});assert.equal(s.value.profiles[a.source].transparency,50);
 s.apply({op:'tile-lock',id:a.id,locked:false});s.apply({op:'tile-remove',id:a.id});assert.equal(s.value.profiles[a.source],undefined);
});
test('1–10 grids reflow unlocked tiles without overlap and preserve locked positions',t=>{
 const {store:s}=store(t);s.apply({op:'grid',columns:6,rows:6});for(let i=0;i<18;i++)s.apply({op:'tile-add',profile:options()});
 const tile=s.value.dashboards[0].tiles[17];s.apply({op:'tile-lock',id:tile.id,locked:true});const before=s.snapshot();assert.throws(()=>s.apply({op:'grid',columns:4,rows:5}),/locked/);assert.deepEqual(s.snapshot(),before);
 s.apply({op:'tile-lock',id:tile.id,locked:false});s.apply({op:'grid',columns:4,rows:5});const slots=s.value.dashboards[0].tiles.map(v=>v.x+v.y*4);assert.equal(new Set(slots).size,18);assert.ok(Math.max(...slots)<20);assert.throws(()=>s.apply({op:'grid',columns:4,rows:4}),/capacity/);assert.throws(()=>s.apply({op:'grid',columns:11,rows:5}),/grid/);
});
test('invalid configurations fail atomically and invalid saved files are preserved for recovery',t=>{
 const {dir,store:s}=store(t);const original=s.snapshot();
 for(const change of [{field:'missing'},{transparency:101},{colors:['#BAD']},{history:'yes'},{title:'x'.repeat(101)}])assert.throws(()=>s.apply({op:'profile',scope:'default',...options(),...change}));
 assert.deepEqual(s.snapshot(),original);assert.throws(()=>s.apply({op:'language',language:'xx'}));assert.throws(()=>s.apply({op:'stop'}));assert.throws(()=>s.apply({op:'profile',id:'constructor',...options()}),/profile/);
 fs.writeFileSync(s.file,'{"version":1,"broken":true}');const recovered=new SettingsStore(dir);assert.equal(recovered.value.language,'de');assert.ok(fs.readdirSync(dir).some(f=>f.startsWith('display-settings.json.invalid-')));
});
