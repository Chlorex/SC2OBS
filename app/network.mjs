import http from 'node:http';
import os from 'node:os';
import crypto from 'node:crypto';
import QRCode from 'qrcode';

export function privateAddress(address='') {
 address=address.replace(/^::ffff:/,'');
 if(!/^\d{1,3}(\.\d{1,3}){3}$/.test(address))return false;
 const p=address.split('.').map(Number);
 return p.length===4&&p.every(n=>Number.isInteger(n)&&n>=0&&n<=255)&&(p[0]===10||p[0]===127||(p[0]===192&&p[1]===168)||(p[0]===172&&p[1]>=16&&p[1]<=31));
}
export class NetworkAccess {
 constructor(handler,port){this.handler=handler;this.port=port;this.server=null;this.token='';this.addresses=[];}
 async status(){return {enabled:!!this.server,port:this.port,addresses:await Promise.all(this.addresses.map(async ip=>{const url=`http://${ip}:${this.port}/dashboard?access=${this.token}`;return {ip,url,qr:await QRCode.toString(url,{type:'svg',margin:4,errorCorrectionLevel:'M'})};}))};}
 async enable(){
  if(this.server)return this.status();
  this.addresses=[...new Set(Object.values(os.networkInterfaces()).flat().filter(a=>a.family==='IPv4'&&!a.internal&&privateAddress(a.address)).map(a=>a.address))];
  if(!this.addresses.length)throw Error('network-address');
  this.token=crypto.randomBytes(32).toString('hex');
  const server=http.createServer((req,res)=>{
   res.setHeader('Cache-Control','no-store');res.setHeader('Referrer-Policy','no-referrer');
   const host=req.headers.host,allowed=this.addresses.some(ip=>host===`${ip}:${this.port}`);
   if(!allowed||!privateAddress(req.socket.remoteAddress)){res.writeHead(403);return res.end('Forbidden');}
   const origin=`http://${host}`;let url;
   try{url=new URL(req.url,origin);}catch{res.writeHead(400);return res.end('Invalid URL');}
   // QR readers open a cross-site navigation. Serve the dashboard in that response
   // instead of depending on a Strict cookie surviving a cross-site redirect chain.
   const paired=req.method==='GET'&&url.pathname==='/dashboard'&&url.searchParams.get('access')===this.token;
   if(paired)res.setHeader('Set-Cookie',`scddb-lan=${this.token}; HttpOnly; SameSite=Lax; Path=/`);
   const authorized=paired||(req.headers.cookie||'').split(';').some(c=>c.trim()===`scddb-lan=${this.token}`);
   if(!authorized){res.writeHead(403,{'Content-Type':'text/plain; charset=utf-8'});return res.end('SCDDB: Open the dashboard using the current QR code / access link.');}
   if(url.pathname.startsWith('/api/')&&!['/api/ui-session','/api/settings','/api/action'].includes(url.pathname)){res.writeHead(403);return res.end('Local only');}
   if(url.pathname==='/'){res.writeHead(303,{Location:'/dashboard'});return res.end();}
   req.scddbLanOrigin=origin;this.handler(req,res);
  });
  await new Promise((resolve,reject)=>{server.once('error',reject);server.listen(this.port,'0.0.0.0',()=>{server.removeListener('error',reject);resolve();});});
  server.on('error',()=>{});this.server=server;return this.status();
 }
 disable(){const server=this.server;this.server=null;this.token='';this.addresses=[];if(server){server.closeAllConnections();server.close();}}
}
