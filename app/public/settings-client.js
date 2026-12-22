export class SettingsClient {
 constructor(){this.value=null;this.listeners=new Set();this.pending=null;this.token=null;this.queue=Promise.resolve();}
 onChange(fn){this.listeners.add(fn);return()=>this.listeners.delete(fn);}
 accept(value){if(!this.value||value.revision>=this.value.revision){this.value=value;for(const fn of this.listeners)fn(value);}return this.value;}
 async refresh(){if(this.pending)return this.pending;this.pending=(async()=>{const r=await fetch('/settings');if(!r.ok)throw Error('settings');return this.accept(await r.json());})();try{return await this.pending;}finally{this.pending=null;}}
 async authorize(){if(this.token)return this.token;const r=await fetch('/api/ui-session',{method:'POST',headers:{'X-SCDDB-UI':'1'}});if(!r.ok)throw Error('origin');this.token=(await r.json()).token;return this.token;}
 mutate(input){const job=async()=>{const token=await this.authorize();const r=await fetch('/api/settings',{method:'POST',headers:{'Content-Type':'application/json','X-Settings-Token':token},body:JSON.stringify(input)});const result=await r.json();if(!r.ok){if(r.status===403)this.token=null;throw Error(result.error||'settings');}return this.accept(result);};const result=this.queue.then(job,job);this.queue=result.catch(()=>{});return result;}
 observe(frame){if(frame.settingsRevision!==this.value?.revision)this.refresh().catch(()=>{});}
 async desktop(){const token=await this.authorize();const r=await fetch('/api/desktop/dashboard',{method:'POST',headers:{'Content-Type':'application/json','X-Settings-Token':token},body:'{}'});if(!r.ok)throw Error((await r.json()).error||'desktop');}
}
