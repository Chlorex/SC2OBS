import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {SettingsStore} from '../settings.mjs';
import {themes} from '../public/themes.js';
const options={field:'actor.vitals.heartRate',theme:'rsi',colors:themes[0].colors,transparency:50,history:true};
function fixture(t){const dir=fs.mkdtempSync(path.join(os.tmpdir(),'scddb-tabs-test-'));t.after(()=>{const resolved=path.resolve(dir);assert.equal(path.dirname(resolved),path.resolve(os.tmpdir()));assert.ok(path.basename(resolved).startsWith('scddb-tabs-test-'));fs.rmSync(resolved,{recursive:true,force:true});});return {dir,s:new SettingsStore(dir)};}
test('v1 migration preserves every source, layout, lock, locale and OBS identity, with exact backup',t=>{
 const {dir,s}=fixture(t);s.apply({op:'language',language:'fr'});s.apply({op:'profile',scope:'default',...options});s.apply({op:'tile-add',profile:options});const tile=s.value.dashboards[0].tiles[0];s.apply({op:'tile-lock',id:tile.id,locked:true});
 const legacy=s.snapshot();legacy.version=1;legacy.dashboard={...legacy.dashboards[0]};delete legacy.dashboard.id;delete legacy.dashboard.name;delete legacy.dashboards;
 const original=JSON.stringify(legacy,null,2);fs.writeFileSync(s.file,original);const migrated=new SettingsStore(dir);const value=migrated.snapshot();assert.equal(value.version,2);assert.equal(value.language,'fr');assert.equal(value.revision,legacy.revision);assert.deepEqual(value.profiles,legacy.profiles);assert.deepEqual(value.defaults,legacy.defaults);const {id,name,...grid}=value.dashboards[0];assert.deepEqual(grid,legacy.dashboard);assert.equal(name,'Dashboard 1');assert.equal(fs.readFileSync(s.file+'.v1-backup','utf8'),original);assert.equal(new SettingsStore(dir).value.dashboards[0].id,id);
});
test('tabs survive restart, isolate 1–10 grids, duplicate sources independently and reject stale edits',t=>{
 const {dir,s}=fixture(t);const first=s.value.dashboards[0].id;assert.equal(new SettingsStore(dir).value.dashboards[0].id,first);
 s.apply({op:'grid',dashboard:first,columns:1,rows:1});s.apply({op:'tile-add',dashboard:first,profile:options});const tile=s.value.dashboards[0].tiles[0];
 s.apply({op:'tab-add',name:'Mining'});const mining=s.value.dashboards[1].id;s.apply({op:'grid',dashboard:mining,columns:10,rows:10});assert.equal(s.value.dashboards[0].columns,1);
 s.apply({op:'tab-duplicate',dashboard:first,name:'FPS copy'});const copy=s.value.dashboards[1];assert.equal(copy.columns,1);assert.notEqual(copy.tiles[0].id,tile.id);assert.notEqual(copy.tiles[0].source,tile.source);
 s.apply({op:'profile',dashboard:copy.id,id:copy.tiles[0].source,...options,transparency:99});assert.equal(s.value.profiles[tile.source].transparency,50);
 s.apply({op:'tab-rename',dashboard:mining,name:' Salvage '});s.apply({op:'tab-move',dashboard:mining,direction:-1});assert.equal(s.value.dashboards[1].name,'Salvage');
 const before=s.snapshot();assert.throws(()=>s.apply({op:'tile-move',dashboard:mining,id:tile.id,x:0,y:0}),/tile/);assert.throws(()=>s.apply({op:'grid',dashboard:first,columns:0,rows:10}),/grid/);assert.deepEqual(s.snapshot(),before);
 s.apply({op:'tab-delete',dashboard:first});assert.equal(s.value.profiles[tile.source],undefined);assert.throws(()=>s.apply({op:'grid',dashboard:first,columns:5,rows:5}),/tab/);assert.deepEqual(new SettingsStore(dir).snapshot(),s.snapshot());
 s.apply({op:'tab-delete',dashboard:mining});assert.throws(()=>s.apply({op:'tab-delete',dashboard:copy.id}),/last-tab/);
});
test('100 cells fit a 10 by 10 tab; capacity, names and locked shrink are enforced atomically',t=>{
 const {s}=fixture(t);const dashboard=s.value.dashboards[0].id;s.apply({op:'grid',dashboard,columns:10,rows:10});for(let i=0;i<100;i++)s.apply({op:'tile-add',dashboard,profile:options});assert.equal(s.value.dashboards[0].tiles.length,100);assert.throws(()=>s.apply({op:'tile-add',dashboard,profile:options}),/capacity/);assert.throws(()=>s.apply({op:'grid',dashboard,columns:9,rows:10}),/capacity/);
 for(const name of ['', ' ', 'x'.repeat(61)])assert.throws(()=>s.apply({op:'tab-add',name}),/tab-name/);
 s.apply({op:'tab-add',name:'Locked'});const locked=s.value.dashboards[1].id;s.apply({op:'tile-add',dashboard:locked,profile:options});const tile=s.value.dashboards[1].tiles[0];s.apply({op:'tile-move',dashboard:locked,id:tile.id,x:4,y:4});s.apply({op:'tile-lock',dashboard:locked,id:tile.id,locked:true});assert.throws(()=>s.apply({op:'grid',dashboard:locked,columns:1,rows:1}),/locked/);
});
