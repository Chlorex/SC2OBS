import {catalogueEntries,filterEntries,actionLabel} from './tile-catalog.js';
import {themes,colorRoles} from './themes.js';
import {canChart,defaultHistory} from './history.js';
import {t,fieldLabel,translateDOM} from './i18n.js';
const $=s=>document.querySelector(s),modes=['all','sensors','actors'];
export class TileEditor {
 constructor({getCatalog,getActions,onSave,onError}){
  Object.assign(this,{getCatalog,getActions,onSave,onError});this.entries=[];this.mode='all';this.tile=null;
  $('#tile-search').oninput=()=>this.populate();
  $('#tile-category').onchange=()=>this.populate();
  $('#tile-kind').oninput=()=>{this.mode=modes[Number($('#tile-kind').value)];this.categories();this.populate();};
  for(const b of document.querySelectorAll('[data-tile-kind]'))b.onclick=()=>{$('#tile-kind').value=modes.indexOf(b.dataset.tileKind);$('#tile-kind').oninput();};
  $('#tile-field').onchange=()=>{this.actions();this.history(true);};
  $('#tile-design-mode').oninput=()=>this.design();
  for(const b of document.querySelectorAll('[data-tile-design]'))b.onclick=()=>{$('#tile-design-mode').value=b.dataset.tileDesign;this.design();};
  $('#tile-theme').onchange=()=>{const p=themes.find(v=>v.id===$('#tile-theme').value);if(p)this.colors=[...p.colors];this.colorInputs();};
  $('#tile-transparency').oninput=()=>$('#tile-transparency-value').textContent=$('#tile-transparency').value+' %';
  $('#tile-cancel').onclick=()=>$('#tile-dialog').close();
  $('#tile-form').onsubmit=e=>this.submit(e);
  document.addEventListener('languagechange',()=>{if($('#tile-dialog').open){this.categories();this.populate();this.design();}});
 }
 get selected(){return this.visible?.find(e=>e.key===$('#tile-field').value);}
 open(tile,profile){
  this.tile=tile;this.profile=profile;this.colors=[...profile.colors];this.mode=profile.actionOnly?'actors':'all';
  $('#tile-search').value='';$('#tile-kind').value=modes.indexOf(this.mode);$('#tile-category').value='all';
  this.categories();this.populate(profile.actionOnly?'actor:'+profile.action:'sensor:'+profile.field,profile.action);
  $('#tile-title').value=profile.title||'';$('#tile-error').textContent='';
  $('#tile-dialog-title').textContent=t(tile?'Kachel einstellen':'Kachel hinzufügen');$('#tile-save').textContent=t(tile?'Speichern':'Hinzufügen');
  $('#tile-theme').replaceChildren();for(const theme of themes)$('#tile-theme').add(new Option(theme.name.split(' · ').map(v=>t(v)).join(' · '),theme.id));$('#tile-theme').add(new Option(t('Manuelle Farbanpassung'),'manual'));$('#tile-theme').value=profile.theme;
  $('#tile-design-mode').value=profile.manufacturerDesign?0:1;this.design();
  $('#tile-dashboard-frame').checked=profile.dashboardFrame!==false;$('#tile-obs-frame').checked=profile.obsFrame!==false;
  $('#tile-transparency').value=profile.transparency;$('#tile-transparency').oninput();$('#tile-history').checked=profile.history;
  $('#tile-hide-empty').checked=!!profile.hideWithoutData;$('#tile-locked').checked=tile?.locked||false;
  translateDOM($('#tile-dialog'));$('#tile-dialog').showModal();$('#tile-search').focus();
 }
 allEntries(){
  const actions=[...this.getActions()];if(this.profile?.actionOnly&&this.profile.action&&!actions.some(a=>a.actionName===this.profile.action))actions.push({actionName:this.profile.action,category:t('Keine aktuellen Daten'),unavailable:true});
  return catalogueEntries(this.getCatalog(),actions,fieldLabel,t);
 }
 categories(){
  this.entries=this.allEntries();const category=$('#tile-category'),old=category.value,entries=filterEntries(this.entries,{mode:this.mode});category.replaceChildren(new Option(t('Alle'),'all'));
  for(const c of this.getCatalog().categories)if(entries.some(e=>e.categories.includes(c.id)))category.add(new Option(t(c.label),c.id));
  for(const c of [...new Set(entries.filter(e=>e.kind==='actors').flatMap(e=>e.categories.filter(v=>v.startsWith('action:'))))].sort())category.add(new Option(t('Aktoren')+' · '+c.slice(7),c));
  if([...category.options].some(o=>o.value===old))category.value=old;
  for(const b of document.querySelectorAll('[data-tile-kind]'))b.setAttribute('aria-pressed',String(b.dataset.tileKind===this.mode));
  $('#tile-kind').setAttribute('aria-valuetext',t(({all:'Alles',sensors:'Sensoren',actors:'Aktoren'})[this.mode]));
 }
 populate(preferred,action){
  const select=$('#tile-field'),old=preferred||select.value;
  this.visible=filterEntries(this.entries,{mode:this.mode,category:$('#tile-category').value,query:$('#tile-search').value});select.replaceChildren();
  for(const [kind,name]of [['sensors','Sensoren'],['actors','Aktoren']]){const entries=this.visible.filter(e=>e.kind===kind);if(!entries.length)continue;const group=document.createElement('optgroup');group.label=t(name);for(const e of entries)group.append(new Option(e.label+(e.field?.repeated?' · '+t('Liste'):''),e.key));select.append(group);}
  if(this.visible.some(e=>e.key===old))select.value=old;
  if(!this.visible.length)select.add(new Option(t('Keine passenden Elemente'),''));
  select.disabled=!this.visible.length;$('#tile-save').disabled=!this.visible.length;this.actions(action);this.history();
 }
 actions(preferred){
  const entry=this.selected,select=$('#tile-action-select'),old=preferred??select.value;select.replaceChildren(new Option(t('Keine Aktion'),''));
  const show=entry?.kind==='sensors'&&this.mode!=='sensors';$('#tile-action-row').hidden=!show;
  if(!show)return;
  const matching=entry.field.action;for(const a of this.getActions().filter(a=>a.actionName===matching))select.add(new Option(actionLabel(a,t),a.actionName));
  if(this.profile?.action===matching&&matching&&![...select.options].some(o=>o.value===matching))select.add(new Option(matching+' · '+t('Keine aktuellen Daten'),matching));
  if([...select.options].some(o=>o.value===old))select.value=old;
 }
 history(useDefault=false){const field=this.selected?.field;$('#tile-history-option').hidden=!field||!canChart(field);if(useDefault)$('#tile-history').checked=defaultHistory(field);}
 design(){
  const automatic=$('#tile-design-mode').value==='0';$('#tile-manual-design').hidden=automatic;
  $('#tile-design-mode').setAttribute('aria-valuetext',t(automatic?'Hersteller-Design automatisch verwenden':'Manuelle Auswahl'));
  for(const b of document.querySelectorAll('[data-tile-design]'))b.setAttribute('aria-pressed',String((b.dataset.tileDesign==='0')===automatic));this.colorInputs();
 }
 colorInputs(){
  const container=$('#tile-colors');container.hidden=$('#tile-theme').value!=='manual';container.replaceChildren();if(container.hidden)return;
  colorRoles.forEach(([,label],i)=>{const div=document.createElement('div'),lab=document.createElement('label'),row=document.createElement('div'),color=document.createElement('input'),hex=document.createElement('input');lab.textContent=t(label);color.type='color';color.value=this.colors[i];color.setAttribute('aria-label',t(label));hex.type='text';hex.maxLength=7;hex.value=this.colors[i];hex.setAttribute('aria-label',t(label)+' · '+t('Hex-Wert'));color.oninput=()=>{this.colors[i]=color.value.toUpperCase();hex.value=this.colors[i];};hex.oninput=()=>{if(/^#[0-9a-f]{6}$/i.test(hex.value)){this.colors[i]=hex.value.toUpperCase();color.value=hex.value;}};row.append(color,hex);div.append(lab,row);container.append(div);});
 }
 async submit(event){
  event.preventDefault();const e=this.selected;if(!e)return;$('#tile-save').disabled=true;
  const actionOnly=e.kind==='actors',field=actionOnly?(this.profile.field||this.getCatalog().fields[0].id):e.field.id;
  const profile={field,actionOnly,action:actionOnly?e.action.actionName:$('#tile-action-select').value,title:$('#tile-title').value,
   theme:$('#tile-theme').value,colors:[...this.colors],manufacturerDesign:$('#tile-design-mode').value==='0',dashboardFrame:$('#tile-dashboard-frame').checked,obsFrame:$('#tile-obs-frame').checked,
   transparency:Number($('#tile-transparency').value),history:!actionOnly&&$('#tile-history').checked,hideWithoutData:$('#tile-hide-empty').checked};
  try{await this.onSave(profile,$('#tile-locked').checked,this.tile);$('#tile-dialog').close();}catch(e){$('#tile-error').textContent=t('error.'+e.message);}finally{$('#tile-save').disabled=!this.selected;}
 }
}
