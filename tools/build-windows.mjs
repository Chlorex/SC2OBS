import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { resolveSdkDirectory } from '../app/sdk-path.mjs';
const workspace=path.resolve(import.meta.dirname,'..');
const app=path.join(workspace,'app'),require=createRequire(path.join(app,'package.json'));
const protobuf=require('protobufjs');
const version=JSON.parse(fs.readFileSync(path.join(app,'package.json'),'utf8')).version;
const build=path.join(workspace,'build',version),output=path.join(workspace,'dist',`SCDDB-${version}-win-x64`);
fs.mkdirSync(output,{recursive:true});
function run(exe,args,cwd=app){const p=spawnSync(exe,args,{cwd,stdio:'inherit',windowsHide:true});if(p.status!==0)throw Error('Build fehlgeschlagen: '+args[0]);}
run(process.execPath,['tools/build-catalog.mjs']);
run(process.execPath,['tools/release-builder/node_modules/esbuild/bin/esbuild','server.mjs','--bundle','--platform=node','--format=cjs','--target=node24','--minify','--legal-comments=eof','--outfile='+path.join(build,'hud-bundle.cjs')]);
const protoDir=path.join(resolveSdkDirectory(app),'crates/sc-telemetry-proto/proto');
const root=new protobuf.Root();root.resolvePath=(_,target)=>path.isAbsolute(target)?target:path.join(protoDir,target);root.loadSync(path.join(protoDir,'sc/game/telemetry/v1/api.proto'));
fs.writeFileSync(path.join(build,'sdk.json'),JSON.stringify(root.toJSON()));
const assets={'sdk.json':'sdk.json'};
function embed(dir,prefix='public'){for(const e of fs.readdirSync(dir,{withFileTypes:true})){const f=path.join(dir,e.name);if(e.isDirectory())embed(f,prefix+'/'+e.name);else assets[prefix+'/'+e.name]=path.relative(build,f);}}embed(path.join(app,'public'));
fs.writeFileSync(path.join(build,'sea-config.json'),JSON.stringify({main:'hud-bundle.cjs',output:'sea-prep.blob',disableExperimentalSEAWarning:true,useSnapshot:false,useCodeCache:false,assets},null,2));
const officialNode=path.join(workspace,'.cache/node-v24.24.0-win-x64/node.exe');
run(officialNode,['--experimental-sea-config','sea-config.json'],build);
const exe=path.join(output,'SCDDB.Telemetry.exe');fs.copyFileSync(officialNode,exe);
await require('./tools/release-builder/node_modules/rcedit')(exe,{icon:path.join(app,'public/branding/scddb.ico'),'version-string':{ProductName:'SCDDB',FileDescription:'SCDDB · Projekt1492.de by Chlorex',CompanyName:'Projekt1492.de by Chlorex',InternalName:'SCDDB',OriginalFilename:'SCDDB.Telemetry.exe'},'file-version':'0.8.3.0','product-version':'0.8.3.0'});
run(process.execPath,[path.join(app,'tools/release-builder/node_modules/postject/dist/cli.js'),exe,'NODE_SEA_BLOB',path.join(build,'sea-prep.blob'),'--sentinel-fuse','NODE_SEA_FUSE_fce680ab2cc467b6e072b8b5df1996b2']);
const bytes=fs.readFileSync(exe),pe=bytes.readUInt32LE(60);bytes.writeUInt16LE(2,pe+24+68);
if(bytes.includes(Buffer.from(workspace))||bytes.includes(Buffer.from(workspace,'utf16le')))throw Error('Persönlicher Build-Pfad');
fs.writeFileSync(exe,bytes);
const licenseRoot=path.join(output,'licenses');fs.mkdirSync(path.join(licenseRoot,'Node'),{recursive:true});fs.mkdirSync(path.join(licenseRoot,'CIG'),{recursive:true});
fs.copyFileSync(path.join(workspace,'.cache/node-v24.24.0-win-x64/LICENSE'),path.join(licenseRoot,'Node/LICENSE.txt'));
for(const file of ['LICENSE','NOTICE','THIRD_PARTY_LICENSES.md','THIRD_PARTY_NOTICES.txt'])fs.copyFileSync(path.join(resolveSdkDirectory(app),file),path.join(licenseRoot,'CIG',file));
const lock=JSON.parse(fs.readFileSync(path.join(app,'package-lock.json'),'utf8')),dependencies=[];
for(const [location,spec]of Object.entries(lock.packages)){
 if(!location)continue;const dir=path.join(app,location),info=JSON.parse(fs.readFileSync(path.join(dir,'package.json'),'utf8'));
 const licenses=fs.readdirSync(dir).filter(n=>/^(license|licence|notice|copying)([.-]|$)/i.test(n)&&fs.statSync(path.join(dir,n)).isFile());
 if(!licenses.length)throw Error('Lizenz fehlt: '+info.name);
 const dest=path.join(licenseRoot,'npm',info.name.replaceAll('/','__'));fs.mkdirSync(dest,{recursive:true});for(const name of licenses)fs.copyFileSync(path.join(dir,name),path.join(dest,name));
 dependencies.push({name:info.name,version:spec.version,license:info.license});
}
fs.writeFileSync(path.join(output,'VERSION.json'),JSON.stringify({product:'SCDDB',project:'www.Projekt1492.de by Chlorex',website:'https://www.Projekt1492.de',version,platform:'win-x64',node:'24.24.0',sdk:'5.0.4',instruments:210,categories:16,dependencies},null,2));
fs.copyFileSync(path.join(workspace,'.cache/datenkatalog.md'),path.join(output,'DATENKATALOG.md'));

run('powershell.exe',['-NoProfile','-ExecutionPolicy','Bypass','-File',path.join(workspace,'tools/build-desktop.ps1'),'-OutputDirectory',output],workspace);
for(const name of ['README.md','README.en.md','README.fr.md','CHANGELOG.md','CHANGELOG.en.md','CHANGELOG.fr.md'])fs.copyFileSync(path.join(workspace,name),path.join(output,name));
for(const [source,target]of [['README.md','LIESMICH.txt'],['README.en.md','README.en.txt'],['README.fr.md','README.fr.txt']])fs.copyFileSync(path.join(workspace,source),path.join(output,target));
fs.cpSync(path.join(workspace,'docs'),path.join(output,'docs'),{recursive:true});fs.cpSync(path.join(workspace,'assets'),path.join(output,'assets'),{recursive:true});
fs.mkdirSync(path.join(output,'branding'),{recursive:true});for(const name of ['scddb-logo.png','scddb.ico'])fs.copyFileSync(path.join(app,'public/branding',name),path.join(output,'branding',name));
const sums=fs.readdirSync(output).filter(n=>/\.(exe|dll)$/.test(n)).map(n=>crypto.createHash('sha256').update(fs.readFileSync(path.join(output,n))).digest('hex')+'  '+n).join('\n')+'\n';fs.writeFileSync(path.join(output,'SHA256SUMS.txt'),sums);console.log(output);
