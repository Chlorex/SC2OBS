import {t} from './i18n.js';
import { themes } from './themes.js';
function programTheme(settings){
 if(!document.body.matches('.setup,.dashboard'))return;
 const theme=themes.find(v=>v.id===settings.globalTheme)||themes[0];
 for(const [i,key] of ['accent','text','panel','damage'].entries())document.documentElement.style.setProperty('--ui-'+key,theme.colors[i]);
 let select=document.querySelector('#program-theme');
 if(!select){select=document.createElement('select');select.id='program-theme';select.setAttribute('aria-label','Design');for(const item of themes)select.add(new Option(item.name,item.id));document.querySelector('.version-language,.dash-actions')?.append(select);select.onchange=()=>document.dispatchEvent(new CustomEvent('programtheme',{detail:select.value}));}
 for(const option of select.options){const item=themes.find(v=>v.id===option.value);option.textContent=item.name.split(' · ').map(part=>t(part)).join(' · ');}select.value=theme.id;
 if(document.body.classList.contains('dashboard')){const a=settings.dashboardAppearance||{};document.body.style.setProperty('--dashboard-background-opacity',(100-(a.backgroundTransparency||0))+'%');document.body.classList.toggle('native-dashboard',!!window.chrome?.webview);document.body.classList.toggle('is-click-through',!!window.chrome?.webview&&a.clickThrough===true);}

}
export class SettingsClient {
 constructor(){this.value=null;this.listeners=new Set();this.pending=null;this.token=null;this.queue=Promise.resolve();document.addEventListener('programtheme',e=>this.mutate({op:'global-theme',theme:e.detail}).catch(()=>{}));document.addEventListener('languagechange',()=>{if(this.value)programTheme(this.value);});this.onChange(programTheme);}
 onChange(fn){this.listeners.add(fn);return()=>this.listeners.delete(fn);}
 accept(value){if(!this.value||value.revision>=this.value.revision){this.value=value;for(const fn of this.listeners)fn(value);}return this.value;}
 async refresh(){if(this.pending)return this.pending;this.pending=(async()=>{const r=await fetch('/settings');if(!r.ok)throw Error('settings');return this.accept(await r.json());})();try{return await this.pending;}finally{this.pending=null;}}
 async authorize(){if(this.token)return this.token;const r=await fetch('/api/ui-session',{method:'POST',headers:{'X-SCDDB-UI':'1'}});if(!r.ok)throw Error('origin');this.token=(await r.json()).token;return this.token;}
 mutate(input){const job=async()=>{const token=await this.authorize();const r=await fetch('/api/settings',{method:'POST',headers:{'Content-Type':'application/json','X-Settings-Token':token},body:JSON.stringify(input)});const result=await r.json();if(!r.ok){if(r.status===403)this.token=null;throw Error(result.error||'settings');}return this.accept(result);};const result=this.queue.then(job,job);this.queue=result.catch(()=>{});return result;}
 observe(frame){if(frame.settingsRevision!==this.value?.revision)this.refresh().catch(()=>{});}
 async desktop(){const token=await this.authorize();const r=await fetch('/api/desktop/dashboard',{method:'POST',headers:{'Content-Type':'application/json','X-Settings-Token':token},body:'{}'});if(!r.ok)throw Error((await r.json()).error||'desktop');}
}
