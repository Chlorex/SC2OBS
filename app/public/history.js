export function canChart(field) {
  return Boolean(field && !field.repeated &&
    ['adaptive','gauge','float','double','int32','uint32','sint32','fixed32','sfixed32'].includes(field.kind) &&
    !field.id.startsWith('header.') && !/(?:index$|(?:^|\.)(?:revision|id)$)/i.test(field.id));
}
export const defaultHistory = field => field?.id === 'actor.vitals.heartRate';
export function transparency(value) {
  return /^\d{1,3}$/.test(String(value ?? '')) && Number(value) <= 100 ? Number(value) : 50;
}
export function chartNumber(field, reading) {
  if (!canChart(field) || !Number.isFinite(reading?.number)) return null;
  let number = reading.number;
  if (field.ratio) number *= 100;
  else {
    if (field.transform?.multiply) number *= field.transform.multiply;
    if (field.transform?.add) number += field.transform.add;
  }
  if (field.deadband && Math.abs(number) < field.deadband) number = 0;
  return Number.isFinite(number) ? number : null;
}
// Only held in this browser source's memory. No persistence or upload.
export class HistorySeries {
  constructor() { this.reset(); }
  reset() { this.points = []; this.lastObserved = null; this.context = null; }
  push(value, at, context) {
    if (!Number.isFinite(value) || !Number.isFinite(at)) { this.reset(); return; }
    if (context !== this.context || (this.lastObserved != null && at - this.lastObserved >= 2000)) {
      this.reset(); this.context = context;
    }
    if (this.lastObserved != null && at <= this.lastObserved) return;
    this.lastObserved = at;
    const point = { at, value }, last = this.points.at(-1);
    if (last && Math.floor(last.at / 500) === Math.floor(at / 500)) this.points[this.points.length - 1] = point;
    else this.points.push(point);
    this.points = this.points.filter(p => p.at >= at - 60000).slice(-122);
  }
  geometry(ratio = false) {
    if (!this.points.length) return null;
    const values = this.points.map(p => p.value);
    let min = Math.min(...values), max = Math.max(...values);
    if (ratio) { min = Math.min(0,min); max = Math.max(100,max); }
    else { const pad = Math.max((max-min)*.12,Math.abs(max)*.03,1); min -= pad; max += pad; }
    const end = this.points.at(-1).at;
    const plotted = this.points.map(p => ({x:38+(p.at-(end-60000))/60000*358,y:30-(p.value-min)/(max-min)*26}));
    return { min,max,path:plotted.map((p,i)=>(i?'L':'M')+p.x.toFixed(2)+','+p.y.toFixed(2)).join(' '),tip:plotted.at(-1) };
  }
}
