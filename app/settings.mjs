import {activationModes,validShortcut} from './public/overlay-policy.js';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { catalog,fieldById } from './catalog.mjs';
import { themes } from './public/themes.js';
import { canChart,defaultHistory } from './public/history.js';
import { rectangle,fits,firstSpace } from './public/layout.js';

export class SettingsError extends Error { constructor(code){super(code);this.code=code;} }
const fail=code=>{throw new SettingsError(code);};
const dashboard=(name='Dashboard 1')=>({id:crypto.randomUUID(),name,columns:5,rows:5,tiles:[]});
const initial=()=>({layoutVersion:3,version:2,revision:0,language:'de',globalTheme:'rsi',profiles:{},defaults:{},dashboards:[dashboard()]});
const tabName=value=>{if(typeof value!=='string'||!value.trim()||value.trim().length>60)fail('tab-name');return value.trim();};
const integer=(n,min,max)=>Number.isInteger(n)&&n>=min&&n<=max;
export function profile(input,existing){
 if(!input||!fieldById.has(input.field))fail('field');
 const field=fieldById.get(input.field),theme=themes.find(t=>t.id===input.theme);
 if(!theme&&input.theme!=='manual')fail('theme');
 if(!Array.isArray(input.colors)||input.colors.length!==4||!input.colors.every(v=>/^#[0-9a-f]{6}$/i.test(v)))fail('colors');
 if(!integer(input.transparency,0,100)||typeof input.history!=='boolean')fail('options');
 if(input.title!=null&&(typeof input.title!=='string'||input.title.length>100))fail('title');
 if(input.action!=null&&(typeof input.action!=='string'||input.action.length>160||!/^[a-zA-Z0-9_.-]*$/.test(input.action)))fail('action');
 for(const key of ['dashboardFrame','obsFrame','manufacturerDesign'])if(input[key]!==undefined&&typeof input[key]!=='boolean')fail('options');
 if(input.hideWithoutData!==undefined&&typeof input.hideWithoutData!=='boolean')fail('options');
 if(input.actionOnly&&!input.action)fail('action');
 if(input.action&&!input.actionOnly&&field.action!==input.action)fail('action');
 return {id:existing?.id||crypto.randomUUID(),field:field.id,title:input.title?.trim()||'',theme:input.theme,colors:input.colors.map(s=>s.toUpperCase()),transparency:input.transparency,history:canChart(field)&&input.history,action:input.action||'',actionOnly:input.actionOnly===true,...Object.fromEntries(['dashboardFrame','obsFrame','manufacturerDesign'].filter(key=>input[key]!==undefined||existing?.[key]!==undefined).map(key=>[key,input[key]??existing[key]])),...((input.hideWithoutData??existing?.hideWithoutData)!==undefined?{hideWithoutData:input.hideWithoutData??existing.hideWithoutData}:{})};
}
const defaultProfile=field=>({field,theme:'rsi',colors:[...themes[0].colors],transparency:50,history:defaultHistory(fieldById.get(field))});
function normalizeGrid(dashboard){
 const occupied=new Set(dashboard.tiles.filter(t=>t.locked).map(t=>t.y*dashboard.columns+t.x));
 for(const tile of dashboard.tiles.filter(t=>!t.locked)){
  let slot=tile.y*dashboard.columns+tile.x;
  if(tile.x>=dashboard.columns||tile.y>=dashboard.rows||occupied.has(slot)){
   slot=0;while(occupied.has(slot))slot++;
   tile.x=slot%dashboard.columns;tile.y=Math.floor(slot/dashboard.columns);
  }
  occupied.add(slot);
 }
}
export class SettingsStore {
 constructor(dir){
  this.file=path.join(dir,'display-settings.json');this.languageFile=path.join(dir,'language.txt');this.value=initial();
  if(fs.existsSync(this.file)){
   let migrated=false;
   try { const saved=JSON.parse(fs.readFileSync(this.file,'utf8'));if(saved.version===1&&saved.dashboard){saved.version=2;saved.dashboards=[{...saved.dashboard,id:crypto.randomUUID(),name:'Dashboard 1'}];delete saved.dashboard;migrated=true;}if(saved.layoutVersion!==3){if(!fs.existsSync(this.file+'.pre-0.8-backup'))fs.copyFileSync(this.file,this.file+'.pre-0.8-backup');saved.layoutVersion=3;}if(!saved.globalTheme)saved.globalTheme='rsi';this.validate(saved);this.value=saved; }
   catch { migrated=false;fs.copyFileSync(this.file,this.file+'.invalid-'+Date.now()); }
   if(migrated){
    // Keep an untouched v1 file before persisting the new layout format.
    if(!fs.existsSync(this.file+'.v1-backup'))fs.copyFileSync(this.file,this.file+'.v1-backup');
    this.persist(this.value);
   }
  }
  if(!fs.existsSync(this.file))this.persist(this.value);
  fs.writeFileSync(this.languageFile,this.value.language,{mode:0o600});
 }
 validate(s){
  if(!s||s.version!==2||!integer(s.revision,0,Number.MAX_SAFE_INTEGER)||!['de','en','fr'].includes(s.language)||!themes.some(t=>t.id===s.globalTheme)||!s.profiles||!s.defaults||!Array.isArray(s.dashboards)||!s.dashboards.length||s.dashboards.length>32)fail('settings');
  if(s.multiDashboard!==undefined&&typeof s.multiDashboard!=='boolean')fail('settings');
  if(s.dashboardAppearance){const a=s.dashboardAppearance;if(!integer(a.backgroundTransparency,0,100)||typeof a.topmost!=='boolean'||typeof a.clickThrough!=='boolean')fail('appearance');}
  if(s.dashboardAppearance?.transparencyEnabled!==undefined&&typeof s.dashboardAppearance.transparencyEnabled!=='boolean')fail('appearance');
  if(s.dashboardWindowPreferences){if(Object.getPrototypeOf(s.dashboardWindowPreferences)!==Object.prototype||Object.keys(s.dashboardWindowPreferences).length>32)fail('appearance');for(const [key,a]of Object.entries(s.dashboardWindowPreferences))if(!/^window-([1-9]|[12][0-9]|3[0-2])$/.test(key)||!a||!integer(a.backgroundTransparency,0,100)||!['transparencyEnabled','topmost','clickThrough'].every(k=>typeof a[k]==='boolean'))fail('appearance');}
  for(const a of Object.values(s.dashboardWindowPreferences||{})){if(a.autoTabs!==undefined&&typeof a.autoTabs!=='boolean')fail('appearance');if(a.hotkey!==undefined&&!validShortcut(a.hotkey))fail('hotkey');}
  if([s.profiles,s.defaults,...s.dashboards].some(value=>!value||Object.getPrototypeOf(value)!==Object.prototype))fail('settings');
  if(Object.keys(s.profiles).length>4096||Object.keys(s.defaults).length>catalog.fields.length)fail('capacity');
  for(const [id,p] of Object.entries(s.profiles)){
   if(!/^[a-f0-9-]{36}$/.test(id)||p.id!==id)fail('settings');profile(p,p);
  }
  for(const [field,id] of Object.entries(s.defaults))if(!fieldById.has(field)||s.profiles[id]?.field!==field)fail('settings');
  const tabs=new Set(),ids=new Set();
  for(const d of s.dashboards){
  if(!/^[a-f0-9-]{36}$/.test(d.id)||tabs.has(d.id)||tabName(d.name)!==d.name)fail('tab');tabs.add(d.id);
  if(!integer(d.columns,1,10)||!integer(d.rows,1,10)||!Array.isArray(d.tiles)||d.tiles.length>100)fail('grid');
  if(d.activation!==undefined&&d.activation!==''&&!activationModes.includes(d.activation))fail('activation');
  if(d.gridSize!==undefined&&(!integer(d.gridSize,10,100)||d.gridSize%10))fail('grid');
  if(d.locked!==undefined&&typeof d.locked!=='boolean')fail('grid');
  const slots=new Set();
  for(const tile of d.tiles){
   const slot=tile.x+tile.y*d.columns;
   if(!/^[a-f0-9-]{36}$/.test(tile.id)||ids.has(tile.id)||!s.profiles[tile.source]||typeof tile.locked!=='boolean'||!integer(tile.x,0,d.columns-1)||!integer(tile.y,0,d.rows-1)||slots.has(slot))fail('tile');
   if(tile.rect&&!fits(tile.rect,d.tiles,d,tile.id))fail('overlap');
   ids.add(tile.id);slots.add(slot);
  }
  }
 }
 persist(value){fs.writeFileSync(this.file+'.tmp',JSON.stringify(value,null,2),{mode:0o600});fs.renameSync(this.file+'.tmp',this.file);}
 snapshot(){return structuredClone(this.value);}
 apply(input){
  if(!input||typeof input!=='object')fail('settings');
  const next=this.snapshot(),d=input.dashboard===undefined?next.dashboards[0]:next.dashboards.find(v=>v.id===input.dashboard);
  if(!d)fail('tab');
  const garbageCollect=()=>{const used=new Set([...Object.values(next.defaults),...next.dashboards.flatMap(v=>v.tiles.map(t=>t.source))]);for(const id of Object.keys(next.profiles))if(!used.has(id))delete next.profiles[id];};
  const tile=()=>d.tiles.find(t=>t.id===input.id)||fail('tile');
  switch(input.op){
   case 'tab-add':if(next.dashboards.length>=32)fail('capacity');next.dashboards.push(dashboard(tabName(input.name)));break;
   case 'tab-activation':if(input.activation!==''&&!activationModes.includes(input.activation))fail('activation');d.activation=input.activation;break;
   case 'tab-rename':d.name=tabName(input.name);break;
   case 'tab-delete':if(next.dashboards.length===1)fail('last-tab');next.dashboards=next.dashboards.filter(v=>v.id!==d.id);garbageCollect();break;
   case 'tab-duplicate':{
    if(next.dashboards.length>=32)fail('capacity');const copy={...structuredClone(d),id:crypto.randomUUID(),name:tabName(input.name)};
    const sources=new Map();copy.tiles=copy.tiles.map(tile=>{if(!sources.has(tile.source)){const p={...structuredClone(next.profiles[tile.source]),id:crypto.randomUUID()};next.profiles[p.id]=p;sources.set(tile.source,p.id);}return {...tile,id:crypto.randomUUID(),source:sources.get(tile.source)};});
    next.dashboards.splice(next.dashboards.indexOf(d)+1,0,copy);break;
   }
   case 'tab-move':{if(![-1,1].includes(input.direction))fail('tab');const from=next.dashboards.indexOf(d),to=from+input.direction;if(to>=0&&to<next.dashboards.length){next.dashboards.splice(from,1);next.dashboards.splice(to,0,d);}break;}
   case 'language':if(!['de','en','fr'].includes(input.language))fail('language');next.language=input.language;break;
   case 'global-theme':if(!themes.some(t=>t.id===input.theme)||input.theme==='manual')fail('theme');next.globalTheme=input.theme;break;
   case 'multi-dashboard':if(typeof input.enabled!=='boolean')fail('settings');next.multiDashboard=input.enabled;break;
   case 'dashboard-appearance':{
    const a=input.appearance;if(!a||!integer(a.backgroundTransparency,0,100)||typeof a.topmost!=='boolean'||typeof a.clickThrough!=='boolean')fail('appearance');
    if(a.transparencyEnabled!==undefined&&typeof a.transparencyEnabled!=='boolean')fail('appearance');
    next.dashboardAppearance={backgroundTransparency:a.backgroundTransparency,topmost:a.topmost,clickThrough:a.clickThrough,...(a.transparencyEnabled!==undefined?{transparencyEnabled:a.transparencyEnabled}:{})};break;
   }
   case 'window-appearance':{const a=input.appearance;if(!/^window-([1-9]|[12][0-9]|3[0-2])$/.test(input.window||'')||!a||!integer(a.backgroundTransparency,0,100)||!['transparencyEnabled','topmost','clickThrough'].every(k=>typeof a[k]==='boolean'))fail('appearance');if(a.autoTabs!==undefined&&typeof a.autoTabs!=='boolean')fail('appearance');if(a.hotkey!==undefined&&!validShortcut(a.hotkey))fail('hotkey');next.dashboardWindowPreferences||={};next.dashboardWindowPreferences[input.window]={transparencyEnabled:a.transparencyEnabled,backgroundTransparency:a.backgroundTransparency,topmost:a.topmost,clickThrough:a.clickThrough,...(a.autoTabs!==undefined?{autoTabs:a.autoTabs}:{}),...(a.hotkey!==undefined?{hotkey:a.hotkey}:{})};break;}
   case 'window-recover':for(const a of Object.values(next.dashboardWindowPreferences||{}))a.clickThrough=false;break;
   case 'layout-grid':if(!integer(input.size,10,100)||input.size%10)fail('grid');d.gridSize=input.size;break;
   case 'tab-lock':if(typeof input.locked!=='boolean')fail('grid');d.locked=input.locked;break;
   case 'tile-rect':{const item=tile();if(d.locked||item.locked)fail('locked');if(!fits(input.rect,d.tiles,d,item.id))fail('overlap');item.rect={...input.rect};break;}
   case 'profile':{
    if(input.dashboard!==undefined&&d.locked)fail('locked');
    let existing;
    if(input.scope==='default')existing=next.profiles[next.defaults[input.field]];
    else {
     existing=Object.hasOwn(next.profiles,input.id)?next.profiles[input.id]:null;if(!existing)fail('profile');
     if(next.dashboards.some(v=>v.tiles.some(t=>t.source===existing.id&&t.locked)))fail('locked');
     if(input.dashboard!==undefined&&!d.tiles.some(t=>t.source===existing.id))fail('profile');
     if(Object.values(next.defaults).includes(existing.id)&&input.field!==existing.field)fail('field');
    }
    const p=profile(input,existing);next.profiles[p.id]=p;if(input.scope==='default')next.defaults[p.field]=p.id;break;
   }
   case 'grid':
    if(!integer(input.columns,1,10)||!integer(input.rows,1,10))fail('grid');
    if(d.tiles.length>input.columns*input.rows)fail('capacity');
    if(d.tiles.some(t=>t.locked&&(t.x>=input.columns||t.y>=input.rows)))fail('locked');
    d.columns=input.columns;d.rows=input.rows;normalizeGrid(d);break;
   case 'tile-add':{
    if(d.locked)fail('locked');if(d.tiles.length>=100)fail('capacity');
    const rect=input.freeLayout?(input.rect||firstSpace(d.tiles,d)):null;if(input.freeLayout&&!fits(rect,d.tiles,d))fail('overlap');
    const p=profile(input.profile||defaultProfile(input.field),null);next.profiles[p.id]=p;
    if(input.freeLayout){const used=new Set(d.tiles.map(t=>t.y*10+t.x));let slot=0;while(used.has(slot))slot++;d.columns=10;d.rows=10;for(const old of d.tiles)if(!old.rect)old.rect=rectangle(old,this.value.dashboards.find(v=>v.id===d.id));d.tiles.push({id:crypto.randomUUID(),source:p.id,x:slot%10,y:Math.floor(slot/10),locked:false,rect});}
    else{d.tiles.push({id:crypto.randomUUID(),source:p.id,x:0,y:0,locked:false});normalizeGrid(d);}break;
   }
   case 'tile-move':{
    const t=tile();if(t.locked)fail('locked');
    if(!integer(input.x,0,d.columns-1)||!integer(input.y,0,d.rows-1))fail('tile');
    const other=d.tiles.find(v=>v.x===input.x&&v.y===input.y&&v.id!==t.id);if(other?.locked)fail('locked');
    if(other){other.x=t.x;other.y=t.y;}t.x=input.x;t.y=input.y;break;
   }
   case 'tile-lock':if(typeof input.locked!=='boolean')fail('tile');tile().locked=input.locked;break;
   case 'lock-all':if(typeof input.locked!=='boolean')fail('tile');d.tiles.forEach(t=>t.locked=input.locked);break;
   case 'tile-remove':{
    if(d.locked)fail('locked');
    const t=tile();if(t.locked)fail('locked');d.tiles=d.tiles.filter(v=>v.id!==t.id);
    garbageCollect();break;
   }
   default:fail('operation');
  }
  this.validate(next);
  if(JSON.stringify(next)===JSON.stringify(this.value))return this.snapshot();
  next.revision=this.value.revision+1;
  this.persist(next);
  fs.writeFileSync(this.languageFile,next.language,{mode:0o600});this.value=next;return this.snapshot();
 }
}
