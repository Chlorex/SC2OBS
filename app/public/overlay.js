import { Instrument } from './instrument.js';
import { SettingsClient } from './settings-client.js';
import { initI18n,setLanguage } from './i18n.js';
import { palette } from './themes.js';
import { defaultHistory,transparency } from './history.js';
const params=new URLSearchParams(location.search),legacy={shields:'vehicle.state.shields.level',speed:'vehicle.state.flight.instruments.speed',health:'adaptive.health'};
const fieldId=params.get('field')||legacy[params.get('widget')],client=new SettingsClient();
const widget=new Instrument(document.body,{preview:params.get('preview')==='1'});let latest={},catalog,timeout;
function configure(settings){
 setLanguage(settings.language);
 const p=params.has('source')?settings.profiles[params.get('source')]:settings.profiles[settings.defaults[fieldId]]||{field:fieldId,theme:params.get('theme')||'rsi',colors:palette(params),transparency:transparency(params.get('transparency')),history:params.has('history')?params.get('history')==='1':defaultHistory(catalog.fields.find(f=>f.id===fieldId))};
 widget.configure(catalog.fields.find(f=>f.id===p?.field),p);widget.render(latest);
}
try{
 await initI18n();catalog=await fetch('/catalog').then(r=>r.json());client.onChange(configure);await client.refresh();
 const stream=new EventSource('/events');stream.onmessage=e=>{latest=JSON.parse(e.data);client.observe(latest);widget.render(latest);clearTimeout(timeout);timeout=setTimeout(()=>{latest={};widget.render(latest);},2100);};stream.onerror=()=>{latest={};widget.render(latest);};
}catch{widget.hide();}
