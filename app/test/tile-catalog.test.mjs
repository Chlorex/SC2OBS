import test from 'node:test';import assert from 'node:assert/strict';
import {catalogueEntries,filterEntries,panelAction} from '../public/tile-catalog.js';
import {OverlayControl} from '../overlay-control.mjs';
const catalog={fields:[{id:'actor.vitals.heartRate',label:'Herzfrequenz',category:'vitals',description:'Heart rate'},{id:'vehicle.state.lightsEnabled',label:'Außenbeleuchtung',category:'ship',action:'v_lights'}]};
const actions=[{actionName:'v_lights',category:'lights_controller'},{actionName:'mobiglas',category:'player'},{actionName:'mobiglasMap',category:'player'}];
test('full text search matches substrings, paths, descriptions and aliases starting at two characters',()=>{
 const entries=catalogueEntries(catalog,actions);
 assert.deepEqual(filterEntries(entries,{query:'freq'}).map(e=>e.field?.id),['actor.vitals.heartRate']);
 assert.deepEqual(filterEntries(entries,{query:'heart rate'}).map(e=>e.field?.id),['actor.vitals.heartRate']);
 assert.equal(filterEntries(entries,{query:'f'}).length,entries.length);
 assert.equal(filterEntries(entries,{query:'starMAP'})[0].action.actionName,'mobiglasMap');
 assert.equal(filterEntries(entries,{query:'außen'}).length,1);assert.equal(filterEntries(entries,{query:'missing'}).length,0);
});
test('type and category filters combine for sensors, standalone actors and matching ship actions',()=>{
 const entries=catalogueEntries(catalog,actions);
 assert.equal(filterEntries(entries,{mode:'sensors'}).length,2);assert.equal(filterEntries(entries,{mode:'actors'}).length,3);
 assert.equal(filterEntries(entries,{mode:'actors',category:'ship'})[0].action.actionName,'v_lights');
 assert.equal(filterEntries(entries,{mode:'actors',category:'action:player'}).length,2);
 assert.equal(filterEntries(entries,{mode:'sensors',category:'action:player'}).length,0);
});
test('only recognised panel actor names toggle session visibility; recovery restores without guessing in-game state',()=>{
 for(const name of ['mobiglas','mobiglasMap','starmap','mobiglas_starmap'])assert.ok(panelAction(name),name);
 for(const name of ['v_lights','v_map_target','not_mobiglas','map'])assert.equal(panelAction(name),null,name);
 const state=new OverlayControl(),initial=state.snapshot();assert.equal(state.actionSucceeded('v_lights'),false);assert.deepEqual(state.snapshot(),initial);
 state.actionSucceeded('mobiglas');assert.equal(state.snapshot().hidden,true);state.actionSucceeded('mobiglas');assert.equal(state.snapshot().hidden,false);
 state.actionSucceeded('mobiglasMap');assert.equal(state.snapshot().hidden,true);state.reactivate();assert.equal(state.snapshot().hidden,false);assert.equal(state.snapshot().recovery,1);
 const copy=state.snapshot();copy.hidden=true;assert.equal(state.snapshot().hidden,false);
 state.actionSucceeded('mobiglas');state.reset();assert.equal(state.snapshot().hidden,false);
});
