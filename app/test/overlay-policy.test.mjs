import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {SettingsStore} from '../settings.mjs';
import {TelemetryState} from '../state.mjs';
import {situation,automaticTab,overlaySuppressed,validShortcut,shortcutFromEvent} from '../public/overlay-policy.js';
const frame=(role=0,mode=0)=>({header:{sequence:'1'},game:{state:3,menuOpen:false},actor:{state:{locomotion:role?3:1,crewRole:role,operatorMode:mode}}});
test('automatic selection distinguishes roles and operator modes, prefers specialised tabs and ignores missing state',()=>{
 for(const [role,operator,expected]of [[0,0,'fps'],[1,2,'pilot'],[2,4,'turret'],[3,1,'crew'],[1,7,'mining'],[1,11,'salvage'],[1,6,'scanning'],[1,8,'quantum']])assert.equal(situation(frame(role,operator)),expected);
 const passenger=frame();passenger.actor.state.locomotion=3;assert.equal(situation(passenger),'passenger');
 assert.equal(situation({}),null);assert.equal(situation({game:{state:3},actor:{state:{}}}),null);
 const dashboards=[{id:'pilot',activation:'pilot'},{id:'mine',activation:'mining'}];
 assert.equal(automaticTab(dashboards,{situation:'mining',role:'pilot'}),'mine');
 assert.equal(automaticTab(dashboards.slice(0,1),{situation:'mining',role:'pilot'}),'pilot');
 assert.equal(automaticTab(dashboards,null),null);
});
test('pause menu suppression is explicit, clears on close and stale telemetry, and never invents mobiGlas state',()=>{
 let now=1000;const state=new TelemetryState(()=>now),f=frame(1,7);f.game.menuOpen=true;state.consume(f);
 assert.equal(overlaySuppressed(state.snapshot().overlayContext),true);assert.equal(state.snapshot().overlayContext.situation,'mining');
 f.header.sequence='2';f.game.menuOpen=false;now++;state.consume(f);assert.equal(overlaySuppressed(state.snapshot().overlayContext),false);
 f.header.sequence='3';f.game.state=1;now++;state.consume(f);assert.equal(overlaySuppressed(state.snapshot().overlayContext),true);
 now+=2000;assert.equal(state.snapshot().overlayContext,null);assert.equal(overlaySuppressed({mobiGlasOpen:true}),false);
});
test('shortcut capture requires modifiers, accepts default German hash and function keys, rejects unsafe input',()=>{
 for(const value of ['Ctrl+Shift+#','Alt+F9','Ctrl+Alt+K'])assert.equal(validShortcut(value),true,value);
 for(const value of ['#','Shift+A','Ctrl+Enter','Ctrl+F25','Ctrl+abc','Ctrl+<script>'])assert.equal(validShortcut(value),false,value);
 assert.equal(shortcutFromEvent({code:'Backslash',key:'#',ctrlKey:true,shiftKey:true}),'Ctrl+Shift+#');
});
test('empty tabs and new overlay preferences survive restart independently without resetting existing settings',()=>{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'scddb-overlay-policy-'));
 try{
 const s=new SettingsStore(dir);s.apply({op:'tab-add',name:'Mining'});const d=s.value.dashboards[1];assert.deepEqual(d.tiles,[]);
 s.apply({op:'tab-activation',dashboard:d.id,activation:'mining'});
 s.apply({op:'tile-add',dashboard:d.id,freeLayout:true,field:'actor.vitals.heartRate'});const p=s.value.profiles[s.value.dashboards[1].tiles[0].source];
 s.apply({op:'profile',dashboard:d.id,...p,hideWithoutData:true});
 const appearance={backgroundTransparency:70,transparencyEnabled:true,topmost:true,clickThrough:true,autoTabs:true,hotkey:'Ctrl+Shift+#'};
 s.apply({op:'window-appearance',window:'window-1',appearance});
 const restored=new SettingsStore(dir);assert.deepEqual(restored.snapshot(),s.snapshot());assert.equal(restored.value.profiles[p.id].hideWithoutData,true);assert.equal(restored.value.dashboards[1].activation,'mining');assert.equal(restored.value.dashboardWindowPreferences['window-2'],undefined);
 const before=s.snapshot();assert.throws(()=>s.apply({op:'tab-activation',dashboard:d.id,activation:'invented'}),/activation/);assert.throws(()=>s.apply({op:'window-appearance',window:'window-1',appearance:{...appearance,hotkey:'A'}}),/hotkey/);assert.deepEqual(s.snapshot(),before);
 }finally{assert.equal(path.dirname(dir),os.tmpdir());fs.rmSync(dir,{recursive:true});}
});
