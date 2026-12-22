import test from 'node:test';
import assert from 'node:assert/strict';
import {compareVersions,selectRelease,UpdateChecker} from '../updates.mjs';
const release=(tag,extra={})=>({tag_name:tag,published_at:'2026-01-01',draft:false,prerelease:tag.includes('-'),...extra});
test('update selection handles semver, betas, numeric prereleases, drafts and stable channels',()=>{
 const ordered=['0.7.3-beta','0.7.4-alpha','0.7.4-beta','0.7.4-beta.2','0.7.4-beta.10','0.7.4-rc.1','0.7.4','0.7.10-beta','0.8.0'];for(let i=1;i<ordered.length;i++)assert.equal(compareVersions(ordered[i],ordered[i-1]),1);assert.equal(compareVersions('v0.7.4-beta+build','0.7.4-beta'),0);
 const entries=[release('v0.7.4-beta'),release('v0.7.5-beta'),release('v9.0.0',{draft:true}),release('invalid'),release('v2.0.0',{published_at:null})];assert.equal(selectRelease(entries,'0.7.4-beta').version,'0.7.5-beta');assert.equal(selectRelease(entries,'0.7.5-beta').available,false);assert.equal(selectRelease(entries,'0.7.4').available,false);assert.equal(selectRelease([release('v0.7.5-beta',{html_url:'https://evil.example'})],'0.7.4-beta').url,'https://github.com/Chlorex/SCDDB/releases/tag/v0.7.5-beta');
 const ready=selectRelease([release('v0.7.5-beta',{assets:[{name:'SCDDB-0.7.5-beta-win-x64.zip',state:'uploaded',browser_download_url:'https://evil.example'}]})],'0.7.4-beta');assert.equal(ready.downloadUrl,'https://github.com/Chlorex/SCDDB/releases/download/v0.7.5-beta/SCDDB-0.7.5-beta-win-x64.zip');
});
test('startup checks once, is nonblocking on failure and sends no local data or credentials',async()=>{
 let calls=0;const checker=new UpdateChecker('0.7.4-beta',{fetcher:async(url,options)=>{calls++;assert.equal(url,'https://api.github.com/repos/Chlorex/SCDDB/releases?per_page=100');assert.equal(options.method,undefined);assert.equal(options.body,undefined);assert.equal(options.headers.Authorization,undefined);return new Response(JSON.stringify([release('v0.7.5-beta')]));}});assert.equal(checker.snapshot().status,'checking');await Promise.all([checker.check(),checker.check()]);assert.equal(calls,1);assert.equal(checker.snapshot().available,true);await checker.check();assert.equal(calls,1);
 for(const fetcher of [async()=>{throw Error('offline');},async()=>new Response('',{status:403}),async()=>new Response('bad json'),async()=>new Response(JSON.stringify({message:'Not Found'}))]){const offline=new UpdateChecker('0.7.4-beta',{fetcher});assert.equal((await offline.check()).status,'unavailable');assert.equal(offline.snapshot().available,false);}
});
