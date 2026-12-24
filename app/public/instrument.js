import {tileColors,frameVisible,fitTypography} from './tile-presentation.js';
import { applyPalette } from './themes.js';
import { canChart,chartNumber,HistorySeries } from './history.js';
import { t,fieldLabel,readingText,locale } from './i18n.js';
const template='<span class="demo-label" hidden></span><div class="hud-top"><span class="instrument-label"></span></div><div class="reading"><span class="instrument-value"></span><span class="instrument-unit"></span></div><div class="meter"><div class="fill"></div></div><svg class="history" viewBox="0 0 400 36" role="img" hidden><path class="history-grid" d="M38 4H396M38 17H396M38 30H396"/><text class="history-max" x="32" y="9" text-anchor="end"></text><text class="history-min" x="32" y="32" text-anchor="end"></text><path class="history-path"/><circle class="history-tip" r="2"/></svg>';
export class Instrument {
 constructor(container,{preview=false,dashboard=false}={}){
  this.container=container;this.fitSignature='';this.disposed=false;this.preview=preview;this.dashboard=dashboard;this.series=new HistorySeries();this.lastPulse=0;
  this.box=document.createElement('article');this.box.className='instrument';this.box.hidden=true;this.box.innerHTML=template;container.append(this.box);
  this.nodes={};for(const name of ['demo-label','instrument-label','instrument-value','instrument-unit','meter','fill','history','history-max','history-min','history-path','history-tip'])this.nodes[name]=this.box.querySelector('.'+name);
  this.observer=new ResizeObserver(()=>this.fit());this.observer.observe(container);
  if(dashboard){this.offline=document.createElement('div');this.offline.className='tile-offline';container.append(this.offline);}
 }
 configure(field,profile){
  if(!field||!profile){this.field=null;this.hide();return;}
  if(this.field?.id!==field.id||this.profile?.history!==profile.history){this.series.reset();this.lastPulse=0;}
  this.field=field;this.profile=profile;applyPalette(this.box,profile.colors);this.box.style.setProperty('--panel-opacity',(100-profile.transparency)+'%');
  this.applyAppearance({});
  this.nodes.history.setAttribute('aria-label',t('Messwertverlauf der letzten 60 Sekunden'));
 }
 applyAppearance(data){
  if(!this.profile)return;
  const colors=tileColors(this.profile,data),plain=!frameVisible(this.profile,this.dashboard);
  applyPalette(this.box,colors);applyPalette(this.container,colors);
  this.box.classList.toggle('frameless',plain);
  if(this.dashboard)this.container.classList.toggle('tile-plain',plain);
  this.offline?.classList.toggle('frameless',plain);
 }
 fit(){
  if(this.disposed||!this.profile)return;
  const target=this.box.hidden&&this.dashboard?this.container:this.box,width=target.clientWidth,height=target.clientHeight;
  if(!width||!height)return;
  if(this.profile.actionOnly){const button=this.container.querySelector('.tile-action');if(!button)return;const ctx=Instrument.measure||(Instrument.measure=document.createElement('canvas').getContext('2d'));ctx.font='500 44px '+getComputedStyle(button).fontFamily;button.style.fontSize=Math.max(.1,Math.min(Math.max(0,height*.5-10)*.8,Math.max(0,width*.9-22)/Math.max(1,ctx.measureText(button.textContent).width)*44))+'px';button.style.whiteSpace='nowrap';return;}
  const n=this.nodes,offline=this.box.hidden&&this.offline;
  const title=(offline?offline.querySelector('strong')?.textContent:n['instrument-label'].textContent)||this.profile.title||'',value=(offline?offline.querySelector('span')?.textContent:n['instrument-value'].textContent)||'',unit=offline?'':n['instrument-unit'].textContent;
  const chart=!n.history.hasAttribute('hidden')&&!this.box.classList.contains('frameless')&&!offline,meter=!n.meter.hidden&&!this.box.classList.contains('frameless')&&!offline;
  const key=JSON.stringify([width,height,title,value,unit,chart,meter]);if(key===this.fitSignature)return;this.fitSignature=key;
  const ctx=Instrument.measure||(Instrument.measure=document.createElement('canvas').getContext('2d'));
  const family=getComputedStyle(this.container).fontFamily;
  const measure=(text,size,weight=500)=>{ctx.font=weight+' '+size+'px '+family;return ctx.measureText(text).width;};
  const f=fitTypography({width,height,titleWidth:measure(title,14,600),valueWidth:measure(value,44),unitWidth:measure(unit,15),chart,meter});if(!f)return;
  n['instrument-label'].style.fontSize=f.title+'px';n['instrument-value'].style.fontSize=f.value+'px';n['instrument-unit'].style.fontSize=f.unit+'px';
  this.box.style.padding=f.padding+'px '+(12*f.scale)+'px';// layout remains centred for both targets
  const reading=this.box.querySelector('.reading');reading.style.gap=f.gap+'px';reading.style.margin=(6*f.scale)+'px 0 '+(3*f.scale)+'px';
  n.history.style.height=f.chart+'px';n.meter.style.height=f.meter+'px';n.meter.style.margin=(3*f.scale)+'px 0';
  if(this.offline){this.offline.style.padding=(12*f.scale)+'px';this.offline.style.setProperty('--offline-title',f.title+'px');this.offline.style.setProperty('--offline-value',(f.value*16/44)+'px');}
 }
 hide(){this.box.hidden=true;this.lastPulse=0;this.series.reset();this.nodes.history.toggleAttribute('hidden',true);if(this.offline){this.offline.replaceChildren();const title=document.createElement('strong');title.textContent=this.profile?.title||(this.field?fieldLabel(this.field):'');const text=document.createElement('span');text.textContent=t('Keine aktuellen Daten');this.offline.append(title,text);this.offline.hidden=false;}this.fit();}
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
  if(!this.field)return;this.applyAppearance(data);const f=this.field,n=this.nodes;
  let reading=data.values?.[f.id],example=false;
  if(!reading&&this.preview){reading=this.sample();example=true;}
  if(!reading){this.hide();return;}
  this.box.hidden=false;if(this.offline)this.offline.hidden=true;
  n['instrument-label'].textContent=this.profile.title||(reading.label?t(reading.label):fieldLabel(f));n['instrument-label'].title=n['instrument-label'].textContent;
  const text=readingText(f,reading);n['instrument-value'].textContent=text;n['instrument-value'].title=text;
  n['instrument-value'].classList.toggle('long',text.length>14);n['instrument-value'].classList.toggle('medium',text.length>7&&text.length<=14);
  n['instrument-unit'].textContent=reading.unit||'';n.meter.hidden=reading.ratio==null;n.fill.style.width=((reading.ratio||0)*100)+'%';
  n['demo-label'].hidden=!(example||data.demo);n['demo-label'].textContent=t(example?'VORSCHAU':'DEMO');
  this.drawHistory(data,reading,example);this.fit();
  const pulse=reading.pulse||0;if(!example&&pulse&&pulse!==this.lastPulse&&Date.now()-pulse<650){this.box.classList.remove('hit');void this.box.offsetWidth;this.box.classList.add('hit');}this.lastPulse=pulse;
 }
 dispose(){this.disposed=true;this.observer.disconnect();this.box.remove();this.offline?.remove();this.series.reset();}
}
