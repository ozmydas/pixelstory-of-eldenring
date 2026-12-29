// node test/check-audio.js — mainkan semua tema (2 putaran) dan efek dengan AudioContext palsu.
const assert = require('assert');
const fs = require('fs');

let ac, tick, tones = 0;
const num = (...v) => v.forEach((x) => assert(Number.isFinite(x), `nilai audio tidak valid: ${x}`));
const param = () => ({ set value(v) { num(v); }, setValueAtTime: num, linearRampToValueAtTime: num, setTargetAtTime: num,
  exponentialRampToValueAtTime(v, at) { num(v, at); assert(v > 0); } });
const node = () => ({ gain: param(), frequency: param(), detune: param(), delayTime: param(), connect: (n) => n, disconnect() {},
  start(at) { num(at); assert(at >= ac.currentTime, 'dijadwalkan di masa lalu'); this.at = at; tones++; },
  stop(at) { num(at); assert(at > this.at); } });
class AudioContext {
  constructor() {
    ac = this;
    Object.assign(this, { currentTime: 0, state: 'suspended', sampleRate: 8000, destination: node() });
    for (const k of ['Gain', 'Oscillator', 'BiquadFilter', 'BufferSource', 'Delay', 'DynamicsCompressor']) this['create' + k] = node;
  }
  createBuffer(_, n) { return { getChannelData: () => new Float32Array(n) }; }
  async resume() { this.state = 'running'; }
  async suspend() { this.state = 'suspended'; }
}
const AUDIO = new Function('AudioContext', 'setInterval', 'setTimeout',
  fs.readFileSync(__dirname + '/../js/audio.js', 'utf8') + '\nreturn AUDIO;')(AudioContext, (f) => { tick = f; }, (f) => f());

AUDIO.theme('title');
AUDIO.sfx('page');
assert(!ac, 'harus diam sebelum dinyalakan');
AUDIO.set(true);
for (const name of AUDIO.themes) {
  AUDIO.theme(name);
  tones = 0;
  for (let i = 0; i < 1000; i++) { ac.currentTime += 0.1; tick(); }
  assert(tones > 150, `${name}: hanya ${tones} not`);
}
for (const name of AUDIO.effects) { tones = 0; AUDIO.sfx(name); assert(tones, name); }
for (const quiet of [() => AUDIO.hidden(true), () => AUDIO.set(false)]) {
  quiet();
  tones = 0;
  tick(); AUDIO.sfx('page');
  assert.strictEqual(tones, 0);
}
// Panjang melodi harus sama dengan panjang akor supaya putaran tidak bergeser.
const src = fs.readFileSync(__dirname + '/../js/audio.js', 'utf8');
const len = (s) => s.split(' ').reduce((a, tok) => a + +(tok.split('/')[1] || 1), 0);
for (const [, chords, melody] of src.matchAll(/chords: '([^']+)',\s+melody: '([^']+)'/g)) assert.strictEqual(len(melody), len(chords), melody);
console.log('OK');
