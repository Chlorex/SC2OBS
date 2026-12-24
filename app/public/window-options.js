import {shortcutFromEvent} from './overlay-policy.js';
import {t} from './i18n.js';
const $=s=>document.querySelector(s);
export class WindowOptions{
 constructor(client){
  this.client=client;this.native=!!window.chrome?.webview;this.key=new URL(location.href).searchParams.get('window');this.value=null;this.initializing=false;
  try{this.local=JSON.parse(sessionStorage.getItem('scddb-window-options')||'null');}catch{}
  $('#window-options').onclick=()=>{this.controls();$('#window-error').textContent='';$('#window-dialog').showModal();};
  $('#window-hotkey').onkeydown=e=>{if(e.key==='Tab')return;e.preventDefault();const value=shortcutFromEvent(e);if(value)$('#window-hotkey').value=value;};
  $('#window-cancel').onclick=()=>$('#window-dialog').close();
  $('#window-transparency-enabled').onchange=()=>$('#window-transparency-row').hidden=!$('#window-transparency-enabled').checked;
  $('#window-transparency').oninput=()=>$('#window-transparency-value').textContent=$('#window-transparency').value+' %';
  $('#window-form').onsubmit=async e=>{e.preventDefault();const a={autoTabs:$('#window-auto-tabs').checked,hotkey:$('#window-hotkey').value,transparencyEnabled:$('#window-transparency-enabled').checked,backgroundTransparency:Number($('#window-transparency').value),topmost:this.native&&$('#window-topmost').checked,clickThrough:this.native&&$('#window-click-through').checked};$('#window-save').disabled=true;try{await this.save(a);$('#window-dialog').close();}catch(e){$('#window-error').textContent=t('error.'+e.message);}finally{$('#window-save').disabled=false;}};
  client.onChange(settings=>this.accept(settings));
  window.chrome?.webview?.addEventListener('message',e=>{if(e.data==='hotkey-unavailable'){$('#dashboard-message').textContent=t('Tastenkombination bereits belegt oder nicht verfügbar');$('#dashboard-message').hidden=false;}if(e.data==='window-recover')this.recover();});
 }
 async save(a){if(this.native){await this.client.mutate({op:'window-appearance',window:this.key,appearance:a});}else{this.local=a;sessionStorage.setItem('scddb-window-options',JSON.stringify(a));this.accept(this.client.value);}}
 accept(settings){
  const defaults=settings.dashboardAppearance||{};const fallback={transparencyEnabled:defaults.transparencyEnabled??(defaults.backgroundTransparency>0),backgroundTransparency:defaults.backgroundTransparency||0,topmost:false,clickThrough:false,autoTabs:false,hotkey:'Ctrl+Shift+#'};
  const saved=this.native?settings.dashboardWindowPreferences?.[this.key]:this.local;
  this.value={...fallback,...saved};
  document.body.classList.toggle('native-dashboard',this.native);document.body.classList.toggle('is-click-through',this.native&&this.value.clickThrough);
  document.body.style.setProperty('--dashboard-background-opacity',(100-(this.value.transparencyEnabled?this.value.backgroundTransparency:0))+'%');
  if(!saved&&!this.initializing){this.initializing=true;this.save(this.value).catch(()=>{});}
 }
 observe(frame){const control=frame.overlayControl;if(!control)return;if(this.controlEpoch===control.epoch&&this.recovery!==undefined&&control.recovery>this.recovery)this.recover();this.controlEpoch=control.epoch;this.recovery=control.recovery;}
 recover(){this.recoveryOverride=true;if(this.value){this.value={...this.value,clickThrough:false};document.body.classList.remove('is-click-through');this.save(this.value).catch(()=>{});}this.suppressed=undefined;window.chrome?.webview?.postMessage('window-reactivate');document.dispatchEvent(new CustomEvent('overlay-recovered'));}
 shouldSuppress(hidden){return this.isOverlay()&&hidden&&!this.recoveryOverride;}
 isOverlay(){return !!(this.value&&(this.value.topmost||this.value.clickThrough||this.value.transparencyEnabled));}
 suppress(hidden){if(!hidden)this.recoveryOverride=false;const value=this.shouldSuppress(hidden);if(this.suppressed===value)return;this.suppressed=value;window.chrome?.webview?.postMessage(value?'overlay-suppress-on':'overlay-suppress-off');}
 controls(){const a=this.value;$('#window-auto-tabs').checked=a.autoTabs;$('#window-hotkey').value=a.hotkey;$('#window-hotkey').disabled=!this.native;$('#window-transparency-enabled').checked=a.transparencyEnabled;$('#window-transparency').value=a.backgroundTransparency;$('#window-transparency-value').textContent=a.backgroundTransparency+' %';$('#window-transparency-row').hidden=!a.transparencyEnabled;$('#window-topmost').checked=a.topmost;$('#window-click-through').checked=a.clickThrough;$('#window-topmost').disabled=!this.native;$('#window-click-through').disabled=!this.native;}
}
