import {themes} from './themes.js';

const aliases={
 rsi:['rsi','robertsspaceindustries'],drake:['drake','drakeinterplanetary'],
 aegis:['aegis','aegisdynamics'],anvil:['anvil','anvilaerospace'],
 origin:['origin','originjumpworks'],misc:['misc','musashiindustrialstarflightconcern'],
 crusader:['crusader','crusaderindustries'],argo:['argo','argoastronautics'],
};
export function manufacturerTheme(name){
 if(typeof name!=='string')return null;
 const normalized=name.normalize('NFKD').replace(/[^a-z0-9]/gi,'').toLowerCase();
 const id=Object.keys(aliases).find(id=>aliases[id].includes(normalized));
 return themes.find(theme=>theme.id===id)||null;
}
export function tileColors(profile,data){
 const name=data?.values?.['vehicle.state.manufacturer']?.text;
 return (profile.manufacturerDesign&&manufacturerTheme(name)?.colors)||profile.colors;
}
export const frameVisible=(profile,dashboard)=>profile?.[dashboard?'dashboardFrame':'obsFrame']!==false;

// Text widths are measured at 14/44/15 px. There is deliberately no maximum
// font size: large instruments grow, narrow instruments fit their entire value.
export function fitTypography({width,height,titleWidth=0,valueWidth=0,unitWidth=0,chart=false,meter=false}){
 if(!(width>0&&height>0))return null;
 const scale=Math.min(width/400,height/(chart?148:meter?112:96));
 const available=Math.max(0,width-24*scale),gap=unitWidth?8*scale:0;
 const titleFactor=Math.min(1,available/Math.max(1,titleWidth*scale));
 const readingFactor=Math.min(1,Math.max(0,available-gap)/Math.max(1,(valueWidth+unitWidth)*scale));
 return {scale,title:14*scale*titleFactor,value:44*scale*readingFactor,unit:15*scale*readingFactor,gap,padding:8*scale,chart:30*scale,meter:6*scale};
}
