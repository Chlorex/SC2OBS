export const colorRoles=[['accent','Akzent'],['text','Text'],['panel','Hintergrund'],['damage','Schadensimpuls']];
// Inspired interface palettes, not official color specifications or copied artwork.
export const themes=[
 {id:'rsi',name:'RSI · Cyan / Weiß',colors:['#75E9F1','#E3F8FC','#081920','#FF6278']},
 {id:'drake',name:'Drake Interplanetary · Industriegelb',colors:['#D9B653','#F2ECD8','#1A2119','#E55D49']},
 {id:'aegis',name:'Aegis Dynamics · Rot / Stahl',colors:['#D95760','#EAECEF','#171C23','#FFAC68']},
 {id:'anvil',name:'Anvil Aerospace · Militärgrün',colors:['#A7BF77','#EDF0DF','#18201A','#E96854']},
 {id:'origin',name:'Origin Jumpworks · Gold / Elfenbein',colors:['#D6BA77','#FBF6E8','#182027','#ED7865']},
 {id:'misc',name:'MISC · Orange / Graphit',colors:['#E9A15B','#F4EEE4','#18232A','#F36774']},
 {id:'crusader',name:'Crusader Industries · Blau / Weiß',colors:['#78B8E8','#EFF8FF','#11213B','#F2767B']},
 {id:'argo',name:'ARGO Astronautics · Signalorange',colors:['#F38D43','#FFF0E1','#201B18','#FF5C67']},
 {id:'uee',name:'UEE · Marineblau / Gold',colors:['#DCC477','#E8F0FA','#101C35','#ED6C6C']},
 {id:'ninetails',name:'Nine Tails · Violett',colors:['#C189F5','#F4E9FF','#201329','#FF6E9C']},
];
export function palette(params){
 const name=params.get('theme')||'rsi';
 const base=themes.find(t=>t.id===name)||themes[0];
 return name==='manual'?colorRoles.map((_,i)=>/^[a-f0-9]{6}$/i.test(params.get('c'+i)||'')?'#'+params.get('c'+i):base.colors[i]):base.colors;
}
export function applyPalette(element,colors){colorRoles.forEach(([key],i)=>element.style.setProperty('--'+key,colors[i]));}
export function hsvToRgb(h,s,v){const k=n=>(n+h/60)%6;const f=n=>Math.round(255*v*(1-s*Math.max(0,Math.min(k(n),4-k(n),1))));return [f(5),f(3),f(1)];}
export function rgbToHsv(r,g,b){r/=255;g/=255;b/=255;const max=Math.max(r,g,b),min=Math.min(r,g,b),d=max-min;let h=0;if(d){h=max===r?((g-b)/d)%6:max===g?(b-r)/d+2:(r-g)/d+4;h*=60;}return [(h+360)%360,max?d/max:0,max];}
export const hexToRgb=h=>h.replace('#','').match(/../g).map(v=>parseInt(v,16));
export const rgbToHex=rgb=>'#'+rgb.map(v=>Math.round(v).toString(16).padStart(2,'0')).join('').toUpperCase();
