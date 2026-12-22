import { applyPalette } from './themes.js';
import { canChart,chartNumber,HistorySeries } from './history.js';
import { t,fieldLabel,readingText,locale } from './i18n.js';
const template='<span class="demo-label" hidden></span><div class="hud-top"><span class="instrument-label"></span></div><div class="reading"><span class="instrument-value"></span><span class="instrument-unit"></span></div><div class="meter"><div class="fill"></div></div><svg class="history" viewBox="0 0 400 36" role="img" hidden><path class="history-grid" d="M38 4H396M38 17H396M38 30H396"/><text class="history-max" x="32" y="9" text-anchor="end"></text><text class="history-min" x="32" y="32" text-anchor="end"></text><path class="history-path"/><circle class="history-tip" r="2"/></svg>';
export class Instrument {
 constructor(container,{preview=false,dashboard=false}={}){
  this.preview=preview;this.dashboard=dashboard;this.series=new HistorySeries();this.lastPulse=0;
  this.box=document.createElement('article');this.box.className='instrument';this.box.hidden=true;this.box.innerHTML=template;container.append(this.box);
  this.nodes={};for(const name of ['demo-label','instrument-label','instrument-value','instrument-unit','meter','fill','history','history-max','history-min','history-path','history-tip'])this.nodes[name]=this.box.querySelector('.'+name);
  if(dashboard){this.offline=document.createElement('div');this.offline.className='tile-offline';container.append(this.offline);}
 }
 configure(field,profile){
  if(!field||!profile){this.field=null;this.hide();return;}
  if(this.field?.id!==field.id||this.profile?.history!==profile.history){this.series.reset();this.lastPulse=0;}
  this.field=field;this.profile=profile;applyPalette(this.box,profile.colors);this.box.style.setProperty('--panel-opacity',(100-profile.transparency)+'%');
  this.nodes.history.setAttribute('aria-label',t('Messwertverlauf der letzten 60 Sekunden'));
 }
 hide(){this.box.hidden=true;this.lastPulse=0;this.series.reset();this.nodes.history.toggleAttribute('hidden',true);if(this.offline){this.offline.replaceChildren();const title=document.createElement('strong');title.textContent=this.profile?.title||(this.field?fieldLabel(this.field):'');const text=document.createElement('span');text.textContent=t('Keine aktuellen Daten');this.offline.append(title,text);this.offline.hidden=false;}}
 sample(){
  const f=this.field;
  if(f.ratio||f.kind==='adaptive'||f.kind==='gauge')return f.unit==='°C'?{text:'36,7',unit:'°C',ratio:null,number:36.7}:f.unit==='G'?{text:'1,2',unit:'G',ratio:null,number:1.2}:{text:'82',unit:'%',ratio:.82,number:.82};
  if(f.kind==='bool'||f.kind==='availability')return {text:'Aktiv',unit:'',ratio:null};
  if(f.kind==='enum')return {text:'Bereit',unit:'',ratio:null};
  if(f.kind==='string')return {text:t('Beispielwert'),unit:'',ratio:null};
  const displayed=f.id==='actor.vitals.heartRate'?72:128,number=(displayed-(f.transform?.add||0))/(f.transform?.multiply||1);
  return {text:f.repeated?'1: 82 · 2: 76':String(displayed),unit:f.unit||'',ratio:null,number:f.repeated?null:number};
 }
 drawHistory(data,reading,example){
  const f=this.field,n=this.nodes,number=chartNumber(f,reading);
  if(!canChart(f)||!this.profile.history||number==null){n.history.toggleAttribute('hidden',true);return;}
  const context=example?'preview':String(data.demo)+':'+data.historyEpoch+':'+(reading.label||f.id);
  if(example){if(this.series.context!=='preview'){this.series.reset();const end=Date.now();for(let i=0;i<=120;i++){const wave=Math.sin(i/7)*.7+Math.sin(i/2.5)*.3;this.series.push(number+(i===120?0:wave*Math.max(Math.abs(number)*.08,1)),end-60000+i*500,context);}}}
  else this.series.push(number,data.sampleAt,context);
  const plot=this.series.geometry(f.ratio);n.history.toggleAttribute('hidden',!plot);if(!plot)return;
  n['history-path'].setAttribute('d',plot.path);n['history-tip'].setAttribute('cx',plot.tip.x);n['history-tip'].setAttribute('cy',plot.tip.y);
  for(const key of ['min','max'])n['history-'+key].textContent=plot[key].toLocaleString(locale(),{maximumFractionDigits:1,notation:Math.abs(plot[key])>=10000?'compact':'standard'});
 }
 render(data){
  if(!this.field)return;const f=this.field,n=this.nodes;
  let reading=data.values?.[f.id],example=false;
  if(!reading&&this.preview){reading=this.sample();example=true;}
  if(!reading){this.hide();return;}
  this.box.hidden=false;if(this.offline)this.offline.hidden=true;
  n['instrument-label'].textContent=this.profile.title||(reading.label?t(reading.label):fieldLabel(f));n['instrument-label'].title=n['instrument-label'].textContent;
  const text=readingText(f,reading);n['instrument-value'].textContent=text;n['instrument-value'].title=text;
  n['instrument-value'].classList.toggle('long',text.length>14);n['instrument-value'].classList.toggle('medium',text.length>7&&text.length<=14);
  n['instrument-unit'].textContent=reading.unit||'';n.meter.hidden=reading.ratio==null;n.fill.style.width=((reading.ratio||0)*100)+'%';
  n['demo-label'].hidden=!(example||data.demo);n['demo-label'].textContent=t(example?'VORSCHAU':'DEMO');
  this.drawHistory(data,reading,example);
  const pulse=reading.pulse||0;if(!example&&pulse&&pulse!==this.lastPulse&&Date.now()-pulse<650){this.box.classList.remove('hit');void this.box.offsetWidth;this.box.classList.add('hit');}this.lastPulse=pulse;
 }
 dispose(){this.box.remove();this.offline?.remove();this.series.reset();}
}
