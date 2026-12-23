import {activationModes} from './overlay-policy.js';
import {t} from './i18n.js';
const $=s=>document.querySelector(s);
export class DashboardTabs{
 constructor(client,onSelect){
  const activation=$('#tab-activation');for(const mode of ['',...activationModes])activation.add(new Option(t('activation.'+(mode||'none')),mode));activation.onchange=async()=>{try{await client.mutate({op:'tab-activation',dashboard:this.target,activation:activation.value});}catch(e){this.fail(e);}};
  document.addEventListener('languagechange',()=>{for(const option of activation.options)option.textContent=t('activation.'+(option.value||'none'));});
  this.client=client;this.onSelect=onSelect;this.signature='';this.target=null;this.editing=null;
  try{this.id=new URL(location.href).searchParams.get('tab')||localStorage.getItem('scddb-dashboard-tab');}catch{this.id=null;}
  $('#new-dashboard').onclick=()=>this.edit(null);
  $('#dashboard-select').onchange=e=>this.select(e.target.value);
  $('#dashboard-select').oncontextmenu=e=>{e.preventDefault();this.menu(this.id,e.clientX,e.clientY);};
  $('#dashboard-tab-options').onclick=e=>{e.stopPropagation();const r=$('#dashboard-tab-options').getBoundingClientRect();this.menu(this.id,r.right-200,r.bottom);};
  document.addEventListener('click',e=>{if(!e.target.closest('#dashboard-tab-menu'))$('#dashboard-tab-menu').hidden=true;});
  document.addEventListener('keydown',e=>{if(e.key==='Escape')$('#dashboard-tab-menu').hidden=true;});
  $('#tab-cancel').onclick=()=>$('#dashboard-tab-dialog').close();$('#tab-delete-cancel').onclick=()=>$('#dashboard-tab-delete').close();
  $('#tab-form').onsubmit=async e=>{e.preventDefault();$('#tab-save').disabled=true;try{const before=new Set(this.client.value.dashboards.map(d=>d.id));const result=await this.client.mutate({op:this.editing?'tab-rename':'tab-add',...(this.editing?{dashboard:this.editing}:{}),name:$('#tab-name').value});if(!this.editing)this.select(result.dashboards.find(d=>!before.has(d.id)).id);$('#dashboard-tab-dialog').close();}catch(e){$('#tab-error').textContent=t('error.'+e.message);}finally{$('#tab-save').disabled=false;}};
  for(const action of ['rename','delete','duplicate','back','forward','link'])$('#tab-'+action).onclick=()=>this.action(action).catch(e=>this.fail(e));
  $('#tab-delete-confirm').onclick=async()=>{try{await this.client.mutate({op:'tab-delete',dashboard:this.deleting});$('#dashboard-tab-delete').close();}catch(e){$('#tab-delete-error').textContent=t('error.'+e.message);}};
  this.observer=new ResizeObserver(()=>this.fit());this.observer.observe($('#dashboard-tab-slot'));
 }
 fail(e){$('#dashboard-message').textContent=t('error.'+e.message);$('#dashboard-message').hidden=false;}
 current(){return this.client.value?.dashboards.find(d=>d.id===this.id)||this.client.value?.dashboards[0];}
 remember(){try{localStorage.setItem('scddb-dashboard-tab',this.id);}catch{}const url=new URL(location.href);url.searchParams.delete('access');url.searchParams.set('tab',this.id);history.replaceState(null,'',url.pathname+url.search);}
 select(id){if(!this.client.value.dashboards.some(d=>d.id===id))return;this.id=id;this.remember();$('#dashboard-tab-menu').hidden=true;this.onSelect();}
 mutate(input){return this.client.mutate({...input,dashboard:this.current().id});}
 render(){
  for(const option of $('#tab-activation').options)option.textContent=t('activation.'+(option.value||'none'));
  const views=this.client.value.dashboards,current=this.current();const changed=this.id!==current.id;this.id=current.id;const url=new URL(location.href);if(changed||url.searchParams.get('tab')!==this.id||url.searchParams.has('access'))this.remember();
  const signature=JSON.stringify(views.map(d=>({id:d.id,name:d.name})))+':'+this.id+':'+document.documentElement.lang;
  if(signature!==this.signature){this.signature=signature;const nav=$('#dashboard-tabs'),select=$('#dashboard-select');nav.replaceChildren();select.replaceChildren();
   for(const d of views){const button=document.createElement('button');button.type='button';button.role='tab';button.textContent=d.name;button.title=d.name;button.translate=false;button.dataset.dashboard=d.id;button.setAttribute('aria-selected',String(d.id===this.id));button.tabIndex=d.id===this.id?0:-1;button.onclick=()=>this.select(d.id);button.oncontextmenu=e=>{e.preventDefault();this.menu(d.id,e.clientX,e.clientY);};
    button.onkeydown=e=>{const index=views.findIndex(v=>v.id===d.id);if(['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){e.preventDefault();const next=e.key==='Home'?0:e.key==='End'?views.length-1:(index+(e.key==='ArrowRight'?1:-1)+views.length)%views.length;this.select(views[next].id);$('#dashboard-tabs [aria-selected="true"]')?.focus();}else if(e.key==='ContextMenu'||(e.shiftKey&&e.key==='F10')){e.preventDefault();const r=button.getBoundingClientRect();this.menu(d.id,r.left,r.bottom);}};
    nav.append(button);const option=new Option(d.name,d.id);option.translate=false;select.add(option);
   }select.value=this.id;$('#new-dashboard').disabled=views.length>=32;
  }this.fit();return changed;
 }
 fit(){const slot=$('#dashboard-tab-slot'),nav=$('#dashboard-tabs');if(!slot||!nav.children.length)return;const needed=[...nav.children].reduce((n,b)=>n+b.getBoundingClientRect().width,0)+6*(nav.children.length-1);const overflow=needed>slot.clientWidth;nav.classList.toggle('tab-overflow',overflow);$('#dashboard-select').hidden=!overflow;}
 menu(id,x,y){const views=this.client.value.dashboards,index=views.findIndex(d=>d.id===id);if(index<0)return;this.target=id;$('#tab-activation').value=views[index].activation||'';$('#tile-menu').hidden=true;$('#tab-delete').disabled=views.length===1;$('#tab-duplicate').disabled=views.length>=32;$('#tab-back').disabled=index===0;$('#tab-forward').disabled=index===views.length-1;const menu=$('#dashboard-tab-menu');menu.hidden=false;menu.style.left=Math.max(0,Math.min(x,innerWidth-225))+'px';menu.style.top=Math.max(0,Math.min(y,innerHeight-300))+'px';}
 edit(view){this.editing=view?.id||null;$('#tab-dialog-title').textContent=t(view?'Tab umbenennen':'Neuer Tab');$('#tab-name').value=view?.name||'Dashboard '+(this.client.value.dashboards.length+1);$('#tab-error').textContent='';$('#dashboard-tab-dialog').showModal();$('#tab-name').focus();$('#tab-name').select();}
 async action(action){
  const view=this.client.value.dashboards.find(d=>d.id===this.target);if(!view)return;
  if(action==='rename')return this.edit(view);
  if(action==='delete'){this.deleting=view.id;$('#tab-delete-text').textContent=t('Tab „{name}“ und alle enthaltenen Kacheln löschen?',{name:view.name});$('#tab-delete-error').textContent='';$('#dashboard-tab-delete').showModal();return;}
  if(action==='link'){const url=new URL(location.href);url.searchParams.set('tab',view.id);try{await navigator.clipboard.writeText(url.href);}catch{this.fail({message:'clipboard'});}return;}
  if(action==='duplicate'){const before=new Set(this.client.value.dashboards.map(d=>d.id));const result=await this.client.mutate({op:'tab-duplicate',dashboard:view.id,name:view.name.slice(0,45)+' · '+t('Kopie')});this.select(result.dashboards.find(d=>!before.has(d.id)).id);return;}
  await this.client.mutate({op:'tab-move',dashboard:view.id,direction:action==='back'?-1:1});
 }
}
