/**
 * Tiny sound engine for The Goal Race. Every sound is synthesised with the Web Audio API
 * (no audio files), and everything runs through one quiet master volume.
 * Browsers only allow audio after a click, so `enable()` is called from the sound toggle.
 */

const MASTER_VOLUME = 0.16;

class RaceSound {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private noise: AudioBuffer | null = null;
  enabled = false;

  enable() {
    if (!this.ctx) {
      const Ctx = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new Ctx();
      this.master = this.ctx.createGain();
      this.master.gain.value = MASTER_VOLUME;
      this.master.connect(this.ctx.destination);
      // One second of white noise, reused for knocks, steps and whooshes.
      this.noise = this.ctx.createBuffer(1, this.ctx.sampleRate, this.ctx.sampleRate);
      const data = this.noise.getChannelData(0);
      for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    }
    void this.ctx.resume();
    this.enabled = true;
  }

  disable() {
    this.enabled = false;
    void this.ctx?.suspend();
  }

  private ready() {
    return this.enabled && this.ctx && this.master && this.noise ? { ctx: this.ctx, out: this.master, noise: this.noise } : null;
  }

  /** A short filtered noise burst with an envelope. */
  private burst(opts: { dur: number; freq: number; q?: number; type?: BiquadFilterType; vol: number; pan?: number; at?: number; sweepTo?: number }) {
    const r = this.ready();
    if (!r) return;
    const t = r.ctx.currentTime + (opts.at ?? 0);
    const src = r.ctx.createBufferSource();
    src.buffer = r.noise;
    src.loop = true;
    const filter = r.ctx.createBiquadFilter();
    filter.type = opts.type ?? "bandpass";
    filter.frequency.setValueAtTime(opts.freq, t);
    if (opts.sweepTo) filter.frequency.exponentialRampToValueAtTime(opts.sweepTo, t + opts.dur);
    filter.Q.value = opts.q ?? 1;
    const gain = r.ctx.createGain();
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(opts.vol, t + Math.min(0.02, opts.dur / 4));
    gain.gain.exponentialRampToValueAtTime(0.0001, t + opts.dur);
    const panner = r.ctx.createStereoPanner();
    panner.pan.value = opts.pan ?? 0;
    src.connect(filter).connect(gain).connect(panner).connect(r.out);
    src.start(t, Math.random() * 0.5);
    src.stop(t + opts.dur + 0.05);
  }

  /** A soft sine/triangle tone, optionally gliding to another pitch. */
  private tone(opts: { freq: number; to?: number; dur: number; vol: number; type?: OscillatorType; at?: number }) {
    const r = this.ready();
    if (!r) return;
    const t = r.ctx.currentTime + (opts.at ?? 0);
    const osc = r.ctx.createOscillator();
    osc.type = opts.type ?? "sine";
    osc.frequency.setValueAtTime(opts.freq, t);
    if (opts.to) osc.frequency.exponentialRampToValueAtTime(opts.to, t + opts.dur);
    const gain = r.ctx.createGain();
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(opts.vol, t + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + opts.dur);
    osc.connect(gain).connect(r.out);
    osc.start(t);
    osc.stop(t + opts.dur + 0.05);
  }

  /** Slow breathing snore. */
  snore() {
    this.burst({ dur: 1.1, freq: 180, q: 2, type: "lowpass", vol: 0.35 });
    this.tone({ freq: 70, to: 55, dur: 1.0, vol: 0.12, type: "triangle" });
  }

  /** "Khat! Khat!": two wooden knocks on the door. */
  knock(soft = false) {
    const v = soft ? 0.5 : 0.9;
    for (const at of [0, 0.2]) {
      this.burst({ dur: 0.09, freq: 1100, q: 3, vol: v, at, pan: 0.25 });
      this.tone({ freq: 140, to: 90, dur: 0.12, vol: v * 0.5, type: "triangle", at });
    }
  }

  /** Door creaking open. */
  door() {
    this.tone({ freq: 220, to: 150, dur: 0.8, vol: 0.08, type: "sawtooth" });
    this.burst({ dur: 0.5, freq: 400, q: 6, vol: 0.2, sweepTo: 250 });
  }

  /** One footstep; `pan` follows the runner's position. */
  step(pan: number, light = false) {
    this.burst({ dur: 0.05, freq: light ? 900 : 520, q: 1.2, type: "lowpass", vol: light ? 0.18 : 0.32, pan });
  }

  /** Getting closer: a gentle two-note chime. */
  good() {
    this.tone({ freq: 660, dur: 0.25, vol: 0.18 });
    this.tone({ freq: 880, dur: 0.35, vol: 0.16, at: 0.12 });
  }

  /** Falling behind: a low, soft thud. */
  bad() {
    this.tone({ freq: 170, to: 100, dur: 0.35, vol: 0.22, type: "triangle" });
  }

  /** Success finds another gear. */
  whoosh() {
    this.burst({ dur: 0.6, freq: 400, q: 0.8, vol: 0.35, sweepTo: 2200, pan: 0.4 });
  }
}

/** One shared instance for the page. */
export const raceSound = new RaceSound();
