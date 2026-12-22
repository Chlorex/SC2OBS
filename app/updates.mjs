const api='https://api.github.com/repos/Chlorex/SCDDB/releases?per_page=100';
const releases='https://github.com/Chlorex/SCDDB/releases';
export function versionParts(value){
 const match=/^v?(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(?:-([0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*))?(?:\+[0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*)?$/.exec(value||'');
 if(!match||match.slice(1,4).some(n=>!Number.isSafeInteger(Number(n))))return null;
 const pre=match[4]?.split('.')||[];if(pre.some(n=>/^\d+$/.test(n)&&n.length>1&&n[0]==='0'))return null;
 return {core:match.slice(1,4).map(Number),pre};
}
export function compareVersions(a,b){
 a=versionParts(a);b=versionParts(b);if(!a||!b)throw Error('version');
 for(let i=0;i<3;i++)if(a.core[i]!==b.core[i])return Math.sign(a.core[i]-b.core[i]);
 if(!a.pre.length||!b.pre.length)return a.pre.length===b.pre.length?0:(a.pre.length?-1:1);
 for(let i=0;i<Math.max(a.pre.length,b.pre.length);i++){
  const x=a.pre[i],y=b.pre[i];if(x===y)continue;if(x===undefined)return -1;if(y===undefined)return 1;
  const xn=/^\d+$/.test(x),yn=/^\d+$/.test(y);if(xn&&yn)return x.length===y.length?(x<y?-1:1):(x.length<y.length?-1:1);
  if(xn!==yn)return xn?-1:1;return x<y?-1:1;
 }return 0;
}
export function selectRelease(entries,current){
 if(!Array.isArray(entries))throw Error('response');
 const candidates=entries.filter(r=>r&&!r.draft&&r.published_at&&versionParts(r.tag_name)&&compareVersions(r.tag_name,current)>0&&(!versionParts(current).pre.length?!r.prerelease&&!versionParts(r.tag_name).pre.length:true));
 candidates.sort((a,b)=>compareVersions(b.tag_name,a.tag_name));
 const best=candidates[0];if(!best)return {available:false,version:null,url:releases,downloadUrl:null};
 const version=best.tag_name.replace(/^v/,''),name=`SCDDB-${version}-win-x64.zip`,asset=best.assets?.find(a=>a.name===name&&a.state==='uploaded');
 const url=releases+'/tag/'+encodeURIComponent(best.tag_name);
 return {available:true,version,url,downloadUrl:asset?releases+'/download/'+encodeURIComponent(best.tag_name)+'/'+encodeURIComponent(name):null};
}
export class UpdateChecker{
 constructor(current,{fetcher=fetch}={}){this.current=current;this.fetcher=fetcher;this.pending=null;this.value={status:'checking',current,available:false,version:null,url:releases};}
 snapshot(){return {...this.value};}
 check(){if(this.pending)return this.pending;this.pending=(async()=>{
  try{
   const response=await this.fetcher(api,{headers:{Accept:'application/vnd.github+json','User-Agent':'SCDDB-update-check','X-GitHub-Api-Version':'2022-11-28'},signal:AbortSignal.timeout(6000),redirect:'error'});
   if(!response.ok)throw Error('http');const chunks=[];let bytes=0;
   for await(const chunk of response.body){bytes+=chunk.length;if(bytes>2*1024*1024)throw Error('size');chunks.push(Buffer.from(chunk));}
   this.value={status:'ready',current:this.current,...selectRelease(JSON.parse(Buffer.concat(chunks).toString('utf8')),this.current)};
  }catch{this.value={...this.value,status:'unavailable'};}
  return this.snapshot();
 })();return this.pending;}
}
