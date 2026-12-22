import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { catalog,fieldById } from './catalog.mjs';
import { themes } from './public/themes.js';
import { canChart,defaultHistory } from './public/history.js';

export class SettingsError extends Error { constructor(code){super(code);this.code=code;} }
const fail=code=>{throw new SettingsError(code);};
const initial=()=>({version:1,revision:0,language:'de',profiles:{},defaults:{},dashboard:{columns:5,rows:5,tiles:[]}});
const integer=(n,min,max)=>Number.isInteger(n)&&n>=min&&n<=max;
export function profile(input,existing){
 if(!input||!fieldById.has(input.field))fail('field');
 const field=fieldById.get(input.field),theme=themes.find(t=>t.id===input.theme);
 if(!theme&&input.theme!=='manual')fail('theme');
 if(!Array.isArray(input.colors)||input.colors.length!==4||!input.colors.every(v=>/^#[0-9a-f]{6}$/i.test(v)))fail('colors');
 if(!integer(input.transparency,0,100)||typeof input.history!=='boolean')fail('options');
 if(input.title!=null&&(typeof input.title!=='string'||input.title.length>100))fail('title');
 return {id:existing?.id||crypto.randomUUID(),field:field.id,title:input.title?.trim()||'',theme:input.theme,colors:input.colors.map(s=>s.toUpperCase()),transparency:input.transparency,history:canChart(field)&&input.history};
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
   try { const saved=JSON.parse(fs.readFileSync(this.file,'utf8'));this.validate(saved);this.value=saved; }
   catch { fs.copyFileSync(this.file,this.file+'.invalid-'+Date.now()); }
  }
  fs.writeFileSync(this.languageFile,this.value.language,{mode:0o600});
 }
 validate(s){
  if(!s||s.version!==1||!integer(s.revision,0,Number.MAX_SAFE_INTEGER)||!['de','en','fr'].includes(s.language)||!s.profiles||!s.defaults||!s.dashboard)fail('settings');
  if([s.profiles,s.defaults,s.dashboard].some(value=>Object.getPrototypeOf(value)!==Object.prototype))fail('settings');
  if(Object.keys(s.profiles).length>512||Object.keys(s.defaults).length>catalog.fields.length)fail('capacity');
  for(const [id,p] of Object.entries(s.profiles)){
   if(!/^[a-f0-9-]{36}$/.test(id)||p.id!==id)fail('settings');profile(p,p);
  }
  for(const [field,id] of Object.entries(s.defaults))if(!fieldById.has(field)||s.profiles[id]?.field!==field)fail('settings');
  const d=s.dashboard;if(!integer(d.columns,4,6)||!integer(d.rows,4,6)||!Array.isArray(d.tiles)||d.tiles.length>d.columns*d.rows)fail('grid');
  const ids=new Set(),slots=new Set();
  for(const tile of d.tiles){
   const slot=tile.x+tile.y*d.columns;
   if(!/^[a-f0-9-]{36}$/.test(tile.id)||ids.has(tile.id)||!s.profiles[tile.source]||typeof tile.locked!=='boolean'||!integer(tile.x,0,d.columns-1)||!integer(tile.y,0,d.rows-1)||slots.has(slot))fail('tile');
   ids.add(tile.id);slots.add(slot);
  }
 }
 snapshot(){return structuredClone(this.value);}
 apply(input){
  if(!input||typeof input!=='object')fail('settings');
  const next=this.snapshot(),d=next.dashboard;
  const tile=()=>d.tiles.find(t=>t.id===input.id)||fail('tile');
  switch(input.op){
   case 'language':if(!['de','en','fr'].includes(input.language))fail('language');next.language=input.language;break;
   case 'profile':{
    let existing;
    if(input.scope==='default')existing=next.profiles[next.defaults[input.field]];
    else {
     existing=Object.hasOwn(next.profiles,input.id)?next.profiles[input.id]:null;if(!existing)fail('profile');
     if(d.tiles.some(t=>t.source===existing.id&&t.locked))fail('locked');
     if(Object.values(next.defaults).includes(existing.id)&&input.field!==existing.field)fail('field');
    }
    const p=profile(input,existing);next.profiles[p.id]=p;if(input.scope==='default')next.defaults[p.field]=p.id;break;
   }
   case 'grid':
    if(!integer(input.columns,4,6)||!integer(input.rows,4,6))fail('grid');
    if(d.tiles.length>input.columns*input.rows)fail('capacity');
    if(d.tiles.some(t=>t.locked&&(t.x>=input.columns||t.y>=input.rows)))fail('locked');
    d.columns=input.columns;d.rows=input.rows;normalizeGrid(d);break;
   case 'tile-add':{
    if(d.tiles.length>=d.columns*d.rows)fail('capacity');
    const p=profile(input.profile||defaultProfile(input.field),null);next.profiles[p.id]=p;
    d.tiles.push({id:crypto.randomUUID(),source:p.id,x:0,y:0,locked:false});normalizeGrid(d);break;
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
    const t=tile();if(t.locked)fail('locked');d.tiles=d.tiles.filter(v=>v.id!==t.id);
    if(!Object.values(next.defaults).includes(t.source)&&!d.tiles.some(v=>v.source===t.source))delete next.profiles[t.source];break;
   }
   default:fail('operation');
  }
  this.validate(next);
  if(JSON.stringify(next)===JSON.stringify(this.value))return this.snapshot();
  next.revision=this.value.revision+1;
  fs.writeFileSync(this.file+'.tmp',JSON.stringify(next,null,2),{mode:0o600});fs.renameSync(this.file+'.tmp',this.file);
  fs.writeFileSync(this.languageFile,next.language,{mode:0o600});this.value=next;return this.snapshot();
 }
}
