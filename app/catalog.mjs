import catalogData from './catalog.json' with { type: 'json' };
export const catalog = catalogData;
export const fieldById = new Map(catalog.fields.map(f => [f.id, f]));
const clamp = n => Math.max(0, Math.min(1, n));
export function readPath(value, parts) {
  if (!parts.length) return value;
  if (value == null) return undefined;
  if (parts[0] === '*') return Array.isArray(value) ? value.map(v => readPath(v, parts.slice(1))) : undefined;
  return readPath(value[parts[0]], parts.slice(1));
}
function extracted(f, frame) {
  const ship=frame.vehicle?.state, weapons=frame.weapons, location=frame.actor?.state?.location;
  switch(f.extract){
    case 'shieldFace': return ship?.shields?.faces?.[f.index];
    case 'countermeasure': return weapons ? (weapons.countermeasures||[]).filter(v=>v.type===f.index).reduce((s,v)=>s+v.amount,0):undefined;
    case 'readyCount': return weapons ? (weapons.weapons||[]).filter(v=>v.readyToFire).length:undefined;
    case 'weaponCount': return weapons ? (weapons.weapons||[]).length:undefined;
    case 'localLocation': return location?.hierarchy?.at(-1)?.displayName;
    case 'systemLocation': return location?.hierarchy?.[0]?.displayName;
    case 'jurisdiction': return location?.jurisdiction?.displayName;
    case 'allPower': return ship?.power ? Object.values(ship.power).every(Boolean):undefined;
  }
}
function enumText(field,value){
  const entry=Object.entries(field.enumValues||{}).find(([,v])=>v===value);
  if(!entry)return `Unbekannt (${value})`;
  const keys=Object.keys(field.enumValues), tokens=keys.map(k=>k.split('_'));let common=0;
  while(tokens[0]?.[common]&&tokens.every(t=>t[common]===tokens[0][common]))common++;
  const key=entry[0].split('_').slice(common).join(' ');
  const names={UNSPECIFIED:'Nicht angegeben',NOMINAL:'Normal',OFF:'Aus',OPENED:'Geöffnet',CLOSED:'Geschlossen',LOCKED:'Verriegelt',UNLOCKED:'Entriegelt',ON:'An',ON_FOOT:'Zu Fuß',SEATED:'Sitzend',PILOT:'Pilot',GUNNER:'Bordschütze',CREW:'Besatzung',FRONT_END:'Hauptmenü',LOADING:'Lädt',IN_GAME:'Im Spiel',TRAVELING:'Unterwegs',IDLE:'Bereit',ALIGNING:'Ausrichten',COOLDOWN:'Abkühlen',MINING:'Mining',SALVAGE:'Salvage',SPACESHIP:'Raumschiff'};
  return names[key.replaceAll(' ','_')]||key.toLowerCase().replace(/^./, c=>c.toUpperCase());
}
export function formatValue(field, raw) {
  if(raw==null||(typeof raw==='string'&&!raw.trim()))return null;
  if(Array.isArray(raw)){
    const items=raw.map((v,i)=>{const a=formatValue({...field,repeated:false},v);return a?`${i+1}: ${a.text}${a.unit?' '+a.unit:''}`:null;}).filter(Boolean);
    return items.length?{text:items.join(' · '),unit:'',ratio:null,number:null}:null;
  }
  if(field.kind==='availability')return {text:!raw.enabled?'Nicht vorhanden':raw.active?'Aktiv':'Inaktiv',unit:'',ratio:null,number:null};
  if(field.kind==='gauge'){
    if(!Number.isFinite(raw.current)||(field.ratio&&(!Number.isFinite(raw.max)||raw.max<=0)))return null;
    return field.ratio?{text:String(Math.round(raw.current/raw.max*100)),unit:'%',ratio:clamp(raw.current/raw.max),number:raw.current/raw.max}
      :{text:raw.current.toFixed(field.precision),unit:field.unit,ratio:null,number:raw.current};
  }
  if(field.kind==='enum')return field.zeroUnknown&&raw===0?null:{text:enumText(field,raw),unit:'',ratio:null,number:raw};
  if(typeof raw==='boolean')return {text:raw?'Ja':'Nein',unit:'',ratio:null,number:raw?1:0};
  if(field.kind==='string')return {text:String(raw),unit:field.unit,ratio:null,number:null};
  if(field.zeroUnknown&&Number(raw)===0)return null;
  if(field.kind==='uint64'||field.kind==='int64'){
    if(field.id.endsWith('UnixMs')){const ms=Number(raw);return ms>0?{text:new Date(ms).toLocaleString('de-DE',{timeZone:'UTC'})+' UTC',unit:'',ratio:null,number:null,timestamp:ms}:null;}
    return {text:String(raw),unit:field.unit,ratio:null,number:null};
  }
  let number=Number(raw);if(!Number.isFinite(number))return null;
  if(field.sentinel?.abs_ge&&Math.abs(number)>=field.sentinel.abs_ge)return null;
  const original=number;
  if(field.ratio)number*=100;
  else if(field.transform?.multiply)number*=field.transform.multiply;
  if(field.transform?.add)number+=field.transform.add;
  if(field.deadband&&Math.abs(number)<field.deadband)number=0;
  const integer=['uint32','int32','sint32','fixed32','sfixed32'].includes(field.kind);
  return {text:number.toLocaleString('de-DE',{maximumFractionDigits:integer?0:field.precision}),unit:field.ratio?'%':field.unit,ratio:field.ratio?clamp(original):null,number:original};
}
export function instrumentValues(frame, adaptive) {
  const output={};
  for(const field of catalog.fields){
    const raw=field.kind==='adaptive'?adaptive.health:field.extract?extracted(field,frame):readPath(frame,field.path);
    const value=field.kind==='adaptive'&&raw!=null?{text:String(Math.round(raw*100)),unit:'%',ratio:raw,number:raw}:formatValue(field,raw);
    if(!value)continue;
    value.pulse=field.id.includes('shields')||field.extract==='shieldFace'?adaptive.pulses.shields
      :field.kind==='adaptive'||field.id==='vehicle.state.health'||field.id.startsWith('actor.vitals.health')?adaptive.pulses.health:0;
    if(field.kind==='adaptive')value.label=adaptive.healthLabel;
    output[field.id]=value;
  }
  return output;
}
