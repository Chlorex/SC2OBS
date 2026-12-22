import { t,translateDOM } from './i18n.js';
const $=s=>document.querySelector(s);
async function request(path,input={}){
 const token=sessionStorage.getItem('scddb-admin')||'';
 const r=await fetch('/api/network'+path,{method:'POST',headers:{'Content-Type':'application/json','X-Admin-Token':token},body:JSON.stringify(input)});
 const result=await r.json();if(!r.ok)throw Error(result.error);return result;
}
function render(value){
 $('#network-enable').hidden=value.enabled;$('#network-disable').hidden=!value.enabled;
 $('#network-status').textContent=t(value.enabled?'Netzwerkzugriff aktiv':'Standardmäßig nur auf diesem PC erreichbar.');
 $('#network-links').replaceChildren();
 for(const address of value.addresses){
  const box=document.createElement('div'),label=document.createElement('p'),link=document.createElement('a'),qr=document.createElement('div'),copy=document.createElement('button');
  label.textContent=address.ip;link.href=address.url;link.textContent=address.url;link.target='_blank';link.rel='noopener noreferrer';
  qr.innerHTML=address.qr;qr.className='network-qr';qr.setAttribute('role','img');qr.setAttribute('aria-label',t('QR-Code zum Dashboard'));
  copy.textContent=t('Link kopieren');copy.onclick=async()=>{try{await navigator.clipboard.writeText(address.url);copy.textContent=t('Kopiert');}catch{const range=document.createRange();range.selectNodeContents(link);getSelection().removeAllRanges();getSelection().addRange(range);}};
  box.className='network-address';box.append(label,link,qr,copy);$('#network-links').append(box);
 }
}
function failed(){ $('#network-status').textContent=t('Netzwerkzugriff fehlgeschlagen. Private Netzwerkverbindung, freien Port und Windows-Firewall prüfen.'); }
$('#network-enable').onclick=()=>$('#network-consent').showModal();
$('#network-cancel').onclick=()=>$('#network-consent').close();
$('#network-confirm').onclick=async()=>{ $('#network-consent').close();try{render(await request('',{enabled:true,consent:true}));}catch{failed();} };
$('#network-disable').onclick=async()=>{try{render(await request('',{enabled:false}));}catch{failed();}};
request('/status').then(render).catch(()=>{$('#network-enable').disabled=true;$('#network-status').textContent=t('Einrichtungsfenster über die Verknüpfung öffnen.');});
document.addEventListener('languagechange',()=>{translateDOM($('#network-section'));request('/status').then(render).catch(()=>{});});
