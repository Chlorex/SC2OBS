export const fold=value=>String(value??'').normalize('NFKD').replace(/\p{M}/gu,'').toLocaleLowerCase();
export function panelAction(name){
 const key=String(name||'').replace(/[_\- .]/g,'').toLowerCase();
 if(['mobiglas','mobiglastoggle','togglemobiglas'].includes(key))return 'mobiglas';
 if(['starmap','mobiglasmap','mobiglasstarmap','togglestarmap'].includes(key))return 'starmap';
 return null;
}
export function actionLabel(action,t=x=>x){const panel=panelAction(action.actionName);return panel?t(panel==='mobiglas'?'mobiGlas':'Starmap')+' · '+action.actionName:action.actionName;}
export function catalogueEntries(catalog,actions,fieldLabel=f=>f.label,t=x=>x){
 const sensors=catalog.fields.map(f=>({key:'sensor:'+f.id,kind:'sensors',field:f,categories:[f.category],label:fieldLabel(f),search:[fieldLabel(f),f.label,f.id,f.description||''].join(' ')}));
 const actors=actions.map(a=>({key:'actor:'+a.actionName,kind:'actors',action:a,categories:['action:'+a.category,...catalog.fields.filter(f=>f.action===a.actionName).map(f=>f.category)],label:actionLabel(a,t),search:[a.actionName,a.category,actionLabel(a,t),panelAction(a.actionName)==='starmap'?'Starmap Sternenkarte Star map carte stellaire':''].join(' ')}));
 return [...sensors,...actors];
}
export function filterEntries(entries,{mode='all',category='all',query=''}={}){
 const needle=fold(query.trim()),search=needle.length>=2?needle:'';
 return entries.filter(e=>(mode==='all'||e.kind===mode)&&(category==='all'||e.categories.includes(category))&&(!search||fold(e.search).includes(search)));
}
