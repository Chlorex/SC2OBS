const ratio = value => Number.isFinite(value) ? Math.min(1, Math.max(0, value)) : null;
export class TelemetryState {
  constructor(clock = Date.now) { this.clock = clock; this.reset(); }
  reset() {
    this.previous = null; this.lastAt = 0; this.sequence = null; this.context = null;
    this.current = { shields: null, speed: null, health: null, enemies: null,
      healthLabel: 'GESUNDHEIT', pulses: { shields: 0, health: 0 }, mode: 'offline' };
  }
  consume(frame) {
    const now = this.clock();
    const sequence = frame.header?.sequence;
    if (sequence != null && sequence === this.sequence) return;
    const sequenceReset = sequence != null && this.sequence != null && BigInt(sequence) < BigInt(this.sequence);
    this.sequence = sequence;
    const actor = frame.actor;
    const situation = actor?.state;
    const vehicle = frame.vehicle?.state;
    const playing = frame.game?.state === 3;
    const pilot = playing && situation?.crewRole === 1 && vehicle?.type === 1;
    const vitals = actor?.vitals?.health;
    const playerHealth = vitals && vitals.max > 0 ? ratio(vitals.current / vitals.max) : null;
    const context = [pilot ? 'ship' : 'player', situation?.locomotion, situation?.crewRole,
      situation?.seatName, situation?.playerName, vehicle?.className, vehicle?.name].join('|');
    const lifeChange = frame.events?.events?.some(e => [1, 2, 3, 4, 5, 6].includes(e.type));
    const fresh = playing && actor;
    const next = {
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
    this.context = context; this.previous = next; this.current = next; this.lastAt = now;
  }
  snapshot() {
    if (!this.lastAt || this.clock() - this.lastAt >= 2000) {
      return { ...this.current, shields: null, speed: null, health: null, enemies: null,
        mode: 'offline', pulses: { shields: 0, health: 0 } };
    }
    return this.current;
  }
}
