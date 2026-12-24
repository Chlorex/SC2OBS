import { themes,colorRoles,hexToRgb,rgbToHex,hsvToRgb,rgbToHsv } from './themes.js';
import { canChart,defaultHistory,transparency } from './history.js';
import { SettingsClient } from './settings-client.js';
import { initI18n,setLanguage,t,fieldLabel,fieldDescription,translateDOM } from './i18n.js';
const $=s=>document.querySelector(s),client=new SettingsClient();
const fragment=location.hash.slice(1);if(/^[a-f0-9]{64}$/.test(fragment)){sessionStorage.setItem('scddb-admin',fragment);history.replaceState(null,'',location.pathname);}
const token=sessionStorage.getItem('scddb-admin')||sessionStorage.getItem('hud-admin')||'';
let catalog,selectedCategory='all',latest={},colors=[...themes[0].colors],lastURL='',dirty=false,saveTimer,appliedProfile='',lastRemember='',pendingDraft=null;
let saved={};try{saved=JSON.parse(localStorage.getItem('scddb-designer')||localStorage.getItem('hud-designer')||'{}');}catch{}if(!saved||typeof saved!=='object')saved={};
const historyPreferences=saved.history&&typeof saved.history==='object'?saved.history:{};
const error=e=>{const key='error.'+(e.message||'settings'),text=t(key);$('#message').textContent=text===key?t('error.offline'):text;};
async function action(name,data={}){
 try{const response=await fetch('/api/'+name,{method:'POST',headers:{'Content-Type':'application/json','X-Admin-Token':token},body:JSON.stringify(data)});const result=await response.json();if(!response.ok)throw Error(result.error);$('#message').textContent=t('Aktion ausgeführt.');return true;}
 catch(e){$('#message').textContent=t(e.message||'Begleitprogramm nicht erreichbar');return false;}
}
function selected(){return catalog?.fields.find(f=>f.id===$('#instrument').value);}
function currentProfile(){return client.value?.profiles[client.value.defaults[selected()?.id]];}
function desired(){const field=selected();return field?{op:'profile',scope:'default',obsFrame:$('#obs-frame').checked,manufacturerDesign:$('#obs-manufacturer').checked,field:field.id,theme:$('#theme').value,colors:[...colors],transparency:transparency($('#background-transparency').value),history:canChart(field)&&$('#history-enabled').checked}:null;}
function remember(){try{const next=JSON.stringify({field:selected()?.id,colors,theme:$('#theme').value,transparency:Number($('#background-transparency').value),history:historyPreferences});if(next!==lastRemember){localStorage.setItem('scddb-designer',next);lastRemember=next;}}catch{}}
function applyControls(p){$('#obs-frame').checked=p.obsFrame!==false;$('#obs-manufacturer').checked=!!p.manufacturerDesign;colors=[...p.colors];$('#theme').value=p.theme;$('#background-transparency').value=p.transparency;$('#history-enabled').checked=p.history;appliedProfile=JSON.stringify(p);updateSwatches();}
function render(){
 const field=selected();$('#transparency-value').textContent=$('#background-transparency').value+' %';
 if(!field){$('#history-option').hidden=true;$('#copy-link').disabled=true;$('#obs-url').value='';$('#preview').removeAttribute('src');$('#field-title').textContent=t('Kein passendes Instrument');$('#field-path').textContent='';$('#field-description').textContent=t('Suchbegriff anpassen oder eine andere Kategorie wählen.');return;}
 $('#history-option').hidden=!canChart(field);$('#field-title').textContent=fieldLabel(field);$('#field-path').textContent=field.id;$('#field-description').textContent=fieldDescription(field);
 $('#sdk-description').textContent=field.description||'';$('#sdk-details').hidden=!field.description;
 const p=currentProfile();$('#copy-link').disabled=!p;
 if(p){const url=location.origin+'/overlay?source='+p.id;$('#obs-url').value=url;if(url!==lastURL){$('#preview').src=url+'&preview=1';lastURL=url;}}
 else {$('#obs-url').value=t('Quelle wird vorbereitet …');$('#preview').removeAttribute('src');lastURL='';}
 const available=latest.values?.[field.id]!=null;
 $('#field-availability').textContent=t(available?(latest.demo?'Demodaten verfügbar':'Live-Daten verfügbar'):'Aktuell kein Wert · Vorschau mit Beispieldaten');
 $('#preview-status').textContent=t(available?(latest.demo?'DEMO':'LIVE'):'VORSCHAU · BEISPIELDATEN');
 remember();
}
async function persist(input=desired()){
 clearTimeout(saveTimer);saveTimer=null;if(pendingDraft===input)pendingDraft=null;if(!input)return;const signature=JSON.stringify(input);
 try{await client.mutate(input);if(JSON.stringify(desired())===signature){dirty=false;appliedProfile=JSON.stringify(currentProfile());$('#message').textContent=t('Einstellungen gespeichert');}render();}catch(e){error(e);}
}
function changed(){dirty=true;pendingDraft=desired();render();if(!saveTimer)saveTimer=setTimeout(()=>persist(pendingDraft),180);}
function selectField(){
 if(pendingDraft)persist(pendingDraft);clearTimeout(saveTimer);saveTimer=null;dirty=false;const f=selected();if(!f){render();return;}
 const p=currentProfile();
 if(p)applyControls(p);else{$('#history-enabled').checked=typeof historyPreferences[f.id]==='boolean'?historyPreferences[f.id]:defaultHistory(f);dirty=true;persist();}
 render();
}
function populate(preferred,load=true){
 const term=$('#search').value.toLocaleLowerCase();const options=catalog.fields.filter(f=>(selectedCategory==='all'||f.category===selectedCategory)&&(!term||[fieldLabel(f),f.id,f.description].join(' ').toLocaleLowerCase().includes(term)));
 const previous=preferred||$('#instrument').value;$('#instrument').replaceChildren();for(const f of options)$('#instrument').add(new Option(fieldLabel(f)+(f.repeated?' · '+t('Liste'):''),f.id));
 $('#instrument').disabled=!options.length;if(!options.length)$('#instrument').add(new Option(t('Keine passenden Instrumente'),''));else if(options.some(f=>f.id===previous))$('#instrument').value=previous;
 $('#catalog-count').textContent=t('{count} / {total} Instrumente',{count:options.length,total:catalog.fields.length});if(load)selectField();else render();
}
function categories(){
 $('#categories').replaceChildren();for(const c of [{id:'all',label:'Alle'},...catalog.categories]){const count=c.id==='all'?catalog.fields.length:catalog.fields.filter(f=>f.category===c.id).length;if(!count)continue;const b=document.createElement('button');b.type='button';b.dataset.category=c.id;b.textContent=t(c.label)+' · '+count;b.className='category';const active=c.id===selectedCategory;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active));b.addEventListener('click',()=>{selectedCategory=c.id;categories();populate();});$('#categories').append(b);}
}
function themeOptions(){const old=$('#theme').value;$('#theme').replaceChildren();for(const theme of themes)$('#theme').add(new Option(theme.name.split(' · ').map(part=>t(part)).join(' · '),theme.id));$('#theme').add(new Option(t('Manuelle Farbanpassung'),'manual'));$('#theme').value=old||'rsi';}
function updateSwatches(){
 $('#manual-colors').hidden=$('#theme').value!=='manual';$('#manual-colors').replaceChildren();colorRoles.forEach(([,label],i)=>{const container=document.createElement('div'),b=document.createElement('button');b.type='button';b.className='swatch';b.style.backgroundColor=colors[i];b.setAttribute('aria-label',t('{label} ändern',{label:t(label)}));b.title=t(label)+' '+colors[i];b.addEventListener('click',()=>openColor(i));const text=document.createElement('span');text.textContent=t(label);container.append(b,text);$('#manual-colors').append(container);});
}
let editing=0,hsv=[0,0,1],pending='#FFFFFF';
const wheel=$('#color-wheel'),ctx=wheel.getContext('2d');
function drawWheel(){const size=224,r=110,img=ctx.createImageData(size,size);for(let y=0;y<size;y++)for(let x=0;x<size;x++){const dx=x-size/2,dy=y-size/2,s=Math.hypot(dx,dy)/r;if(s>1)continue;const rgb=hsvToRgb((Math.atan2(dy,dx)*180/Math.PI+360)%360,s,hsv[2]);img.data.set([...rgb,255],(y*size+x)*4);}ctx.putImageData(img,0,0);const a=hsv[0]*Math.PI/180;ctx.beginPath();ctx.arc(112+Math.cos(a)*hsv[1]*r,112+Math.sin(a)*hsv[1]*r,5,0,Math.PI*2);ctx.strokeStyle='#fff';ctx.lineWidth=2;ctx.stroke();}
function syncColor(rgb){pending=rgbToHex(rgb);hsv=rgbToHsv(...rgb);$('#color-native').value=pending;$('#color-hex').value=pending;['r','g','b'].forEach((v,i)=>$('#color-'+v).value=rgb[i]);$('#color-brightness').value=Math.round(hsv[2]*100);drawWheel();}
function openColor(index){editing=index;$('#color-title').textContent=t('{label} auswählen',{label:t(colorRoles[index][1])});syncColor(hexToRgb(colors[index]));$('#color-dialog').showModal();}
$('#color-native').addEventListener('input',e=>syncColor(hexToRgb(e.target.value)));
$('#color-hex').addEventListener('input',e=>{const value=e.target.value;if(/^#?[0-9a-f]{6}$/i.test(value))syncColor(hexToRgb(value.startsWith('#')?value:'#'+value));});
for(const channel of ['r','g','b'])$('#color-'+channel).addEventListener('input',()=>{const rgb=['r','g','b'].map(c=>Number($('#color-'+c).value));if(rgb.every(v=>Number.isInteger(v)&&v>=0&&v<=255))syncColor(rgb);});
$('#color-brightness').addEventListener('input',e=>{const h=hsv[0],s=hsv[1];syncColor(hsvToRgb(h,s,Number(e.target.value)/100));hsv[0]=h;hsv[1]=s;});
let dragging=false;function pickWheel(e){const rect=wheel.getBoundingClientRect(),dx=(e.clientX-rect.left)*224/rect.width-112,dy=(e.clientY-rect.top)*224/rect.height-112;syncColor(hsvToRgb((Math.atan2(dy,dx)*180/Math.PI+360)%360,Math.min(1,Math.hypot(dx,dy)/110),hsv[2]));}
wheel.addEventListener('pointerdown',e=>{dragging=true;wheel.setPointerCapture(e.pointerId);pickWheel(e);});wheel.addEventListener('pointermove',e=>{if(dragging)pickWheel(e);});wheel.addEventListener('pointerup',()=>dragging=false);
$('#color-dialog').addEventListener('close',()=>{if($('#color-dialog').returnValue==='apply'){colors[editing]=pending;updateSwatches();changed();}});
$('#theme').addEventListener('change',()=>{const theme=themes.find(v=>v.id===$('#theme').value);if(theme)colors=[...theme.colors];updateSwatches();changed();});
$('#history-enabled').addEventListener('change',()=>{if(selected())historyPreferences[selected().id]=$('#history-enabled').checked;changed();});$('#background-transparency').addEventListener('input',changed);
$('#instrument').addEventListener('change',selectField);$('#search').addEventListener('input',()=>populate());
$('#obs-url').addEventListener('click',()=>$('#obs-url').select());$('#copy-link').addEventListener('click',async()=>{try{await persist();await navigator.clipboard.writeText($('#obs-url').value);$('#copy-link').textContent=t('Kopiert ✓');setTimeout(()=>$('#copy-link').textContent=t('Link kopieren'),1400);}catch{$('#obs-url').select();$('#message').textContent=t('Den markierten Link mit Strg+C kopieren.');}});
$('#connection').addEventListener('submit',async e=>{e.preventDefault();if(await action('connect',{passphrase:$('#passphrase').value,remember:$('#remember').checked}))$('#passphrase').value='';});for(const name of ['demo','disconnect'])$('#'+name).addEventListener('click',()=>action(name));
$('#donation').addEventListener('submit',e=>{e.preventDefault();if(window.chrome?.webview)window.chrome.webview.postMessage('donate');else window.open('https://www.paypal.com/donate/?hosted_button_id=UEJWNQLDVGCX2','_blank','noopener,noreferrer');});
$('#open-dashboard').addEventListener('click',()=>$('#dashboard-choice').showModal());
$('#dashboard-browser').addEventListener('click',()=>{if(window.chrome?.webview)window.chrome.webview.postMessage('dashboard-browser');else window.open('/dashboard','_blank','noopener');$('#dashboard-choice').close();});
$('#multi-dashboard').addEventListener('change',()=>client.mutate({op:'multi-dashboard',enabled:$('#multi-dashboard').checked}).catch(error));
$('#dashboard-app').addEventListener('click',async()=>{try{await client.desktop();$('#dashboard-choice').close();}catch(e){$('#dashboard-choice-error').textContent=t('error.'+e.message);}});
for(const b of document.querySelectorAll('[data-language]'))b.addEventListener('click',()=>client.mutate({op:'language',language:b.dataset.language}).catch(error));
document.addEventListener('languagechange',()=>{if(!catalog)return;const id=$('#instrument').value;themeOptions();categories();populate(id,false);updateSwatches();$('#status').textContent=t(latest.status||'Nicht verbunden');});
try{
 await initI18n();catalog=await fetch('/catalog').then(r=>r.json());await client.refresh();setLanguage(client.value.language);$('#multi-dashboard').checked=!!client.value.multiDashboard;translateDOM();themeOptions();$('#theme').value=themes.some(v=>v.id===saved.theme)||saved.theme==='manual'?saved.theme:'rsi';
 if(Array.isArray(saved.colors)&&saved.colors.length===4&&saved.colors.every(v=>/^#[0-9a-f]{6}$/i.test(v)))colors=[...saved.colors];$('#background-transparency').value=transparency(saved.transparency);
 client.onChange(settings=>{$('#multi-dashboard').checked=!!settings.multiDashboard;setLanguage(settings.language);window.chrome?.webview?.postMessage('language:'+settings.language);const p=currentProfile();if(p&&!dirty&&JSON.stringify(p)!==appliedProfile)applyControls(p);render();});categories();populate(saved.field||'adaptive.health');updateSwatches();
 const stream=new EventSource('/events');stream.onmessage=e=>{latest=JSON.parse(e.data);client.observe(latest);$('#status').textContent=t(latest.status);$('#status').classList.toggle('demo',latest.demo);render();};stream.onerror=()=>{$('#status').textContent=t('Begleitprogramm nicht erreichbar');latest={};render();};
}catch(e){error(e);}
let appearanceTimer,appearancePending=false,appearanceEdit=0;
function syncAppearance(settings){if(appearancePending)return;const a=settings.dashboardAppearance||{};const enabled=a.transparencyEnabled??(a.backgroundTransparency>0);$('#dashboard-transparency-enabled').checked=!!enabled;$('#dashboard-transparency-row').hidden=!enabled;$('#dashboard-transparency').value=a.backgroundTransparency||0;$('#dashboard-transparency-value').textContent=(a.backgroundTransparency||0)+' %';}
for(const id of ['dashboard-transparency','dashboard-transparency-enabled'])$('#'+id).addEventListener('input',()=>{appearancePending=true;const edit=++appearanceEdit;$('#dashboard-transparency-row').hidden=!$('#dashboard-transparency-enabled').checked;$('#dashboard-transparency-value').textContent=$('#dashboard-transparency').value+' %';clearTimeout(appearanceTimer);appearanceTimer=setTimeout(async()=>{try{await client.mutate({op:'dashboard-appearance',appearance:{transparencyEnabled:$('#dashboard-transparency-enabled').checked,backgroundTransparency:Number($('#dashboard-transparency').value),topmost:false,clickThrough:false}});}catch(e){error(e);}finally{if(edit===appearanceEdit){appearancePending=false;syncAppearance(client.value);}}},150);});
$('#dashboard-recover').onclick=()=>client.mutate({op:'window-recover'}).catch(error);
client.onChange(syncAppearance);if(client.value)syncAppearance(client.value);

for(const id of ['obs-frame','obs-manufacturer'])$('#'+id).addEventListener('change',changed);
