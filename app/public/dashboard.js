import {TileEditor} from './tile-editor.js';
import {automaticTab,overlaySuppressed} from './overlay-policy.js';
import {WindowOptions} from './window-options.js';
import { rectangle,fits,snapRectangle,dockRectangle } from './layout.js';
import { DashboardTabs } from './dashboard-tabs.js';
import { SettingsClient } from './settings-client.js';
import { Instrument } from './instrument.js';
import { themes,colorRoles } from './themes.js';
import { canChart,defaultHistory } from './history.js';
import { initI18n,setLanguage,t,fieldLabel,translateDOM } from './i18n.js';
const $=s=>document.querySelector(s),client=new SettingsClient(),widgets=new Map();let catalog,latest={},layout='',dragId=null,contextTile=null,editingTile=null,modalColors=[...themes[0].colors],messageTimer,nativeFullscreen=false;
const tabs=new DashboardTabs(client,()=>{dragId=null;$('#tile-menu').hidden=true;$('#tile-dialog').close();render();});
const windowOptions=new WindowOptions(client);
const mutate=input=>tabs.mutate(input);
function message(text){$('#dashboard-message').textContent=text;$('#dashboard-message').hidden=false;clearTimeout(messageTimer);messageTimer=setTimeout(()=>$('#dashboard-message').hidden=true,5000);}
const error=e=>{const key='error.'+(e.message||'settings'),text=t(key);message(text===key?t('error.offline'):text);};
function displayMenu(tile,x,y){contextTile=tile;$('#menu-add').hidden=Boolean(tile);for(const id of ['menu-configure','menu-copy','menu-lock','menu-remove'])$('#'+id).hidden=!tile;if(tile){$('#menu-lock').textContent=t(tile.locked?'Entsperren':'Sperren');$('#menu-configure').disabled=tile.locked;$('#menu-remove').disabled=tile.locked;}const menu=$('#tile-menu');menu.hidden=false;menu.style.left=Math.max(0,Math.min(x,innerWidth-205))+'px';menu.style.top=Math.max(0,Math.min(y,innerHeight-245))+'px';}
function bindDrop(el,x,y){el.addEventListener('dragover',e=>{if(!dragId)return;e.preventDefault();e.dataTransfer.dropEffect='move';el.classList.add('drag-over');});el.addEventListener('dragleave',()=>el.classList.remove('drag-over'));el.addEventListener('drop',e=>{e.preventDefault();el.classList.remove('drag-over');const id=dragId;dragId=null;if(id)mutate({op:'tile-move',id,x,y}).catch(error);});}
function render(){
 syncToolbar();if(!client.value||!catalog)return;const context=latest.overlayContext;windowOptions.observe(latest);const hide=overlaySuppressed(context)||latest.overlayControl?.hidden===true;document.body.classList.toggle('overlay-suppressed',windowOptions.shouldSuppress(hide));windowOptions.suppress(hide);if(windowOptions.value?.autoTabs){const id=automaticTab(client.value.dashboards,context);if(id&&id!==tabs.id){tabs.id=id;tabs.remember();}}tabs.render();const d=tabs.current(),grid=$('#dashboard-grid');$('#grid-size').value=d.gridSize||20;grid.style.setProperty('--snap',(d.gridSize||20)+'px');grid.classList.toggle('tab-locked',!!d.locked);$('#lock-all').textContent=t(d.locked?'Tab entsperren':'Tab sperren');
 const signature=JSON.stringify(d)+JSON.stringify(d.tiles.map(tile=>client.value.profiles[tile.source]))+client.value.language;if(signature!==layout){layout=signature;for(const item of widgets.values())item.widget.dispose();widgets.clear();grid.replaceChildren();

 for(const tile of d.tiles){const el=document.createElement('div');el.className='dash-tile';el.dataset.tile=tile.id;el.tabIndex=0;place(el,rectangle(tile,d));el.classList.toggle('locked',tile.locked||d.locked);const widget=new Instrument(el,{dashboard:true});widgets.set(tile.id,{el,widget});const p=client.value.profiles[tile.source];colorRoles.forEach(([key],i)=>el.style.setProperty('--'+key,p.colors[i]));el.style.setProperty('--panel-opacity',(100-p.transparency)+'%');widget.configure(catalog.fields.find(f=>f.id===p.field),p);el.oncontextmenu=e=>{e.preventDefault();displayMenu(tile,e.clientX,e.clientY);};
 const options=document.createElement('button');options.className='tile-options';options.textContent='⋯';options.onclick=e=>{e.stopPropagation();displayMenu(tile,e.clientX,e.clientY);};el.append(options);
 if(p.action){const action=document.createElement('button');action.className='tile-action';action.textContent=p.actionOnly?(p.title||p.action):t('Auslösen');action.onclick=()=>triggerAction(p.action,action);el.append(action);if(p.actionOnly){widget.box.hidden=true;widget.offline.hidden=true;el.classList.add('action-only');el.style.setProperty('--accent',p.colors[0]);el.style.setProperty('--panel',p.colors[2]);}}
 if(!tile.locked&&!d.locked){const move=document.createElement('button');move.className='tile-move';move.textContent='✥';move.title=t('Verschieben');el.append(move);move.onpointerdown=e=>beginGeometry(e,tile,el,false);for(const edge of ['n','e','s','w','ne','nw','se','sw']){const h=document.createElement('span');h.className='resize-handle resize-'+edge;el.append(h);h.onpointerdown=e=>beginGeometry(e,tile,el,edge);}}if(!d.locked){const size=document.createElement('span');size.className='tile-dimensions';size.setAttribute('aria-hidden','true');el.append(size);updateSize(el,rectangle(tile,d));}grid.append(el);}
 }for(const [id,item]of widgets){const tile=d.tiles.find(v=>v.id===id),p=client.value.profiles[tile.source];item.widget.applyAppearance(latest);if(p.actionOnly)item.widget.fit();if(!p.actionOnly){item.widget.configure(catalog.fields.find(f=>f.id===p.field),p);item.widget.render(latest);}item.el.classList.toggle('hide-empty-overlay',!!p.hideWithoutData&&!p.actionOnly&&!latest.values?.[p.field]);}
 document.body.classList.toggle('window-overlay',windowOptions.isOverlay());
}
function updateSize(el,r){const label=el.querySelector('.tile-dimensions');if(!label)return;const board=$('#dashboard-grid').getBoundingClientRect(),snap=tabs.current().gridSize||20;label.textContent=Math.max(1,Math.round(r.w*board.width/10000/snap))+' × '+Math.max(1,Math.round(r.h*board.height/10000/snap));}
function place(el,r){updateSize(el,r);Object.assign(el.style,{left:r.x/100+'%',top:r.y/100+'%',width:r.w/100+'%',height:r.h/100+'%'});}
let pendingRect=null,availableActions=[],geometryActive=false;
function beginGeometry(e,tile,el,edge){
 if(e.button!==0)return;e.preventDefault();const d=tabs.current(),board=$('#dashboard-grid').getBoundingClientRect(),initial=rectangle(tile,d),startX=e.clientX,startY=e.clientY,snap=d.gridSize||20;let candidate=initial;geometryActive=true;el.setPointerCapture(e.pointerId);
 el.onpointermove=event=>{const dx=(event.clientX-startX)/board.width*10000,dy=(event.clientY-startY)/board.height*10000;let r={...initial};if(!edge){r.x+=dx;r.y+=dy;}else{if(edge.includes('e'))r.w+=dx;if(edge.includes('s'))r.h+=dy;if(edge.includes('w')){r.x+=dx;r.w-=dx;}if(edge.includes('n')){r.y+=dy;r.h-=dy;}}r=snapRectangle(r,board.width,board.height,snap,edge);r=dockRectangle(r,d.tiles,d,tile.id,board.width,board.height,snap,edge);if(r.w*board.width/10000>=80&&r.h*board.height/10000>=60&&fits(r,d.tiles,d,tile.id)){candidate=r;place(el,r);}};
 let finished=false;
 const finish=async(event,cancel=false)=>{if(finished)return;finished=true;el.onpointermove=null;el.onpointerup=null;el.onpointercancel=null;el.onlostpointercapture=null;window.removeEventListener('blur',cancelDrag);geometryActive=false;if(cancel)candidate=initial;try{if(el.hasPointerCapture(e.pointerId))el.releasePointerCapture(e.pointerId);}catch{}try{await mutate({op:'tile-rect',id:tile.id,rect:candidate});}catch(err){place(el,initial);error(err);}finally{render();}};
 const cancelDrag=()=>finish(null,true);el.onpointerup=event=>finish(event);el.onpointercancel=cancelDrag;el.onlostpointercapture=cancelDrag;window.addEventListener('blur',cancelDrag,{once:true});

}
async function triggerAction(name,button){button.disabled=true;try{const token=await client.authorize();const response=await fetch('/api/action',{method:'POST',headers:{'Content-Type':'application/json','X-Settings-Token':token},body:JSON.stringify({actionName:name})});const result=await response.json();if(!response.ok||!result.ok)throw Error(result.error||'action-failed');message(t('Aktion gesendet'));}catch(e){error(e);}finally{button.disabled=false;}}
const editor=new TileEditor({getCatalog:()=>catalog,getActions:()=>availableActions,onError:error,onSave:async(profile,locked,existing)=>{
 let tile=existing;if(tile)await mutate({op:'profile',id:tile.source,...profile});else{const old=new Set(tabs.current().tiles.map(v=>v.id));await mutate({op:'tile-add',profile,freeLayout:true,...(pendingRect?{rect:pendingRect}:{})});tile=tabs.current().tiles.find(v=>!old.has(v.id));}
 if(tile&&tile.locked!==locked)await mutate({op:'tile-lock',id:tile.id,locked});
}});
function openEditor(tile){if(!catalog)return;if(tabs.current().locked){message(t('Tab entsperren'));return;}editor.open(tile,tile?client.value.profiles[tile.source]:{field:'actor.vitals.heartRate',theme:'rsi',colors:themes[0].colors,transparency:50,history:true,title:''});}
$('#add-tile').addEventListener('click',()=>{pendingRect=null;openEditor(null);});$('#grid-size').onchange=()=>mutate({op:'layout-grid',size:Number($('#grid-size').value)}).catch(error);
$('#lock-all').addEventListener('click',()=>mutate({op:'tab-lock',locked:!tabs.current().locked}).catch(error));
$('#menu-add').addEventListener('click',()=>openEditor(null));$('#menu-configure').addEventListener('click',()=>{if(contextTile&&!contextTile.locked)openEditor(contextTile);});$('#menu-lock').addEventListener('click',()=>{if(contextTile)mutate({op:'tile-lock',id:contextTile.id,locked:!contextTile.locked}).catch(error);});$('#menu-remove').addEventListener('click',()=>{if(contextTile)mutate({op:'tile-remove',id:contextTile.id}).catch(error);});$('#menu-copy').addEventListener('click',async()=>{if(contextTile)try{await navigator.clipboard.writeText(location.origin+'/overlay?source='+contextTile.source);message(t('Kopiert ✓'));}catch{message(location.origin+'/overlay?source='+contextTile.source);}});
document.addEventListener('click',()=>$('#tile-menu').hidden=true);document.addEventListener('keydown',e=>{if(e.key==='Escape')$('#tile-menu').hidden=true;});
async function fullscreen(){if(window.chrome?.webview){window.chrome.webview.postMessage('fullscreen');return;}try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen();}catch(e){message(t('Vollbild'));}render();}
const toolbar=$('#dashboard-toolbar'),reveal=$('#toolbar-reveal'),fullscreenMedia=matchMedia('(display-mode: fullscreen)');
let toolbarFullscreen=false,toolbarRecovered=false;
document.addEventListener('overlay-recovered',()=>{toolbarRecovered=true;openToolbar(true);});
function openToolbar(value){document.body.classList.toggle('toolbar-open',value);reveal.setAttribute('aria-expanded',String(value));}
function syncToolbar(){const active=Boolean(document.fullscreenElement||nativeFullscreen||fullscreenMedia.matches);document.body.classList.toggle('is-fullscreen',active);if(active!==toolbarFullscreen){toolbarFullscreen=active;openToolbar(false);}}
document.addEventListener('pointermove',e=>{if(toolbarFullscreen)openToolbar(toolbarRecovered||e.clientY<=6||toolbar.contains(e.target));});
document.addEventListener('pointerdown',e=>{if(toolbarFullscreen&&!toolbar.contains(e.target)&&e.target!==reveal){toolbarRecovered=false;openToolbar(false);}});
reveal.addEventListener('pointerenter',()=>openToolbar(true));reveal.addEventListener('click',()=>openToolbar(true));
document.addEventListener('focusin',e=>{if(toolbarFullscreen&&(toolbar.contains(e.target)||e.target===reveal))openToolbar(true);});
document.addEventListener('focusout',()=>{queueMicrotask(()=>{if(toolbarFullscreen&&!toolbar.contains(document.activeElement)&&document.activeElement!==reveal&&!toolbar.matches(':hover'))openToolbar(false);});});
fullscreenMedia.addEventListener('change',syncToolbar);window.addEventListener('resize',syncToolbar);syncToolbar();
$('#fullscreen').addEventListener('click',fullscreen);document.addEventListener('fullscreenchange',render);window.chrome?.webview?.addEventListener('message',e=>{if(e.data==='fullscreen-on'||e.data==='fullscreen-off'){nativeFullscreen=e.data==='fullscreen-on';render();}});
document.addEventListener('keydown',e=>{if(window.chrome?.webview&&(e.key==='F11'||(e.key==='Escape'&&nativeFullscreen&&!document.querySelector('dialog[open]')))){e.preventDefault();fullscreen();}});
for(const b of document.querySelectorAll('[data-language]'))b.addEventListener('click',()=>mutate({op:'language',language:b.dataset.language}).catch(error));
document.addEventListener('languagechange',()=>{document.title=t('SCDDB Dashboard');render();});
try{await initI18n();catalog=await fetch('/catalog').then(r=>r.json());availableActions=(await fetch('/actions').then(r=>r.json())).actions||[];setInterval(async()=>{try{availableActions=(await fetch('/actions').then(r=>r.json())).actions||[];}catch{}},5000);client.onChange(settings=>{setLanguage(settings.language);window.chrome?.webview?.postMessage('language:'+settings.language);translateDOM();render();});await client.refresh();const stream=new EventSource('/events');stream.onmessage=e=>{latest=JSON.parse(e.data);client.observe(latest);if(!geometryActive)render();};stream.onerror=()=>{latest={};if(!geometryActive)render();};}catch(e){error(e);}


$('#dashboard-grid').oncontextmenu=e=>{if(e.target.closest('.dash-tile'))return;e.preventDefault();pendingRect=null;displayMenu(null,e.clientX,e.clientY);};
$('#floating-add').onclick=()=>{pendingRect=null;openEditor(null);};


new ResizeObserver(()=>{if(!client.value)return;const d=tabs.current();for(const tile of d.tiles){const item=widgets.get(tile.id);if(item)updateSize(item.el,rectangle(tile,d));}}).observe($('#dashboard-grid'));
