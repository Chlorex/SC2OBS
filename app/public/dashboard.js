import { DashboardTabs } from './dashboard-tabs.js';
import { SettingsClient } from './settings-client.js';
import { Instrument } from './instrument.js';
import { themes,colorRoles } from './themes.js';
import { canChart,defaultHistory } from './history.js';
import { initI18n,setLanguage,t,fieldLabel,translateDOM } from './i18n.js';
const $=s=>document.querySelector(s),client=new SettingsClient(),widgets=new Map();let catalog,latest={},layout='',dragId=null,contextTile=null,editingTile=null,modalColors=[...themes[0].colors],messageTimer,nativeFullscreen=false;
const tabs=new DashboardTabs(client,()=>{dragId=null;$('#tile-menu').hidden=true;$('#tile-dialog').close();render();});
const mutate=input=>tabs.mutate(input);
function message(text){$('#dashboard-message').textContent=text;$('#dashboard-message').hidden=false;clearTimeout(messageTimer);messageTimer=setTimeout(()=>$('#dashboard-message').hidden=true,5000);}
const error=e=>{const key='error.'+(e.message||'settings'),text=t(key);message(text===key?t('error.offline'):text);};
function displayMenu(tile,x,y){contextTile=tile;$('#menu-add').hidden=Boolean(tile);for(const id of ['menu-configure','menu-copy','menu-lock','menu-remove'])$('#'+id).hidden=!tile;if(tile){$('#menu-lock').textContent=t(tile.locked?'Entsperren':'Sperren');$('#menu-configure').disabled=tile.locked;$('#menu-remove').disabled=tile.locked;}const menu=$('#tile-menu');menu.hidden=false;menu.style.left=Math.max(0,Math.min(x,innerWidth-205))+'px';menu.style.top=Math.max(0,Math.min(y,innerHeight-245))+'px';}
function bindDrop(el,x,y){el.addEventListener('dragover',e=>{if(!dragId)return;e.preventDefault();e.dataTransfer.dropEffect='move';el.classList.add('drag-over');});el.addEventListener('dragleave',()=>el.classList.remove('drag-over'));el.addEventListener('drop',e=>{e.preventDefault();el.classList.remove('drag-over');const id=dragId;dragId=null;if(id)mutate({op:'tile-move',id,x,y}).catch(error);});}
function render(){
 syncToolbar();
 if(!client.value||!catalog)return;const s=client.value;tabs.render();const d=tabs.current();if(editingTile&&$('#tile-dialog').open&&!d.tiles.some(v=>v.id===editingTile.id))$('#tile-dialog').close();$('#grid-columns').value=d.columns;$('#grid-rows').value=d.rows;
 $('#lock-all').textContent=t(d.tiles.length&&d.tiles.every(v=>v.locked)?'Alle entsperren':'Alle sperren');$('#fullscreen').textContent=t(document.fullscreenElement||nativeFullscreen?'Vollbild verlassen':'Vollbild');
 const nextLayout=JSON.stringify(d)+':'+s.language;
 if(nextLayout!==layout){
  layout=nextLayout;const grid=$('#dashboard-grid');grid.style.setProperty('--columns',d.columns);grid.style.setProperty('--rows',d.rows);const frag=document.createDocumentFragment();
  for(let y=0;y<d.rows;y++)for(let x=0;x<d.columns;x++){
   const tile=d.tiles.find(v=>v.x===x&&v.y===y);
   if(!tile){const empty=document.createElement('button');empty.type='button';empty.className='empty-tile';empty.textContent='+';empty.setAttribute('aria-label',t('Leere Kachel – klicken zum Hinzufügen'));empty.addEventListener('click',()=>openEditor(null));empty.addEventListener('contextmenu',e=>{e.preventDefault();displayMenu(null,e.clientX,e.clientY);});bindDrop(empty,x,y);frag.append(empty);continue;}
   let item=widgets.get(tile.id);
   if(!item){const el=document.createElement('div');el.className='dash-tile';el.tabIndex=0;el.dataset.tile=tile.id;item={el,widget:new Instrument(el,{dashboard:true})};widgets.set(tile.id,item);
    el.addEventListener('contextmenu',e=>{e.preventDefault();const current=tabs.current().tiles.find(v=>v.id===tile.id);displayMenu(current,e.clientX,e.clientY);});
    el.addEventListener('dragstart',e=>{const current=tabs.current().tiles.find(v=>v.id===tile.id);if(current.locked){e.preventDefault();return;}dragId=tile.id;e.dataTransfer.setData('text/plain',tile.id);e.dataTransfer.effectAllowed='move';el.classList.add('dragging');});el.addEventListener('dragend',()=>{dragId=null;el.classList.remove('dragging');});
    el.addEventListener('keydown',e=>{if(e.key==='ContextMenu'||(e.shiftKey&&e.key==='F10')){e.preventDefault();const r=el.getBoundingClientRect();displayMenu(tabs.current().tiles.find(v=>v.id===tile.id),r.left+15,r.top+20);}});
    const options=document.createElement('button');options.type='button';options.className='tile-options';options.textContent='⋯';options.addEventListener('click',()=>{const r=options.getBoundingClientRect();displayMenu(tabs.current().tiles.find(v=>v.id===tile.id),r.left,r.bottom);});el.append(options);const badge=document.createElement('span');badge.className='lock-badge';el.append(badge);
   }
   item.el.classList.toggle('locked',tile.locked);item.el.draggable=!tile.locked;item.el.querySelector('.tile-options').setAttribute('aria-label',t('Einstellungen'));item.el.querySelector('.lock-badge').textContent=tile.locked?'🔒':'';item.el.title=t('Rechtsklick für Einstellungen · ziehen zum Verschieben');
   // Replace drop handlers when positions change, while preserving the renderer and its history.
   item.el.ondragover=e=>{if(!dragId)return;e.preventDefault();item.el.classList.add('drag-over');};item.el.ondragleave=()=>item.el.classList.remove('drag-over');item.el.ondrop=e=>{e.preventDefault();item.el.classList.remove('drag-over');const id=dragId;dragId=null;if(id)mutate({op:'tile-move',id,x,y}).catch(error);};
   frag.append(item.el);
  }
  grid.replaceChildren(frag);
 }
 for(const [id,item]of widgets){const tile=d.tiles.find(v=>v.id===id);if(!tile){item.widget.dispose();item.el.remove();widgets.delete(id);continue;}const profile=s.profiles[tile.source];item.widget.configure(catalog.fields.find(f=>f.id===profile.field),profile);item.widget.render(latest);}
}
function populateFields(preferred){const category=$('#tile-category').value,old=preferred||$('#tile-field').value;$('#tile-field').replaceChildren();for(const f of catalog.fields.filter(f=>category==='all'||f.category===category))$('#tile-field').add(new Option(fieldLabel(f)+(f.repeated?' · '+t('Liste'):''),f.id));if([...$('#tile-field').options].some(o=>o.value===old))$('#tile-field').value=old;historyOption();}
function historyOption(){const f=catalog.fields.find(f=>f.id===$('#tile-field').value);$('#tile-history-option').hidden=!canChart(f);}
function colorInputs(){const container=$('#tile-colors');container.hidden=$('#tile-theme').value!=='manual';container.replaceChildren();colorRoles.forEach(([,label],i)=>{const div=document.createElement('div'),lab=document.createElement('label');lab.textContent=t(label);const row=document.createElement('div'),color=document.createElement('input'),hex=document.createElement('input');color.type='color';color.value=modalColors[i];color.setAttribute('aria-label',t(label));hex.type='text';hex.maxLength=7;hex.value=modalColors[i];hex.setAttribute('aria-label',t(label)+' · '+t('Hex-Wert'));color.addEventListener('input',()=>{modalColors[i]=color.value.toUpperCase();hex.value=modalColors[i];});hex.addEventListener('input',()=>{if(/^#[0-9a-f]{6}$/i.test(hex.value)){modalColors[i]=hex.value.toUpperCase();color.value=hex.value;}});row.append(color,hex);div.append(lab,row);container.append(div);});}
function openEditor(tile){
 editingTile=tile;const p=tile?client.value.profiles[tile.source]:{field:'actor.vitals.heartRate',theme:'rsi',colors:themes[0].colors,transparency:50,history:true,title:''};
 $('#tile-error').textContent='';$('#tile-dialog-title').textContent=t(tile?'Kachel einstellen':'Kachel hinzufügen');$('#tile-save').textContent=t(tile?'Speichern':'Hinzufügen');
 $('#tile-category').replaceChildren();for(const c of [{id:'all',label:'Alle'},...catalog.categories])$('#tile-category').add(new Option(t(c.label),c.id));$('#tile-category').value='all';populateFields(p.field);
 $('#tile-theme').replaceChildren();for(const theme of themes)$('#tile-theme').add(new Option(theme.name.split(' · ').map(part=>t(part)).join(' · '),theme.id));$('#tile-theme').add(new Option(t('Manuelle Farbanpassung'),'manual'));$('#tile-theme').value=p.theme;modalColors=[...p.colors];colorInputs();$('#tile-title').value=p.title||'';$('#tile-transparency').value=p.transparency;$('#tile-transparency-value').textContent=p.transparency+' %';$('#tile-history').checked=p.history;$('#tile-locked').checked=tile?.locked||false;$('#tile-dialog').showModal();
}
$('#tile-category').addEventListener('change',()=>populateFields());$('#tile-field').addEventListener('change',()=>{historyOption();$('#tile-history').checked=defaultHistory(catalog.fields.find(f=>f.id===$('#tile-field').value));});$('#tile-theme').addEventListener('change',()=>{const theme=themes.find(v=>v.id===$('#tile-theme').value);if(theme)modalColors=[...theme.colors];colorInputs();});$('#tile-transparency').addEventListener('input',()=>$('#tile-transparency-value').textContent=$('#tile-transparency').value+' %');$('#tile-cancel').addEventListener('click',()=>$('#tile-dialog').close());
$('#tile-form').addEventListener('submit',async e=>{
 e.preventDefault();$('#tile-save').disabled=true;
 const p={field:$('#tile-field').value,title:$('#tile-title').value,theme:$('#tile-theme').value,colors:[...modalColors],transparency:Number($('#tile-transparency').value),history:$('#tile-history').checked};
 try{
  let tile=editingTile;
  if(tile)await mutate({op:'profile',id:tile.source,...p});else{const old=new Set(tabs.current().tiles.map(v=>v.id));await mutate({op:'tile-add',profile:p});tile=tabs.current().tiles.find(v=>!old.has(v.id));}
  if(tile&&tile.locked!==$('#tile-locked').checked)await mutate({op:'tile-lock',id:tile.id,locked:$('#tile-locked').checked});$('#tile-dialog').close();
 }catch(e){$('#tile-error').textContent=t('error.'+e.message);}finally{$('#tile-save').disabled=false;}
});
$('#add-tile').addEventListener('click',()=>openEditor(null));for(const id of ['grid-columns','grid-rows'])$('#'+id).addEventListener('change',()=>mutate({op:'grid',columns:Number($('#grid-columns').value),rows:Number($('#grid-rows').value)}).catch(e=>{error(e);render();}));
$('#lock-all').addEventListener('click',()=>mutate({op:'lock-all',locked:!tabs.current().tiles.every(v=>v.locked)}).catch(error));
$('#menu-add').addEventListener('click',()=>openEditor(null));$('#menu-configure').addEventListener('click',()=>{if(contextTile&&!contextTile.locked)openEditor(contextTile);});$('#menu-lock').addEventListener('click',()=>{if(contextTile)mutate({op:'tile-lock',id:contextTile.id,locked:!contextTile.locked}).catch(error);});$('#menu-remove').addEventListener('click',()=>{if(contextTile)mutate({op:'tile-remove',id:contextTile.id}).catch(error);});$('#menu-copy').addEventListener('click',async()=>{if(contextTile)try{await navigator.clipboard.writeText(location.origin+'/overlay?source='+contextTile.source);message(t('Kopiert ✓'));}catch{message(location.origin+'/overlay?source='+contextTile.source);}});
document.addEventListener('click',()=>$('#tile-menu').hidden=true);document.addEventListener('keydown',e=>{if(e.key==='Escape')$('#tile-menu').hidden=true;});
async function fullscreen(){if(window.chrome?.webview){window.chrome.webview.postMessage('fullscreen');return;}try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen();}catch(e){message(t('Vollbild'));}render();}
const toolbar=$('#dashboard-toolbar'),reveal=$('#toolbar-reveal'),fullscreenMedia=matchMedia('(display-mode: fullscreen)');
let toolbarFullscreen=false;
function openToolbar(value){document.body.classList.toggle('toolbar-open',value);reveal.setAttribute('aria-expanded',String(value));}
function syncToolbar(){const active=Boolean(document.fullscreenElement||nativeFullscreen||fullscreenMedia.matches);document.body.classList.toggle('is-fullscreen',active);if(active!==toolbarFullscreen){toolbarFullscreen=active;openToolbar(false);}}
document.addEventListener('pointermove',e=>{if(toolbarFullscreen)openToolbar(e.clientY<=6||toolbar.contains(e.target));});
document.addEventListener('pointerdown',e=>{if(toolbarFullscreen&&!toolbar.contains(e.target)&&e.target!==reveal)openToolbar(false);});
reveal.addEventListener('pointerenter',()=>openToolbar(true));reveal.addEventListener('click',()=>openToolbar(true));
document.addEventListener('focusin',e=>{if(toolbarFullscreen&&(toolbar.contains(e.target)||e.target===reveal))openToolbar(true);});
document.addEventListener('focusout',()=>{queueMicrotask(()=>{if(toolbarFullscreen&&!toolbar.contains(document.activeElement)&&document.activeElement!==reveal&&!toolbar.matches(':hover'))openToolbar(false);});});
fullscreenMedia.addEventListener('change',syncToolbar);window.addEventListener('resize',syncToolbar);syncToolbar();
$('#fullscreen').addEventListener('click',fullscreen);document.addEventListener('fullscreenchange',render);window.chrome?.webview?.addEventListener('message',e=>{if(e.data==='fullscreen-on'||e.data==='fullscreen-off'){nativeFullscreen=e.data==='fullscreen-on';render();}});
document.addEventListener('keydown',e=>{if(window.chrome?.webview&&(e.key==='F11'||(e.key==='Escape'&&nativeFullscreen&&!document.querySelector('dialog[open]')))){e.preventDefault();fullscreen();}});
for(const b of document.querySelectorAll('[data-language]'))b.addEventListener('click',()=>mutate({op:'language',language:b.dataset.language}).catch(error));
document.addEventListener('languagechange',()=>{document.title=t('SCDDB Dashboard');render();});
try{await initI18n();catalog=await fetch('/catalog').then(r=>r.json());client.onChange(settings=>{setLanguage(settings.language);window.chrome?.webview?.postMessage('language:'+settings.language);translateDOM();render();});await client.refresh();const stream=new EventSource('/events');stream.onmessage=e=>{latest=JSON.parse(e.data);client.observe(latest);for(const item of widgets.values())item.widget.render(latest);};stream.onerror=()=>{latest={};for(const item of widgets.values())item.widget.render(latest);};}catch(e){error(e);}
