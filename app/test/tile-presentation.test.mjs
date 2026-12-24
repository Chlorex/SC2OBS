import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {manufacturerTheme,tileColors,frameVisible,fitTypography} from '../public/tile-presentation.js';
import {themes} from '../public/themes.js';
import {SettingsStore} from '../settings.mjs';

test('manufacturer colours follow reported manufacturer, preserve manual fallback and clear on missing data',()=>{
 const p={colors:['#123456','#ABCDEF','#000000','#FF0000'],manufacturerDesign:true};
 for(const [name,id]of [['Roberts Space Industries','rsi'],['RSI','rsi'],['Drake Interplanetary','drake'],['Aegis Dynamics','aegis'],['Anvil Aerospace','anvil'],['Origin Jumpworks','origin'],['MISC','misc'],['Crusader Industries','crusader'],['ARGO Astronautics','argo']]){
  assert.equal(manufacturerTheme(name).id,id);assert.deepEqual(tileColors(p,{values:{'vehicle.state.manufacturer':{text:name}}}),themes.find(t=>t.id===id).colors);
 }
 assert.deepEqual(tileColors(p,{}),p.colors);assert.deepEqual(tileColors(p,{values:{'vehicle.state.manufacturer':{text:'unknown'}}}),p.colors);
 assert.deepEqual(tileColors({...p,manufacturerDesign:false},{values:{'vehicle.state.manufacturer':{text:'Drake Interplanetary'}}}),p.colors);
 assert.equal(manufacturerTheme('original fake manufacturer'),null);
});

test('dashboard and OBS frames are independently enabled by default and typography grows without fixed font caps',()=>{
 assert.equal(frameVisible({},true),true);assert.equal(frameVisible({},false),true);
 assert.equal(frameVisible({dashboardFrame:false},true),false);assert.equal(frameVisible({dashboardFrame:false},false),true);
 assert.equal(frameVisible({obsFrame:false},true),true);assert.equal(frameVisible({obsFrame:false},false),false);
 const small=fitTypography({width:200,height:100,titleWidth:100,valueWidth:110,unitWidth:25}),large=fitTypography({width:1200,height:600,titleWidth:100,valueWidth:110,unitWidth:25});
 assert.ok(large.value>64);assert.ok(large.value>small.value*5);
 const long=fitTypography({width:100,height:100,titleWidth:500,valueWidth:2000,unitWidth:80});
 assert.ok(long.value<small.value);assert.ok(long.title<small.title);
 assert.ok((2000*long.value/44)+(80*long.unit/15)+long.gap<=100-24*long.scale+.001);
 assert.equal(fitTypography({width:0,height:100}),null);
});

test('tile presentation survives reload and unrelated edits, rejects non-booleans atomically, and preserves existing defaults',()=>{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'scddb-presentation-'));
 try{
 const s=new SettingsStore(dir);s.apply({op:'tile-add',freeLayout:true,field:'actor.vitals.heartRate'});
 const id=s.value.dashboards[0].tiles[0].source,original=s.value.profiles[id];
 s.apply({op:'profile',...original,dashboardFrame:false,obsFrame:true,manufacturerDesign:true});
 const saved=new SettingsStore(dir).value.profiles[id];assert.equal(saved.dashboardFrame,false);assert.equal(saved.obsFrame,true);assert.equal(saved.manufacturerDesign,true);
 s.apply({op:'profile',...original,title:'Changed only title'});assert.equal(s.value.profiles[id].dashboardFrame,false);assert.equal(s.value.profiles[id].manufacturerDesign,true);
 for(const key of ['dashboardFrame','obsFrame','manufacturerDesign']){const before=s.snapshot();assert.throws(()=>s.apply({op:'profile',...original,[key]:'false'}),/options/);assert.deepEqual(s.snapshot(),before);}
 assert.equal(frameVisible(original,true),true);assert.equal(frameVisible(original,false),true);
 }finally{assert.equal(path.dirname(dir),os.tmpdir());fs.rmSync(dir,{recursive:true});}
});
