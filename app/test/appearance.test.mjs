import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import {SettingsStore} from '../settings.mjs';
test('dashboard appearance persists, validates atomically and leaves tile and OBS profiles intact',()=>{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'scddb-appearance-'));
 try{const store=new SettingsStore(dir);store.apply({op:'tile-add',freeLayout:true,field:'actor.vitals.heartRate'});const before=store.snapshot();
 const appearance={backgroundTransparency:65,topmost:true,clickThrough:true};store.apply({op:'dashboard-appearance',appearance});const next=new SettingsStore(dir).snapshot();assert.deepEqual(next.dashboardAppearance,appearance);assert.deepEqual(next.profiles,before.profiles);assert.deepEqual(next.dashboards,before.dashboards);
 for(const a of [{...appearance,backgroundTransparency:101},{...appearance,backgroundTransparency:NaN},{...appearance,topmost:'true'},{...appearance,clickThrough:null}])assert.throws(()=>store.apply({op:'dashboard-appearance',appearance:a}),/appearance/);
 assert.deepEqual(store.value.dashboardAppearance,appearance);store.apply({op:'dashboard-appearance',appearance:{backgroundTransparency:0,topmost:false,clickThrough:false}});assert.equal(store.value.dashboardAppearance.clickThrough,false);
 }finally{assert.equal(path.dirname(dir),os.tmpdir());fs.rmSync(dir,{recursive:true});}
});
test('window appearance is isolated, persists and can recover passive windows without changing tabs',()=>{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'scddb-appearance-'));
 try{const store=new SettingsStore(dir),tabs=store.snapshot().dashboards;
 const overlay={transparencyEnabled:true,backgroundTransparency:100,topmost:true,clickThrough:true},interactive={transparencyEnabled:false,backgroundTransparency:0,topmost:false,clickThrough:false};
 store.apply({op:'window-appearance',window:'window-1',appearance:overlay});store.apply({op:'window-appearance',window:'window-2',appearance:interactive});
 store.apply({op:'dashboard-appearance',appearance:{transparencyEnabled:true,backgroundTransparency:50,topmost:false,clickThrough:false}});
 const restored=new SettingsStore(dir);assert.deepEqual(restored.value.dashboardWindowPreferences['window-1'],overlay);assert.deepEqual(restored.value.dashboardWindowPreferences['window-2'],interactive);assert.deepEqual(restored.value.dashboards,tabs);
 for(const window of ['window-0','window-33','__proto__',''])assert.throws(()=>store.apply({op:'window-appearance',window,appearance:overlay}),/appearance/);
 assert.throws(()=>store.apply({op:'window-appearance',window:'window-1',appearance:{...overlay,transparencyEnabled:'yes'}}),/appearance/);
 store.apply({op:'window-recover'});assert.equal(store.value.dashboardWindowPreferences['window-1'].clickThrough,false);assert.equal(store.value.dashboardWindowPreferences['window-1'].topmost,true);assert.deepEqual(store.value.dashboardWindowPreferences['window-2'],interactive);
 }finally{assert.equal(path.dirname(dir),os.tmpdir());fs.rmSync(dir,{recursive:true});}
});
