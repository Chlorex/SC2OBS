import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { spawnSync } from 'node:child_process';
if(process.platform!=='win32'||process.arch!=='x64')throw Error('Windows x64 is required.');
const root=path.resolve(import.meta.dirname,'..'),cache=path.join(root,'.cache');fs.mkdirSync(path.join(cache,'archives'),{recursive:true});
async function download(url,file,expected){
 let bytes;if(fs.existsSync(file))bytes=fs.readFileSync(file);else{const response=await fetch(url);if(!response.ok)throw Error('Download failed: '+response.status);bytes=Buffer.from(await response.arrayBuffer());}
 if(crypto.createHash('sha256').update(bytes).digest('hex')!==expected)throw Error('Checksum mismatch: '+path.basename(file));fs.writeFileSync(file,bytes);
}
function unpack(file,destination){const result=spawnSync('powershell.exe',['-NoProfile','-ExecutionPolicy','Bypass','-File',path.join(root,'tools/expand-archive.ps1'),'-ArchivePath',file,'-DestinationDirectory',destination],{stdio:'inherit',windowsHide:true});if(result.status!==0)throw Error('Unpacking failed');}
const nodeName='node-v24.24.0-win-x64.zip',base='https://nodejs.org/dist/v24.24.0/';
const response=await fetch(base+'SHASUMS256.txt');if(!response.ok)throw Error('Node checksums unavailable');const line=(await response.text()).split(/\r?\n/).find(s=>s.trim().endsWith('  '+nodeName));if(!line)throw Error('Node archive checksum unavailable');
const nodeArchive=path.join(cache,'archives',nodeName);await download(base+nodeName,nodeArchive,line.split(/\s+/)[0]);unpack(nodeArchive,cache);
const webview=path.join(cache,'archives/webview2.zip');
await download('https://api.nuget.org/v3-flatcontainer/microsoft.web.webview2/1.0.4402.50/microsoft.web.webview2.1.0.4402.50.nupkg',webview,'ce932a5fc2e49a050839434eec3d31f8ff0b7cb8e2ffcc79cb541b256f4b1f2b');unpack(webview,path.join(cache,'webview2/package'));
console.log('Pinned Windows build tools prepared in .cache. No Star Citizen SDK files were downloaded.');
