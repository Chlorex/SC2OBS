import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {SettingsStore} from '../settings.mjs';
import {rectangle,intersects,validRectangle,snapRectangle,dockRectangle} from '../public/layout.js';
test('pixel grid snaps absolute positions and docks to neighbouring edges',()=>{
 const r=snapRectangle({x:1234,y:1234,w:1000,h:1000},1000,1000,20,false);assert.equal(r.x,1200);assert.equal(r.y,1200);
 const tile={id:'other',rect:{x:2500,y:0,w:2500,h:2500}};
 const docked=dockRectangle({x:1400,y:0,w:1000,h:1000},[tile],{},'self',1000,1000,20,false);assert.equal(docked.x,1500);assert.equal(intersects(docked,tile.rect),false);
});
test('free layout persists geometry, prevents overlap and respects tab and tile locks',()=>{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'scddb-layout-'));
 try{const store=new SettingsStore(dir);const add=()=>store.apply({op:'tile-add',freeLayout:true,field:'actor.vitals.heartRate'});
 add();add();let d=store.value.dashboards[0];assert.equal(d.tiles.length,2);assert.equal(intersects(rectangle(d.tiles[0],d),rectangle(d.tiles[1],d)),false);
 const id=d.tiles[0].id,source=d.tiles[0].source;store.apply({op:'tile-rect',id,rect:{x:0,y:0,w:1250,h:1250}});
 assert.throws(()=>store.apply({op:'tile-rect',id,rect:{x:2500,y:0,w:2500,h:2500}}),/overlap/);
 store.apply({op:'layout-grid',size:100});assert.throws(()=>store.apply({op:'layout-grid',size:15}),/grid/);
 store.apply({op:'tab-lock',locked:true});assert.throws(()=>store.apply({op:'tile-rect',id,rect:{x:0,y:0,w:1000,h:1000}}),/locked/);assert.throws(add,/locked/);
 store.apply({op:'tab-lock',locked:false});store.apply({op:'tile-lock',id,locked:true});assert.throws(()=>store.apply({op:'tile-rect',id,rect:{x:0,y:0,w:1000,h:1000}}),/locked/);
 store.apply({op:'global-theme',theme:'drake'});assert.throws(()=>store.apply({op:'global-theme',theme:'manual'}),/theme/);store.apply({op:'multi-dashboard',enabled:true});
 const restored=new SettingsStore(dir);d=restored.value.dashboards[0];assert.equal(restored.value.globalTheme,'drake');assert.equal(restored.value.multiDashboard,true);assert.equal(d.gridSize,100);assert.equal(d.tiles[0].source,source);assert.equal(d.tiles[0].rect.w,1250);assert.equal(validRectangle({x:0,y:0,w:NaN,h:100}),false);
 }finally{assert.equal(path.dirname(dir),os.tmpdir());fs.rmSync(dir,{recursive:true});}
});
