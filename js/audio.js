// Musik dan efek suara orisinal, disintesis dengan Web Audio (tanpa file audio).
// Tidak menyentuh window/AudioContext/localStorage saat dimuat; semua mulai dari AUDIO.set(true).
const AUDIO = (() => {
  // Lagu: chords, melody = "not/durasi" dalam ketukan 1/8, "-" = diam. arp = indeks nada akor per 1/8, diulang.
  const THEMES = {
    title: { bpm: 76, lead: 'strings', arp: '0-1-2-1-',
      chords: 'G3,Bb3,D4/8 Eb3,G3,Bb3/8 Bb3,D4,F4/8 F3,A3,C4/8 C3,Eb3,G3/8 G3,Bb3,D4/8 Eb3,G3,Bb3/8 D3,F#3,A3/8',
      melody: 'D5/3 C5 Bb4/4 G4/2 Bb4/2 Eb5/4 D5/3 F5 D5/4 C5/6 A4/2 Eb5/3 D5 C5/2 G4/2 Bb4/4 D5/4 C5/3 Bb4 G4/4 A4/4 F#4/4' },
    map: { bpm: 104, lead: 'flute', arp: '012321',
      chords: 'D3,F#3,A3/6 C3,E3,G3/6 G3,B3,D4/6 D3,F#3,A3/6 B3,D4,F#4/6 G3,B3,D4/6 A3,C#4,E4/12',
      melody: 'F#5/2 E5 D5/3 E5/2 G5 E5/3 D5/2 B4 G4/2 B4 A4/6 B4/2 D5 F#5/2 D5 G5/3 F#5 E5 D5 E5/3 C#5/3 A4/2 B4 C#5/3' },
    ring: { bpm: 60, lead: 'bell', arp: '0---2---',
      chords: 'E3,G3,B3/8 C3,E3,B3/8 F3,A3,E4/8 B3,D#4,F#4/8 E3,G3,B3/8 A3,C4,E4/8 F3,A3,E4/8 B3,D#4,F#4/8',
      melody: '-/2 B5/2 F#5/4 E5/2 G5/2 B4/4 -/2 A5/2 E5/2 C5/2 D#5/8 -/2 G5/2 D5/4 C5/2 E5/2 G4/4 F5/3 E5 C5/4 B4/8' },
    cast: { bpm: 92, lead: 'reed', arp: '0-2-1-',
      chords: 'A3,C4,E4/6 E3,G#3,B3/6 F3,A3,C4/6 C3,E3,G3/6 D3,F3,A3/6 A3,C4,E4/6 E3,G#3,B3/6 A3,C4,E4/6',
      melody: 'E5/2 A5/2 G#5 A5 B5/3 G#5 E5/2 A5/2 F5/2 C5/2 E5/4 G5/2 F5 E5 D5/2 A4/2 C5/2 E5/2 A4/2 D5 C5 B4/2 G#4/2 A4/6' },
    journey: { bpm: 88, lead: 'flute', arp: '02132313',
      chords: 'F3,A3,C4/8 C3,E3,G3/8 D3,F3,A3/8 Bb3,D4,F4/8 F3,A3,C4/8 G3,Bb3,D4/8 Bb3,D4,F4/8 C3,E3,G3/8',
      melody: 'A4/3 C5 F5/4 E5/2 G5/2 C5/4 F5/2 A5/2 D5/4 D5/2 F5/2 Bb4/4 A4/2 C5/2 F5/4 G5/3 F5 D5/4 F5/2 D5/2 Bb4/2 D5/2 C5/8' },
    ancient: { bpm: 66, lead: 'reed', arp: '0--1--2-',
      chords: 'D3,F3,A3/8 G3,B3,D4/8 D3,F3,A3/8 C3,E3,G3/8 F3,A3,C4/8 C3,E3,G3/8 G3,B3,D4/8 A3,C4,E4/8',
      melody: 'D5/3 E5 F5/4 G5/2 D5/2 B4/4 A4/3 D5 F5/2 E5/2 C5/6 -/2 A5/3 G5 F5/2 C5/2 E5/4 G5/4 D5/3 C5 B4/2 G4/2 A4/6 -/2' },
    quiz: { bpm: 126, lead: 'harp', arp: '0-2-1-2-',
      chords: 'G3,B3,D4/8 E3,G3,B3/8 C3,E3,G3/8 D3,F#3,A3/8 G3,B3,D4/8 E3,G3,B3/8 C3,E3,G3/8 D3,F#3,A3/8',
      melody: 'G5 - B4 D5 G5 - F#5 - E5 - G4 B4 E5/2 -/2 E5 D5 C5 - E5 - G5 - F#5/2 D5/2 A4/2 -/2 B5 - G5 D5 B5 - A5 - G5 - E5 B4 G5/2 -/2 C5 D5 E5 G5 E5 - C5 - D5/2 F#5/2 D5/2 -/2' },
  };

  // Gelombang sederhana + lowpass + gema = rasa sampel SNES. hold: ditahan sepanjang not; tanpa hold = petik.
  const INST = {
    pad:     { wave: 'sawtooth', vol: 0.022, attack: 0.35, release: 0.3, cut: 700, hold: true },
    strings: { wave: 'sawtooth', vol: 0.06, attack: 0.09, release: 0.12, cut: 1700, hold: true, vibrato: 9 },
    flute:   { wave: 'triangle', vol: 0.13, attack: 0.05, release: 0.08, cut: 3000, hold: true, vibrato: 12 },
    reed:    { wave: 'square', vol: 0.045, attack: 0.04, release: 0.07, cut: 1500, hold: true, vibrato: 8 },
    bass:    { wave: 'triangle', vol: 0.13, attack: 0.02, release: 0.1, cut: 600, hold: true },
    harp:    { wave: 'triangle', vol: 0.08, attack: 0.005, release: 0.22, cut: 2600 },
    bell:    { wave: 'sine', vol: 0.1, attack: 0.005, release: 0.55, cut: 5000 },
    blip:    { wave: 'square', vol: 0.012, attack: 0.002, release: 0.015, cut: 1800 },
  };

  const SEMI = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  function freq(name) {
    const [, n, acc, oct] = /^([A-G])([#b]?)(\d)$/.exec(name);
    return 440 * 2 ** ((SEMI[n] + (acc === '#') - (acc === 'b') + 12 * oct - 57) / 12);
  }

  function compile({ bpm, lead, arp, chords, melody }) {
    const events = [];
    const parse = (str, add) => str.split(' ').reduce((at, tok) => {
      const [names, len = 1] = tok.split('/');
      if (names !== '-') add(at, +len, names.split(',').map(freq));
      return at + +len;
    }, 0);
    const length = parse(chords, (at, len, f) => {
      f.forEach((hz) => events.push({ at, len, hz, inst: 'pad' }));
      events.push({ at, len, hz: f[0] / 2, inst: 'bass' });
      for (let i = 0; i < len; i++) {
        const k = arp[i % arp.length];
        if (k !== '-') events.push({ at: at + i, len: 1, hz: f[k % 3] * (k > 2 ? 4 : 2), inst: 'harp', vol: 0.4 });
      }
    });
    parse(melody, (at, len, [hz]) => events.push({ at, len, hz, inst: lead }));
    events.sort((a, b) => a.at - b.at);
    return { events, length, step: 30 / bpm };
  }

  let ac, out, hiss;            // AudioContext, master, buffer derau
  let on = false, wanted = null, song = null;

  function tone(dest, inst, hz, at, dur, vol = 1) {
    const { wave, vol: base, attack, release, cut, hold, vibrato } = INST[inst];
    const osc = ac.createOscillator(), filter = ac.createBiquadFilter(), env = ac.createGain();
    const fade = at + (hold ? Math.max(attack, dur) : attack), end = fade + release * 6;
    osc.type = wave;
    osc.frequency.value = hz;
    filter.type = 'lowpass';
    filter.frequency.value = cut;
    env.gain.setValueAtTime(0, at);
    env.gain.linearRampToValueAtTime(base * vol, at + attack);
    env.gain.setTargetAtTime(0, fade, release);
    osc.connect(filter).connect(env).connect(dest);
    osc.start(at);
    osc.stop(end);
    if (vibrato && dur > 0.4) {
      const lfo = ac.createOscillator(), depth = ac.createGain();
      lfo.frequency.value = 5.5;
      depth.gain.setValueAtTime(0, at + 0.2);
      depth.gain.linearRampToValueAtTime(vibrato, at + 0.5);
      lfo.connect(depth).connect(osc.detune);
      lfo.start(at);
      lfo.stop(end);
    }
  }

  function swish(at, dur, from, to, vol) {
    const src = ac.createBufferSource(), filter = ac.createBiquadFilter(), env = ac.createGain();
    src.buffer = hiss;
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(from, at);
    filter.frequency.exponentialRampToValueAtTime(to, at + dur);
    env.gain.setValueAtTime(0, at);
    env.gain.linearRampToValueAtTime(vol, at + dur * 0.2);
    env.gain.linearRampToValueAtTime(0, at + dur);
    src.connect(filter).connect(env).connect(out);
    src.start(at);
    src.stop(at + dur);
  }

  const run = (notes, inst, at, gap, vol) => notes.split(' ').forEach((n, i) => tone(out, inst, freq(n), at + i * gap, gap, vol));
  const SFX = {
    page: (at) => swish(at, 0.16, 900, 3200, 0.09),
    button: (at) => run('E5 A5', 'harp', at, 0.05, 0.9),
    blip: (at) => tone(out, 'blip', 520, at, 0.02),
    shatter: (at) => { swish(at, 0.7, 5000, 300, 0.22); run('F6 C#6 G5 D5 G#4 C#4', 'bell', at, 0.07, 0.8); tone(out, 'bass', 55, at, 0.4, 1.4); },
    restore: (at) => { swish(at, 0.6, 400, 4000, 0.06); run('E4 B4 E5 G#5 B5 E6', 'bell', at, 0.09, 0.7); },
    correct: (at) => run('D5 F#5 A5 D6', 'harp', at, 0.08, 1.3),
    wrong: (at) => run('Eb4 A3', 'reed', at, 0.16, 1),
  };

  let level = 1; // 0..1, diatur slider suara
  function init() {
    ac = new AudioContext();
    out = ac.createGain();
    out.gain.value = 0.55 * level;
    const limiter = ac.createDynamicsCompressor();
    out.connect(limiter).connect(ac.destination);
    const echo = ac.createDelay(1), damp = ac.createBiquadFilter(), feedback = ac.createGain();
    echo.delayTime.value = 0.24;
    damp.type = 'lowpass';
    damp.frequency.value = 1800;
    feedback.gain.value = 0.3;
    out.connect(echo).connect(damp).connect(feedback).connect(echo);
    feedback.connect(limiter);
    hiss = ac.createBuffer(1, ac.sampleRate, ac.sampleRate);
    const data = hiss.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    setInterval(tick, 100);
  }

  function play(name) {
    if (song && song.name === name) return;
    const now = ac.currentTime;
    if (song) {
      const { bus } = song;
      bus.gain.setTargetAtTime(0, now, 0.25);
      setTimeout(() => bus.disconnect(), 2500);
    }
    const bus = ac.createGain();
    bus.connect(out);
    song = { name, bus, ...(THEMES[name].score ??= compile(THEMES[name])), i: 0, start: now + 0.3 };
  }

  // Jadwalkan not 0,4 detik ke depan; jam audio yang menjaga tempo, bukan timer.
  function tick() {
    if (!song || ac.state !== 'running') return;
    for (;;) {
      const e = song.events[song.i], at = song.start + e.at * song.step;
      if (at > ac.currentTime + 0.4) return;
      if (at >= ac.currentTime) tone(song.bus, e.inst, e.hz, at, e.len * song.step * 0.92, e.vol);
      if (++song.i === song.events.length) { song.i = 0; song.start += song.length * song.step; }
    }
  }

  return {
    themes: Object.keys(THEMES),
    effects: Object.keys(SFX),
    theme(name) { wanted = name; if (on && ac) play(name); },
    volume(v) { level = v; if (out) out.gain.value = 0.55 * level; },
    sfx(name) { if (on && ac && ac.state === 'running') SFX[name](ac.currentTime + 0.01); },
    // Panggil set(true) dari dalam klik/keydown: browser menolak suara tanpa gestur pengguna.
    set(value) {
      on = value;
      if (!on) return ac && ac.suspend();
      if (!ac) init();
      if (wanted) play(wanted);
      ac.resume().catch(() => {});
    },
    hidden(value) { if (on && ac) (value ? ac.suspend() : ac.resume()).catch(() => {}); },
  };
})();
