import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { NetworkAccess,privateAddress } from '../network.mjs';

test('LAN address policy rejects public, malformed and IPv6 addresses',()=>{
 for(const a of ['10.0.0.2','192.168.1.3','172.16.0.4','172.31.255.1','::ffff:192.168.0.2'])assert.equal(privateAddress(a),true,a);
 for(const a of ['8.8.8.8','172.32.0.2','192.168.2.999','::1','evil.local','10.0.0.','10.0.0.2.3'])assert.equal(privateAddress(a),false,a);
});
test('LAN requires opt-in and a capability, blocks controls, revokes clients and rotates links',async t=>{
 const fetch=(url,options={})=>globalThis.fetch(url,{...options,headers:{...options.headers,Connection:'close'}});
 let called=0;const access=new NetworkAccess((req,res)=>{called++;res.end(req.scddbLanOrigin);},0);t.after(()=>access.disable());
 assert.deepEqual(await access.status(),{enabled:false,port:0,addresses:[]});
 const status=await access.enable();assert.ok(status.enabled);assert.ok(status.addresses[0].qr.includes('<svg'));
 const port=access.server.address().port;access.port=port;
 const ip=status.addresses[0].ip,base=`http://${ip}:${port}`;
 assert.equal((await fetch(base+'/settings')).status,403);assert.equal(called,0);
 const pairing=await fetch(base+'/dashboard?access='+access.token,{redirect:'manual',headers:{'Sec-Fetch-Site':'cross-site',Referer:'https://scanner.example/'}});assert.equal(pairing.status,200);assert.equal(pairing.headers.get('location'),null);
 assert.equal(await pairing.text(),base,'QR navigation serves the dashboard handler directly, without a redirect');
 const cookie=pairing.headers.get('set-cookie').split(';')[0];assert.ok(pairing.headers.get('set-cookie').includes('HttpOnly'));assert.ok(pairing.headers.get('set-cookie').includes('SameSite=Lax'));
 assert.equal((await fetch(base+'/dashboard?access=invalid',{redirect:'manual'})).status,403);
 assert.equal((await fetch(base+'/settings',{headers:{cookie}})).status,200);
 assert.equal((await fetch(base+'/api/settings',{method:'POST',headers:{cookie}})).status,200);
 for(const route of ['/api/stop','/api/connect','/api/network','/api/desktop/dashboard'])assert.equal((await fetch(base+route,{method:'POST',headers:{cookie}})).status,403);
 const wrongHost=await new Promise(resolve=>{http.get({host:ip,port,path:'/settings',headers:{Host:'evil.example',cookie}},res=>{res.resume();resolve(res.statusCode);});});assert.equal(wrongHost,403);
 const token=access.token;access.disable();assert.equal((await access.status()).enabled,false);
 await access.enable();assert.notEqual(access.token,token);assert.equal((await fetch(base+'/settings',{headers:{cookie}})).status,403);
});
