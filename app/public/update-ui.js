import {initI18n,t,translateDOM} from './i18n.js';
const $=s=>document.querySelector(s);let update=null,shown=false;
function render(){if(!update?.available)return;$('#update-link').hidden=false;$('#update-link').href=update.url;$('#update-link').textContent=t('Update verfügbar');translateDOM($('#update-dialog'));$('#update-download').href=update.downloadUrl||update.url;$('#update-download').textContent=t(update.downloadUrl?'Windows-ZIP herunterladen':'Zur neuen Version');$('#update-description').textContent=t('Version {version} ist verfügbar. Lade das neue Windows-ZIP auf GitHub herunter.',{version:update.version});}
function showWhenFree(){if(shown||!update?.available)return;if(document.querySelector('dialog[open]')){setTimeout(showWhenFree,500);return;}shown=true;$('#update-dialog').showModal();}
$('#update-later').onclick=()=>$('#update-dialog').close();$('#update-download').onclick=()=>$('#update-dialog').close();
document.addEventListener('languagechange',render);
try{await initI18n();async function poll(){const response=await fetch('/updates');if(!response.ok)return;update=await response.json();if(update.status==='checking'){setTimeout(()=>poll().catch(()=>{}),750);return;}render();showWhenFree();}await poll();}catch{}
