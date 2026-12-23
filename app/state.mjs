import {situation as overlaySituation} from './public/overlay-policy.js';
import { instrumentValues } from './catalog.mjs';
const ratio = value => Number.isFinite(value) ? Math.min(1, Math.max(0, value)) : null;
export class TelemetryState {
  constructor(clock = Date.now) { this.clock = clock; this.reset(); }
  reset() {
    this.historyEpoch=(this.historyEpoch||0)+1;this.historyContext=null;
    this.previous = null; this.lastAt = 0; this.sequence = null; this.context = null;
    this.contract = null; this.revision = null; this.lastEvents = null; this.eventUntil = 0;
    this.current = { shields: null, speed: null, health: null, enemies: null,
      healthLabel: 'GESUNDHEIT', pulses: { shields: 0, health: 0 }, mode: 'offline', values: {} };
  }
  consume(frame) {
    const now = this.clock();
    const sequence = frame.header?.sequence;
    if (sequence != null && sequence === this.sequence) return;
    const sequenceReset = sequence != null && this.sequence != null && BigInt(sequence) < BigInt(this.sequence);
    this.sequence = sequence;
    const actor = frame.actor;
    const situation = actor?.state;
    const contract=situation?.trackedContract;
    if(contract){
      if(contract.revision!==this.revision){this.contract=null;this.revision=contract.revision;}
      if(contract.details)this.contract=contract.details;
      else if(this.contract)contract.details=this.contract;
    }else{this.contract=null;this.revision=null;}
    if(frame.events?.events?.length){this.lastEvents=frame.events;this.eventUntil=now+3000;}
    const vehicle = frame.vehicle?.state;
    const playing = frame.game?.state === 3;
    const pilot = playing && situation?.crewRole === 1 && vehicle?.type === 1;
    const vitals = actor?.vitals?.health;
    const playerHealth = vitals && vitals.max > 0 ? ratio(vitals.current / vitals.max) : null;
    const context = [pilot ? 'ship' : 'player', situation?.locomotion, situation?.crewRole,
      situation?.seatName, situation?.playerName, vehicle?.className, vehicle?.name].join('|');
    const lifeChange = frame.events?.events?.some(e => [1, 2, 3, 4, 5, 6].includes(e.type));
    const historyContext=[pilot?'ship':'player',situation?.crewRole,situation?.seatName,situation?.playerName,vehicle?.className,vehicle?.name].join('|');
    if(this.historyContext!==historyContext||lifeChange||sequenceReset||now-this.lastAt>=2000)this.historyEpoch++;
    this.historyContext=historyContext;
    const fresh = playing && actor;
    const next = {
      sampleAt:now,historyEpoch:this.historyEpoch,
      overlayContext:{menuOpen:frame.game?.menuOpen===true||frame.game?.state===1,situation:overlaySituation(frame),role:playing&&situation?.locomotion===3?({1:'pilot',2:'turret',3:'crew'}[situation?.crewRole]||null):null},
      shields: fresh && vehicle?.shields ? ratio(vehicle.shields.level) : null,
      speed: fresh && vehicle?.flight?.instruments && Number.isFinite(vehicle.flight.instruments.speed)
        ? Math.max(0, vehicle.flight.instruments.speed) : null,
      health: fresh ? (pilot ? ratio(vehicle.health) : playerHealth) : null,
      healthLabel: pilot ? 'SCHIFFSZUSTAND' : 'SPIELERGESUNDHEIT',
      // No mission-text pattern is verified against the live game yet. Never invent a count.
      enemies: null,
      mode: fresh ? (pilot ? 'ship' : 'fps') : 'offline',
      pulses: { ...this.current.pulses },
    };
    const comparable = this.previous && this.context === context && !lifeChange && !sequenceReset
      && now - this.lastAt < 2000;
    for (const key of ['shields', 'health']) {
      if (comparable && next[key] != null && this.previous[key] != null
          && next[key] < this.previous[key] - 0.0001 && now - next.pulses[key] >= 350) {
        next.pulses[key] = now;
      }
    }
    if (!comparable) next.pulses = { shields: 0, health: 0 };
    const displayFrame={...frame,events:now<this.eventUntil?this.lastEvents:frame.events};
    next.values=instrumentValues(displayFrame,next);
    for(const [id,value] of Object.entries(next.values)){
      if(!/^(adaptive\.health|vehicle\.state\.health|vehicle\.state\.shields\.level|derived\.shield\.(front|back|left|right)|actor\.vitals\.health(?:\.current)?)$/.test(id))continue;
      const old=this.current.values?.[id];
      value.pulse=comparable?(old?.pulse||0):0;
      if(comparable&&Number.isFinite(value.number)&&Number.isFinite(old?.number)&&value.number<old.number-0.0001&&now-value.pulse>=350)value.pulse=now;
    }
    this.context = context; this.previous = next; this.current = next; this.lastAt = now;
  }
  snapshot() {
    if (!this.lastAt || this.clock() - this.lastAt >= 2000) {
      return { ...this.current, shields: null, speed: null, health: null, enemies: null,
        overlayContext:null,mode: 'offline', pulses: { shields: 0, health: 0 }, values: {} };
    }
    return this.current;
  }
}
