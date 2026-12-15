class Round {
  static hintDuration = 4500;

  constructor(level, trip, carriedScore, now) {
    this.level = level;
    this.scene = route[level];
    this.targets = selectChanges(this.scene, trip);
    this.found = new Set();
    this.hints = 3;
    this.clue = null;
    this.misses = 0;
    this.combo = 0;
    this.startScore = carriedScore;
    this.score = carriedScore;
    this.remaining = this.scene.seconds * 1000;
    this.elapsed = 0;
    this.lastTick = now;
    this.lastHit = -Infinity;
    this.lastMiss = -Infinity;
    this.phase = 'playing';
  }

  get left() {
    return this.targets.length - this.found.size;
  }

  get comboTime() {
    return this.combo ? Math.max(0, 1 - (this.elapsed - this.lastHit) / 6500) : 0;
  }

  tick(now) {
    if (this.phase !== 'playing') return;
    const dt = now - this.lastTick;
    this.lastTick = now;
    this.elapsed += dt;
    this.spend(dt);
    if (this.clue && this.elapsed >= this.clue.until) this.clue = null;
  }

  spend(ms) {
    this.remaining = Math.max(0, this.remaining - ms);
    if (this.remaining === 0) this.phase = 'lost';
  }

  hint() {
    if (this.phase !== 'playing' || !this.hints || this.clue) return;
    const pending = this.targets.filter(t => !this.found.has(t));
    const target = pending[this.hints % pending.length];
    this.hints--;
    this.clue = { target, until: this.elapsed + Round.hintDuration };
    return this.clue;
  }

  resume(now) {
    this.lastTick = now;
    this.phase = 'playing';
  }

  inspect(x, y, tolerance, onStamp) {
    if (this.phase !== 'playing') return;
    const match = this.targets.find(t => Math.hypot(x - t.x, y - t.y) <= t.radius + tolerance);
    if (!match) {
      if (onStamp || this.elapsed - this.lastMiss < 450) return;
      this.lastMiss = this.elapsed;
      this.misses++;
      this.combo = 0;
      this.spend(5000);
      return { x, y, miss: true };
    }
    if (this.found.has(match)) return;
    this.found.add(match);
    this.combo = this.comboTime > 0 ? Math.min(3, this.combo + 1) : 1;
    this.lastHit = this.elapsed;
    const points = 100 * this.combo;
    this.score += points;
    if (this.clue?.target === match) this.clue = null;
    if (!this.left) {
      this.bonus = Math.ceil(this.remaining / 1000) * 2 + this.hints * 50;
      this.score += this.bonus;
      this.phase = 'won';
    }
    return { ...match, points };
  }
}
