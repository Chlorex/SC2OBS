import fs from 'node:fs';
import path from 'node:path';
import protobuf from 'protobufjs';
import { resolveSdkDirectory } from '../sdk-path.mjs';
import { canChart,defaultHistory } from '../public/history.js';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const TOML = require('./release-builder/node_modules/@iarna/toml');
const app = path.resolve(import.meta.dirname, '..');
const sdk = resolveSdkDirectory(app);
const protoDir = path.join(sdk, 'crates/sc-telemetry-proto/proto');
const root = new protobuf.Root();
root.resolvePath = (_, target) => path.isAbsolute(target) ? target : path.join(protoDir, target);
root.loadSync(path.join(protoDir, 'sc/game/telemetry/v1/api.proto'), { alternateCommentMode: true }); root.resolveAll();
const registry = TOML.parse(fs.readFileSync(path.join(sdk, 'crates/sc-field-catalog/fields.toml'), 'utf8')).field;
const camel = p => p.replace(/_([a-z])/g, (_, c) => c.toUpperCase());
const byPath = new Map(registry.filter(f => f.path).map(f => [camel(f.path), f]));
const categories = [
 ['overview','Übersicht'],['flight','Flug & Navigation'],['ship','Schiff & Systeme'],['shields','Schilde & Zustand'],
 ['quantum','Quantumreise'],['weapons','Waffen & Gegenmaßnahmen'],['vitals','Spieler & Vitalwerte'],
 ['environment','Umgebung'],['actor','Rolle & Bewegung'],['location','Ort & Recht'],['contracts','Mission & Wirtschaft'],
 ['performance','Leistung & Netzwerk'],['haptics','Haptik'],['turret','Turm'],['events','Ereignisse'],['session','Spiel & Sitzung'],
].map(([id,label])=>({id,label}));
function category(p) {
 if(p.startsWith('game.debug'))return 'performance';
 if(p.startsWith('vehicle.state.shields')||p==='vehicle.state.health')return 'shields';
 if(p.startsWith('vehicle.state.flight'))return 'flight';
 if(p.startsWith('vehicle.state.quantumTravel'))return 'quantum';
 if(p.startsWith('vehicle'))return 'ship';
 if(p.startsWith('weapons'))return 'weapons';
 if(p.startsWith('actor.vitals'))return 'vitals';
 if(p.startsWith('actor.environment'))return 'environment';
 if(p.startsWith('actor.state.location')||p.endsWith('crimeStat'))return 'location';
 if(p.startsWith('actor.state.trackedContract')||p.endsWith('uecBalance'))return 'contracts';
 if(p.startsWith('actor'))return 'actor';
 if(p.startsWith('turret'))return 'turret';
 if(p.startsWith('events'))return 'events';
 if(p.startsWith('forceFeedback'))return 'haptics';
 return 'session';
}
const german = {
 flight:'Flug',doors:'Türen',annunciators:'Warnanzeigen',power:'Energie',shields:'Schilde',masterMode:'Mastermodus',quantumTravel:'Quantum',events:'Ereignisse',location:'Ort',hierarchy:'Ortshierarchie',jurisdiction:'Rechtsgebiet',trackedContract:'Vertrag',details:'Details',environment:'Umgebung',angular:'Rotation',linear:'Translation',turret:'Turm',header:'Rahmen',countermeasures:'Gegenmaßnahmen',
 speed:'Geschwindigkeit', altitude:'Höhe über Meeresspiegel', radarAltitude:'Radarhöhe', verticalSpeedIndicator:'Vertikalgeschwindigkeit',
 hydrogenFuel:'Wasserstoff', quantumFuel:'Quantumtreibstoff', heading:'Kurs', atmosphericDensity:'Atmosphärendichte',
 gMeter:'G-Belastung', health:'Gesundheit', oxygen:'Blutsauerstoff', hunger:'Nahrung', thirst:'Flüssigkeit',
 bodyTemperature:'Körpertemperatur', heartRate:'Herzfrequenz', gravity:'Schwerkraft', pressure:'Luftdruck',
 intoxicationLevel:'Vergiftung / Intoxikation', externalTemperature:'Außentemperatur', ambientRadiationRate:'Strahlungsrate',
 breathableAtmosphere:'Atembare Atmosphäre', crewRole:'Besatzungsrolle', locomotion:'Fortbewegung', operatorMode:'Bedienmodus',
 seatName:'Sitzplatz', playerName:'Spielername', uecBalance:'Kontostand', crimeStat:'CrimeStat', armisticeZone:'Waffenruhezone',
 name:'Name', className:'Interne Klasse', manufacturer:'Hersteller', type:'Typ', lightsEnabled:'Außenbeleuchtung',
 level:'Gesamtwert', faces:'Schildseiten', spoolRatio:'Spulfortschritt', calibrationRatio:'Kalibrierfortschritt',
 etaSeconds:'Ankunft in', remainingDistanceM:'Reststrecke', destination:'Ziel', displayName:'Anzeigename', id:'ID',
 contractId:'Vertrags-ID', title:'Missionstitel', giverName:'Auftraggeber', currentObjective:'Aktuelles Missionsziel',
 text:'Text', objectivesCompleted:'Abgeschlossene Missionsziele', objectivesTotal:'Sichtbare Missionsziele',
 endsAtUnixMs:'Ablaufzeitpunkt', revision:'Revision', current:'Aktuell', max:'Maximum', state:'Status',
 isLanded:'Gelandet', gear:'Fahrwerk', vtol:'VTOL', transformation:'Schiffsverwandlung', engaged:'Aktiv',
 reserves:'Boostreserve', output:'Boostleistung', critical:'Kritischer Zustand', spooled:'Modus bereit', mode:'Modus',
 openState:'Öffnung', lockState:'Verriegelung', enabled:'Vorhanden / verfügbar', active:'Aktiv',
 powerplants:'Reaktoren', engines:'Triebwerke', weapons:'Waffen', coolers:'Kühler', lifeSupport:'Lebenserhaltung',
 gravityGenerators:'Gravitationsgeneratoren', sensors:'Sensoren', shieldGenerators:'Schildgeneratoren', shieldEmitters:'Schildemitter',
 pwr:'Energiewarnung',wpn:'Waffenwarnung',thr:'Triebwerkswarnung',shld:'Schildwarnung',cool:'Kühlungswarnung',
 qdrv:'Quantumwarnung',radr:'Radarwarnung',prox:'Abstandswarnung',hit:'Projektiltreffersignal',misl:'Raketenwarnung',
 presetIndex:'Waffengruppenindex',presetName:'Waffengruppe',isPowered:'Waffe mit Energie',readyToFire:'Feuerbereit',
 containedInPreset:'In aktiver Waffengruppe',amount:'Verbleibende Ladungen',lightAmplification:'Lichtverstärkung',
 sequence:'Frame-Sequenz',gameTimeUnixMs:'Spielzeit UTC',menuOpen:'Menü geöffnet',gameMode:'Spielmodus',
 fps:'FPS',frameTimeMs:'Framezeit',mainThreadMs:'Hauptthreadzeit',renderThreadMs:'Renderthreadzeit',gpuMs:'GPU-Zeit',
 minFrameTimeMs:'Kürzeste Framezeit',maxFrameTimeMs:'Längste Framezeit',bitsPerSecondIn:'Datenrate eingehend',bitsPerSecondOut:'Datenrate ausgehend',universeTimeUnixMs:'Universumszeit UTC',shardId:'Shard-ID',shardName:'Shard-Name',network:'Netzwerk',server:'Server',vram:'Videospeicher',
 hitchCount:'Ruckler',usedMb:'Belegter Videospeicher',budgetMb:'Videospeicherbudget',pingMs:'Ping',packetLossPercent:'Paketverlust',
 resistance:'Widerstand',damping:'Dämpfung',gunfire:'Waffenrückstoß',stickShaker:'Stick-Shaker',
 ifcsCoupled:'Gekoppelter Flug',ifcsEsp:'ESP',ifcsGravityCompensation:'Schwerkraftausgleich',ifcsGSafe:'G-Safe',
 ifcsCruiseMode:'Tempomat',ifcsSpeedLimiter:'Geschwindigkeitsbegrenzer',ifcsProximityAssist:'Abstandsassistenz',
 ifcsProximityAssistLanding:'Landeassistenz',ifcsStability:'Stabilitätsassistenz',ifcsCore:'IFCS-Kern',
 ifcsWindCompensation:'Windausgleich',ifcsCommandBehaviour:'Steuerflächenregelung',flightLightAmplification:'Cockpit-Lichtverstärkung',
 advancedHudEnabledScm:'Erweitertes HUD SCM',advancedHudEnabledNav:'Erweitertes HUD NAV',advancedHudLabels:'Zusätzliche HUD-Beschriftung',
 coursePrediction:'Kursvorhersage',ifcsGSafeDisabledByBoost:'G-Safe bei Boost deaktiviert',ifcsSpacebreakEnablesBoost:'Bremsen aktiviert Boost',
 fallbackConvergenceDistance:'Feste Konvergenzentfernung',magnifiedUi:'Vergrößerte Waffenanzeige',precisionLines:'Präzisionslinien',
 staggeredFire:'Versetztes Feuer',useLagPips:'Lag-PIPs',useSinglePips:'Einzel-PIP',useFadingPips:'Ausblendende PIPs',gimbalsLocked:'Gimbals verriegelt',
 };
const human = s => german[s] || s.replace(/([a-z])([A-Z])/g,'$1 $2').replace(/^./, c=>c.toUpperCase());
function label(parts) {
 const kept=parts.filter(p=>!['vehicle','actor','state','vitals','instruments','settings','forceFeedback','game','debug','*'].includes(p));
 return kept.length?kept.slice(-3).map(human).join(' · '):'Spielzustand';
}
const fields=[];
function walk(type, parts=[], repeated=false) {
 for(const f of type.fieldsArray){
  const p=[...parts,f.name], id=p.join('.'), meta=byPath.get(id) || {};
  const r=repeated||f.repeated;
  if(f.resolvedType instanceof protobuf.Type){
   if(['Gauge','Availability'].includes(f.resolvedType.name)){
    fields.push(make(f,p,meta,r,f.resolvedType.name.toLowerCase()));
   }
   walk(f.resolvedType,f.repeated?[...p,'*']:p,r);
  }else fields.push(make(f,p,meta,r,f.resolvedType instanceof protobuf.Enum?'enum':f.type));
 }
}
function make(f,p,m,repeated,kind){
 const id=p.join('.'), percent=m.kind==='Ratio01'|| /shields\.faces|Ratio$|forceFeedback/.test(id);
 const entry={id,path:p,category:category(id),label:label(p),kind,repeated,unit:m.unit||'',precision:m.precision??1,
  description:f.comment||'',ratio:percent,optional:Boolean(f.options?.proto3_optional),
  ...(f.resolvedType instanceof protobuf.Enum?{enumValues:f.resolvedType.values}:{}),
  ...(m.zero_sentinel?{zeroUnknown:true}:{}),...(m.sentinel?{sentinel:m.sentinel}:{}),...(m.transform?{transform:m.transform}:{}),
  ...(m.deadband?{deadband:m.deadband}:{}),...(m.summarize?{summarize:m.summarize}:{}),
 };
 if(id==='vehicle.state.flight.instruments.speed'){entry.unit='m/s';delete entry.transform;entry.label='Geschwindigkeit';}
 if(kind==='gauge'){
  entry.ratio=id.startsWith('actor.vitals.')&&!id.endsWith('bodyTemperature');entry.unit=entry.ratio?'%':id.endsWith('gMeter')?'G':'°C'; delete entry.transform;
 }
 if(kind==='availability'){entry.unit='';entry.label=label(p);}
 if(id.endsWith('shields.level'))entry.label='Schilde gesamt';
 if(id==='vehicle.state.health'){entry.label='Schiffszustand';entry.ratio=true;entry.unit='%';}
 if(id.includes('bodyTemperature.'))entry.unit='°C';
 if(id.includes('gMeter.'))entry.unit='G';
 if(/(?:budget|used)Mb$/.test(id))entry.unit='MB';
 if(/TimeMs$/.test(id))entry.unit='ms';
 if(/bitsPerSecond(In|Out)$/.test(id))entry.unit='bit/s';
 if(id==='events.events.*.type')entry.description='Letzte Spielereignisse; die letzte Ereignisliste wird für drei Sekunden angezeigt.';
 if(id.endsWith('heartRate'))entry.unit='BPM';
 if(id.endsWith('uecBalance'))entry.unit='UEC';
 return entry;
}
walk(root.lookupType('sc.game.telemetry.v1.TelemetryStreamResponse'));
fields.unshift({id:'adaptive.health',path:[],label:'Gesundheit automatisch: Spieler / Schiff',category:'overview',kind:'adaptive',ratio:true,unit:'%',precision:0,description:'Wechselt je nach Besatzungsrolle zwischen Spieler- und Schiffsgesundheit.'});
const derived=[
 ['shield.front','Schilde vorne','shields','shieldFace',0],['shield.back','Schilde hinten','shields','shieldFace',1],
 ['shield.left','Schilde links','shields','shieldFace',2],['shield.right','Schilde rechts','shields','shieldFace',3],
 ['countermeasures.decoy','Täuschkörper gesamt','weapons','countermeasure',1],['countermeasures.noise','Störkörper gesamt','weapons','countermeasure',2],
 ['weapons.ready','Feuerbereite Waffen','weapons','readyCount'],['weapons.total','Waffenanzahl','weapons','weaponCount'],
 ['location.local','Aktueller Ort','location','localLocation'],['location.system','Sternensystem','location','systemLocation'],
 ['location.jurisdiction','Rechtsgebiet','location','jurisdiction'],['power.all','Alle Energiesysteme aktiv','ship','allPower'],
];
for(const [id,title,cat,extract,index]of derived)fields.push({id:'derived.'+id,label:title,path:[],category:cat,kind:extract==='allPower'?'bool':extract.includes('Location')||extract==='jurisdiction'?'string':'float',extract,index,unit:extract==='shieldFace'?'%':'',ratio:extract==='shieldFace',precision:0,description:'Aus dokumentierten Telemetriefeldern zusammengefasst.'});
const output={sdk:'5.0.4',version:'0.8.2-beta',categories,fields};
fs.writeFileSync(path.join(app,'catalog.json'),JSON.stringify(output,null,2));
const md=['# Verfügbare Instrumente – 0.8.2-beta','','Automatisch aus allen darstellbaren Datenfeldern des SDK 5.0.4 erstellt. Die Verfügbarkeit hängt vom Spielzustand und den aktivierten Telemetrieoptionen ab. Wiederholte Daten werden als beschriftete Listen dargestellt. Debugdaten benötigen „Game Telemetry Debug Info“. Keine Gegnerzahl ist im Schema enthalten.','',`**${fields.length} Instrumente in ${categories.length} Kategorien.**`,''];
md.push('Verlaufskurven sind für quantitative Einzelmesswerte zuschaltbar. Bei Herzfrequenz ist die Kurve standardmäßig aktiv. Zeitraum: letzte 60 Sekunden; ausschließlich im Arbeitsspeicher der Browserquelle.','');
for(const c of categories){const list=fields.filter(f=>f.category===c.id);if(!list.length)continue;md.push('## '+c.label,'','| Instrument | Datenfeld | Format | Verlauf |','|---|---|---|---|',...list.map(f=>`| ${f.label.replaceAll('|','/')} | \`${f.id}\` | ${f.kind}${f.repeated?' · Liste':''}${f.unit?' · '+f.unit:''} | ${canChart(f)?defaultHistory(f)?'Standard an':'Optional':'–'} |`),'');}
const generated=path.resolve(app,'../.cache/datenkatalog.md');fs.mkdirSync(path.dirname(generated),{recursive:true});fs.writeFileSync(generated,md.join('\n'));
console.log(JSON.stringify({instruments:fields.length,categories:categories.length,leaves:fields.filter(f=>!['gauge','availability','adaptive'].includes(f.kind)&&!f.extract).length,descriptions:fields.filter(f=>f.description).length}));
// Bind only SDK-declared sensor toggles; generated metadata stays outside Git.
const actionCatalog=JSON.parse(fs.readFileSync(path.join(app,'catalog.json'),'utf8'));
for(const f of actionCatalog.fields){const entry=byPath.get(f.id);const toggle=entry?.access?.Toggle;if(toggle){f.action=typeof toggle==='string'?toggle:toggle.action;f.actionInvert=typeof toggle==='object'&&!!toggle.invert;}}
fs.writeFileSync(path.join(app,'catalog.json'),JSON.stringify(actionCatalog,null,2));

