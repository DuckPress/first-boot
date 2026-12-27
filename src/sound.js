// Every sound is made here from noise and simple waves, so the game needs no sound files.
import { newSong } from './songs.js';

const SECONDS = 2; // of noise, played round and round

export function createSound(prefs) {
  let ctx = null; let main; let fx; let air; let music; let room; let hiss; let fanTone; let fanAir; let hum; let rainAir;
  const now = () => ctx.currentTime;
  const ease = (param, value, time = 0.4) => param.setTargetAtTime(value, now(), time);
  const gain = (to, value = 0) => { const g = ctx.createGain(); g.gain.value = value; g.connect(to); return g; };
  const filter = (to, type, freq, q = 0.7) => { const f = ctx.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q; f.connect(to); return f; };
  function source(to, loop) { const s = ctx.createBufferSource(); s.buffer = hiss; s.loop = loop; s.connect(to); return s; }

  // Browsers only allow sound after a click or a key press, so this runs on the first one.
  function start() {
    if (ctx) { if (ctx.state === 'suspended' && !document.hidden) ctx.resume(); return; }
    try { ctx = new AudioContext(); } catch { return; } // no sound on this device
    hiss = ctx.createBuffer(1, ctx.sampleRate * SECONDS, ctx.sampleRate);
    const data = hiss.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    const limit = ctx.createDynamicsCompressor(); limit.threshold.value = -10; limit.ratio.value = 12; limit.attack.value = 0.002; limit.connect(ctx.destination); // nothing distorts, however much happens at once
    main = gain(limit); fx = gain(main, 1); air = gain(main, 1); music = gain(main);
    // The songs ring in a warm room: noise that dies away, with the sharp edge taken off.
    const echo = ctx.createBuffer(2, ctx.sampleRate * 2.4, ctx.sampleRate);
    for (const side of [0, 1]) { const d = echo.getChannelData(side); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length) ** 3; }
    room = gain(music, 0.6); const wet = ctx.createConvolver(); wet.buffer = echo; wet.connect(gain(music, 0.35)); room.connect(filter(wet, 'lowpass', 1800));
    // A running PC: rushing air, and the hum of the blades under it.
    fanAir = gain(air); fanTone = filter(fanAir, 'bandpass', 500, 0.6); source(fanTone, true).start();
    const low = filter(gain(fanAir, 0.22), 'lowpass', 420);
    hum = [1, 2.01].map((n) => { const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = 80 * n; o.connect(low); o.start(); return [o, n]; });
    rainAir = gain(air); source(filter(filter(rainAir, 'highpass', 700), 'lowpass', 4200), true).start(0, 1);
    apply();
    setInterval(tune, 400);
  }
  function apply() {
    if (!ctx) return;
    ease(main.gain, prefs.sound ? 1 : 0, 0.05);
    for (const g of [fx, air]) ease(g.gain, prefs.volume ** 1.5, 0.05);
    ease(music.gain, prefs.music ? 0.5 * prefs.tunes ** 1.5 : 0, 0.3);
  }
  document.addEventListener('visibilitychange', () => { if (document.hidden) ctx?.suspend(); else ctx?.resume(); });

  // ---------- Building blocks ----------
  const ready = () => ctx && prefs.sound;
  function tone(freq, ms, { type = 'sine', at = 0, loud = 0.1, to = freq, rise = 0.003, out = fx } = {}) {
    if (!ready()) return;
    const t = now() + at; const end = t + ms / 1000; const o = ctx.createOscillator(); const g = gain(out);
    o.type = type; o.frequency.setValueAtTime(freq, t); o.frequency.exponentialRampToValueAtTime(to, end);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(loud, t + rise); g.gain.exponentialRampToValueAtTime(0.0001, end);
    o.connect(g); o.start(t); o.stop(end); o.onended = () => g.disconnect();
  }
  function puff(freq, ms, { type = 'bandpass', at = 0, loud = 0.2, to = freq, q = 1, rise = 0.002 } = {}) {
    if (!ready()) return;
    const t = now() + at; const end = t + ms / 1000; const g = gain(fx); const f = filter(g, type, freq, q);
    f.frequency.setValueAtTime(freq, t); f.frequency.exponentialRampToValueAtTime(to, end);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(loud * 3, t + rise); g.gain.exponentialRampToValueAtTime(0.0001, end); // filters swallow most of the noise
    const s = source(f, false); s.start(t, Math.random() * (SECONDS - 1)); s.stop(end); s.onended = () => g.disconnect();
  }
  const strike = (f, at, loud) => [[1, 1100, 1], [2.76, 620, 0.5], [5.4, 260, 0.3]].forEach(([n, ms, k]) => tone(f * n, ms, { at, loud: loud * k }));
  const bubbles = (n, low, high) => { for (let i = 0; i < n; i++) { const f = low + Math.random() * (high - low); tone(f, 70 + Math.random() * 60, { at: i * 0.09 + Math.random() * 0.05, loud: 0.09, to: f * 1.7, rise: 0.012 }); } };
  // Hard floors click, wooden ones thud.
  const HEELS = { boards: [170, 900], lino: [240, 1500], concrete: [260, 2400], oak: [210, 1300] };

  const play = {
    // A wordless voice. Everyone has a pitch of their own, and long stories take longer.
    chat(name = '', length = 40) {
      let h = 7; for (const c of name) h = (h * 31 + c.charCodeAt(0)) % 997;
      const base = 115 + (h % 12) * 13; const n = Math.min(16, 3 + Math.round(length / 14));
      for (let i = 0; i < n; i++) { const f = base * (0.88 + Math.random() * 0.34); tone(f, 95, { type: 'triangle', at: i * 0.115 + Math.random() * 0.02, loud: 0.06, to: f * (i === n - 1 ? 0.8 : 0.94 + Math.random() * 0.14), rise: 0.015 }); }
    },
    ratchet() { puff(3400 + Math.random() * 500, 24, { loud: 0.16, q: 2 }); },
    screw() { puff(1700, 45, { loud: 0.24, q: 2 }); tone(190, 70, { loud: 0.14, to: 110 }); },
    part() { puff(2600, 70, { loud: 0.09, to: 1500 }); puff(340, 130, { type: 'lowpass', at: 0.05, loud: 0.5 }); },
    slot() { puff(420, 110, { type: 'lowpass', loud: 0.55 }); puff(2300, 28, { at: 0.09, loud: 0.3, q: 3 }); tone(240, 60, { at: 0.09, loud: 0.1, to: 150 }); },
    creak() { tone(150, 260, { loud: 0.12, type: 'triangle', to: 96 }); puff(700, 240, { loud: 0.16, q: 5, to: 420 }); puff(2300, 28, { at: 0.2, loud: 0.2, q: 3 }); },
    cable() { puff(1500, 22, { loud: 0.22, q: 3 }); puff(2700, 20, { at: 0.07, loud: 0.26, q: 4 }); },
    dust() { puff(3600, 420, { type: 'highpass', loud: 0.07, rise: 0.05 }); },
    tie() { for (let i = 0; i < 8; i++) puff(1900 + i * 190, 13, { at: i * 0.026, loud: 0.15, q: 5 }); },
    pick() { puff(900, 60, { loud: 0.14, to: 1500 }); }, route() { puff(700, 200, { type: 'lowpass', loud: 0.3, rise: 0.05, to: 1400 }); puff(1500, 22, { at: 0.17, loud: 0.2, q: 3 }); }, untie() { puff(3000, 26, { loud: 0.3, q: 3 }); },
    front() { puff(900, 60, { loud: 0.24, q: 2 }); puff(300, 120, { type: 'lowpass', at: 0.05, loud: 0.5 }); puff(2100, 24, { at: 0.09, loud: 0.2, q: 3 }); },
    end() { puff(1200, 40, { loud: 0.18, q: 3 }); }, join() { puff(600, 90, { type: 'lowpass', loud: 0.4 }); puff(2200, 26, { at: 0.08, loud: 0.3, q: 4 }); },
    fill() { bubbles(6, 170, 330); }, drain() { bubbles(9, 110, 240); puff(700, 700, { loud: 0.05, rise: 0.1, to: 350 }); },
    gurgle() { bubbles(14, 90, 210); },
    paste() { puff(650, 220, { type: 'lowpass', loud: 0.28, rise: 0.06, to: 260 }); },
    tape() { puff(2100, 520, { loud: 0.2, to: 3600, q: 2 }); },
    wire() { puff(900, 60, { loud: 0.12, to: 1500 }); }, plug() { puff(1500, 22, { loud: 0.22, q: 3 }); puff(520, 80, { type: 'lowpass', at: 0.03, loud: 0.4 }); }, pull() { puff(2400, 30, { loud: 0.18, q: 3, to: 1200 }); },
    page() { puff(1500, 190, { loud: 0.13, to: 4200, rise: 0.05 }); },
    good() { [523, 659, 784].forEach((f, i) => tone(f, 420, { at: i * 0.1, loud: 0.075, type: 'triangle' })); },
    bad() { tone(196, 300, { loud: 0.12, type: 'triangle' }); tone(147, 520, { at: 0.17, loud: 0.12, type: 'triangle' }); },
    cash() { puff(2200, 40, { loud: 0.25, q: 2 }); puff(500, 90, { type: 'lowpass', at: 0.05, loud: 0.4 }); strike(1870, 0.13, 0.07); strike(2350, 0.2, 0.05); },
    bell() { strike(1240, 0, 0.09); strike(1240, 0.17, 0.055); strike(1310, 0.33, 0.03); },
    knock() { for (const at of [0, 0.17, 0.34]) { puff(260, 90, { type: 'lowpass', at, loud: 0.9 }); tone(150, 80, { at, loud: 0.16, to: 90 }); } },
    // One key of a keyboard, going down or coming back up. `v` is its voice, from keyboards.js, and `long` is for keys that stand on a wire.
    key(v, long = false, up = false) {
      const f = v.hz * (0.94 + Math.random() * 0.12) * (long ? 0.72 : 1) * (up ? 1.45 : 1); const loud = (0.05 + (v.loud / 100) ** 1.5 * 0.55) * (up ? 0.42 : 1); const soft = v.soft ? 0.35 : 1;
      puff(f * 2.2, 20 + (100 - v.pitch) * 0.35, { loud, q: 1.1, to: f * 1.4 }); tone(f, 38 + (100 - v.pitch) * 0.5, { loud: loud * 0.42, to: f * 0.72, type: 'triangle', rise: 0.001 }); // the bottom, and the body under it
      if (!v.soft) puff(2200 + v.pitch * 32, 9, { loud: loud * 0.35 * (0.4 + v.pitch / 100), q: 1.6 });
      if (v.kind === 'click') { puff(5200, 7, { loud: 0.2, q: 3, at: up ? 0 : 0.002 }); tone(4100, 14, { loud: 0.035, rise: 0.001 }); } else if (v.kind === 'bump' && !up) puff(1300, 10, { loud: 0.06 * soft, q: 2 });
      if (v.scratch) puff(6200, 34, { type: 'highpass', loud: 0.012 + v.scratch * 0.001, rise: 0.012 });
      if (v.ping > 6) tone(2650 + Math.random() * 500, 190 + v.ping * 5, { at: 0.006, loud: v.ping * 0.0009 });
      if (v.hollow > 8) { tone(f * 0.52, 120, { at: 0.008, loud: v.hollow * 0.0022 }); puff(f * 1.1, 90, { type: 'lowpass', at: 0.012, loud: v.hollow * 0.003 }); }
      if (long && v.rattle) for (let i = 0; i < 3; i++) puff(1700 + Math.random() * 1500, 9, { at: 0.012 + i * 0.013 + Math.random() * 0.006, loud: 0.13, q: 3 });
    },
    // A few notes on a customer's PC. Plain sound hisses, better cards less and less, and a dead one only crackles.
    notes({ state, rate }) {
      const tune = [523, 659, 784, 659, 1047];
      if (state === 'ok') { tune.forEach((f, i) => tone(f, 420, { at: i * 0.22, loud: 0.09, type: 'triangle' })); const h = { 90: 0.02, 100: 0.009, 112: 0.003 }[rate]; if (h) puff(4200, 1500, { type: 'highpass', loud: h, rise: 0.03 }); }
      if (state === 'dead') for (let i = 0; i < 26; i++) { const at = i * 0.05 + Math.random() * 0.03; puff(900 + Math.random() * 3500, 12 + Math.random() * 25, { at, loud: 0.1 + Math.random() * 0.12, q: 2 }); if (i % 5 === 0) tone(tune[i / 5 | 0] * 0.5, 60, { at, loud: 0.04, type: 'square' }); }
    },
    tap() { puff(2400, 14, { loud: 0.12, q: 2 }); },
    click() { puff(1300, 24, { loud: 0.4, q: 2 }); tone(140, 50, { loud: 0.12, to: 90 }); },
    beep(step = 0) { tone(880 + step * 70, 70, { type: 'square', loud: 0.05 }); },
    step(floor) { const [low, heel] = HEELS[floor] || HEELS.boards; const k = 0.85 + Math.random() * 0.3; puff(low * k, 95, { type: 'lowpass', loud: 0.42 }); puff(heel * k, 22, { loud: 0.05, q: 1.5 }); },
    pavement() { this.step('concrete'); },
    hammer() { for (const at of [0, 0.22, 0.44]) { puff(900, 45, { at, loud: 0.35, q: 1.5 }); tone(260, 90, { at, loud: 0.12, to: 180 }); } },
  };

  // ---------- Sounds that go on ----------
  // `level` is in dB, as the test screen shows it. A quiet PC is a whisper and a loud one fills the room. 0 is off.
  function fans(level, near = 1) {
    if (!ctx) return;
    const k = level ? Math.min(1, Math.max(0, (level - 24) / 20)) : 0;
    ease(fanAir.gain, level ? (0.012 + 0.2 * k * k) * near : 0, level ? 0.7 : 0.35);
    ease(fanTone.frequency, 380 + 900 * k, 0.7);
    for (const [o, n] of hum) ease(o.frequency, (level ? 62 + 95 * k : 30) * n, 0.8);
  }
  function rain(on) { if (ctx) ease(rainAir.gain, on ? 0.045 : 0, 1.2); }

  // ---------- Music ----------
  // Three stations are four slow chords each, with a few loose notes picked at random over the top. The fourth makes up whole songs. Planned a little ahead, so a busy moment cannot trip it.
  const STATIONS = [
    { name: 'Slow afternoon', about: 'For tightening screws to.', art: ['#e2683c', '#ffc83d'], bar: 4.2, often: 0.3, chords: [[50, 57, 60, 64, 65], [43, 55, 59, 62, 64], [48, 55, 59, 62, 64], [45, 55, 60, 64, 67]], scale: [72, 74, 76, 79, 81, 84] },
    { name: 'Night shift', about: 'One lamp on. Everyone else asleep.', art: ['#1d2b4a', '#7a6be0'], bar: 5.6, often: 0.2, chords: [[45, 52, 57, 60, 64], [41, 53, 57, 60, 64], [48, 55, 60, 64, 67], [43, 50, 55, 59, 62]], scale: [69, 72, 74, 76, 79] },
    { name: 'Saturday rush', about: 'Three jobs due and the kettle on.', art: ['#1f5f63', '#7ff0d0'], bar: 2.6, often: 0.45, chords: [[48, 55, 60, 64], [45, 52, 60, 64], [41, 53, 57, 60], [43, 55, 59, 62]], scale: [72, 74, 76, 79, 81, 84, 86] },
    { name: 'Quiet songs', about: 'Never the same one twice.', art: ['#c98a5b', '#8fb8a0'], songs: true },
  ];
  // What a note is made of: how high above it, how loud, and how much of its length. `rise` is how softly it starts.
  const VOICES = {
    piano: { rise: 0.006, loud: 0.075, made: [[1, 1, 1], [2, 0.3, 0.7], [3, 0.1, 0.4], [4, 0.04, 0.25]] },
    guitar: { rise: 0.004, loud: 0.07, made: [[1, 1, 0.9], [2, 0.42, 0.5], [3, 0.2, 0.3], [5, 0.05, 0.15]] },
    chime: { rise: 0.004, loud: 0.06, made: [[1, 1, 1.3], [4, 0.14, 0.35], [6.3, 0.03, 0.1]] },
    flute: { rise: 0.09, loud: 0.05, made: [[1, 1, 1.1], [2, 0.12, 1], [3, 0.04, 0.8]] },
  };
  let song = null; let played = 0;
  // Plays the next bar of the song, and says how long it takes. A finished song makes way for a new one.
  function sing(at) {
    if (!song || played >= song.bars.length) { song = newSong(); played = 0; }
    for (const n of song.bars[played++]) { const v = VOICES[n.voice]; for (const [up, loud, part] of v.made) tone(pitch(n.note) * up, (n.long * part + 0.9 * part) * 1000, { at: at + n.at, loud: v.loud * n.loud * loud, rise: v.rise, out: room }); }
    return song.bar;
  }
  let next = 0; let bar = 0;
  const pitch = (n) => 440 * 2 ** ((n - 69) / 12);
  function tune() {
    if (!ready() || !prefs.music || ctx.state !== 'running') { next = 0; return; }
    if (next < now()) next = now() + 0.2;
    if (next > now() + 1) return;
    const at = next - now(); const station = STATIONS[prefs.station % STATIONS.length];
    if (station.songs) { next += sing(at); return; }
    const { chords: CHORDS, scale: SCALE, bar: BAR, often } = station;
    CHORDS[bar % 4].forEach((n, i) => { for (const off of [0.998, 1.002]) tone(pitch(n) * off, BAR * 1150, { type: i ? 'triangle' : 'sine', at: at + i * 0.05, loud: i ? 0.017 : 0.05, rise: 0.5, out: music }); });
    if (bar % 8 > 1) for (let beat = 0; beat < 8; beat++) if (Math.random() < often) tone(pitch(SCALE[Math.floor(Math.random() * SCALE.length)]), 1300, { at: at + (beat * BAR) / 8, loud: 0.028, rise: 0.012, out: music });
    next += BAR; bar++;
  }

  return { stations: STATIONS, start, apply, play, fans, rain, get on() { return !!ctx; } };
}
