// All sound is generated here with WebAudio. No audio files. Melodies are original.
let actx, muted = false;
try { muted = localStorage.getItem('nb-mute') === '1'; } catch (e) {}
const ctx = () => (actx = actx || new (window.AudioContext || window.webkitAudioContext)());

function beep(f, ms = 90, type = 'sine', vol = 0.05, delay = 0) {
  if (muted) return;
  try {
    const c = ctx(); if (c.state === 'suspended') c.resume();
    const o = c.createOscillator(), g = c.createGain(), t = c.currentTime + delay;
    o.type = type; o.frequency.value = f;
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + ms / 1000);
    o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + ms / 1000);
  } catch (e) {}
}
const sfx = {
  buy: () => beep(660, 70), event: () => { beep(330, 120, 'triangle'); beep(262, 160, 'triangle', .05, .12); },
  broke: () => beep(160, 120, 'square', .03), end: () => { beep(523, 120); beep(659, 120, 'sine', .05, .13); beep(784, 220, 'sine', .05, .26); },
  knock: () => [0, .2, .4].forEach(d => beep(110, 70, 'square', .06, d)),
};

function setMuted(m) {
  muted = m;
  try { localStorage.setItem('nb-mute', m ? '1' : '0'); } catch (e) {}
  music.applyMute();
  if (!m) { if (actx) actx.resume(); beep(660, 70); }
}

const music = (() => {
  const mtof = m => 440 * Math.pow(2, (m - 69) / 12);
  // [freq multiplier, level, decay (x note length), oscillator type]
  const TIMBRES = {
    box:    [[1, 1, 1, 'sine'], [2, .28, .55, 'sine'], [3, .1, .3, 'sine']],
    cel:    [[1, 1, 1, 'sine'], [2, .4, .5, 'sine'], [4, .08, .2, 'sine']],
    lead:   [[1, 1, 1, 'triangle'], [2, .2, .4, 'sine']],
    pluck:  [[1, 1, 1, 'triangle']],
    hollow: [[1, 1, 1, 'sine'], [1.006, .6, 1, 'sine']],
  };
  const _ = null;
  // melody: one array of 8 eighth-note steps per bar. bass: one root per bar.
  const TRACKS = {
    title: { bpm: 128, vol: .035, lead: 'cel', len: .55, bassT: 'pluck', bassSteps: [0, 4], bassLen: .4,
      bass: [48, 45, 41, 43],
      melody: [[76, _, 79, 76, 74, _, 72, _], [69, 72, 76, _, 74, 72, 69, _], [77, _, 81, 77, 76, _, 72, _], [74, 76, 79, _, 79, 76, 74, 71]] },
    shop: { bpm: 150, vol: .026, lead: 'lead', len: .28, bassT: 'pluck', bassSteps: [0, 2, 4, 6], bassLen: .2,
      bass: [43, 40, 48, 50],
      melody: [[79, _, 74, 79, 83, _, 79, _], [76, _, 71, 76, 79, _, 76, _], [72, 76, 79, 76, 72, _, 67, _], [74, 78, 81, 78, 74, _, 69, 71]] },
    minor: { bpm: 66, vol: .05, lead: 'box', len: 1.8, bassT: 'pluck', bassSteps: [0], bassLen: 2.5, echo: true,
      bass: [45, 41, 38, 40],
      melody: [[76, _, 72, _, 69, _, 64, _], [77, _, 72, _, 69, _, 65, _], [74, _, 69, _, 65, _, 62, _], [71, _, 76, _, 80, _, 76, _]] },
    major: { bpm: 80, vol: .05, lead: 'box', len: 1.4, bassT: 'pluck', bassSteps: [0], bassLen: 2, echo: true,
      bass: [48, 43, 45, 41],
      melody: [[72, 76, 79, 76, 72, _, 67, _], [71, 74, 79, 74, 71, _, 67, _], [72, 76, 81, 76, 72, _, 69, _], [77, 76, 74, 72, 74, _, 67, _]] },
    hollow: { bpm: 54, vol: .045, lead: 'hollow', len: 3, bassT: 'hollow', bassSteps: [0], bassLen: 4, echo: true, fifth: true,
      bass: [45, 45, 41, 43],
      melody: [[69, _, _, _, _, _, 64, _], [_, _, 67, _, _, _, _, _], [72, _, _, _, 69, _, _, _], [_, _, _, _, _, _, 64, _]] },
  };

  let bus, echo, cur = null, want = null, unlocked = false;
  const api = { speed: 1 };

  function init() {
    if (bus) return;
    const c = ctx();
    bus = c.createGain(); bus.gain.value = muted ? 0 : 1; bus.connect(c.destination);
    echo = c.createDelay(1.5); echo.delayTime.value = .5;
    const fb = c.createGain(); fb.gain.value = .38;
    const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1600;
    echo.connect(lp); lp.connect(fb); fb.connect(echo); lp.connect(bus);
  }

  function tone(dest, m, t, len, vol, timbre) {
    const c = actx, f = mtof(m);
    for (const [mult, lv, dec, type] of TIMBRES[timbre]) {
      const o = c.createOscillator(), g = c.createGain(), end = t + len * dec;
      o.type = type; o.frequency.value = f * mult;
      g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol * lv, t + .008);
      g.gain.exponentialRampToValueAtTime(0.0001, end);
      o.connect(g); g.connect(dest); o.start(t); o.stop(end + .05);
    }
  }

  function start(name) {
    const c = ctx(), T = TRACKS[name], g = c.createGain();
    g.gain.setValueAtTime(0.0001, c.currentTime); g.gain.linearRampToValueAtTime(1, c.currentTime + .6);
    g.connect(bus); if (T.echo) g.connect(echo);
    const tr = { name, g, i: 0, next: c.currentTime + .1 };
    tr.iv = setInterval(() => {
      while (tr.next < actx.currentTime + .3) {
        const bar = Math.floor(tr.i / 8) % T.melody.length, s = tr.i % 8, m = T.melody[bar][s];
        if (m != null) tone(g, m, tr.next, T.len, T.vol, T.lead);
        if (T.bassSteps.includes(s)) {
          tone(g, T.bass[bar], tr.next, T.bassLen, T.vol * 1.1, T.bassT);
          if (T.fifth) tone(g, T.bass[bar] + 7, tr.next, T.bassLen, T.vol * .8, T.bassT);
        }
        tr.next += 60 / T.bpm / 2 / api.speed;
        tr.i++;
      }
    }, 60);
    return tr;
  }

  function fadeOut(tr, sec) {
    clearInterval(tr.iv);
    const t = actx.currentTime;
    tr.g.gain.cancelScheduledValues(t); tr.g.gain.setValueAtTime(tr.g.gain.value, t);
    tr.g.gain.linearRampToValueAtTime(0, t + sec);
    setTimeout(() => tr.g.disconnect(), sec * 1000 + 400);
  }

  api.play = name => {
    want = name;
    if (!unlocked || (cur && cur.name === name)) return;
    if (cur) fadeOut(cur, .6);
    api.speed = 1;
    cur = start(name);
  };
  api.stop = (sec = .8) => { want = null; if (cur) { fadeOut(cur, sec); cur = null; } };
  api.screen = id => {
    if (id === 'ending') return; // endings pick their own mood
    const t = { title: 'title', pick: 'title', how: 'title', shop: 'shop' }[id];
    t ? api.play(t) : api.stop(id === 'share' ? 1.4 : .6);
  };
  api.applyMute = () => { if (bus) bus.gain.setTargetAtTime(muted ? 0 : 1, actx.currentTime, .05); };
  api.unlock = () => { // must run inside a user gesture
    if (unlocked) return;
    unlocked = true;
    try { ctx(); init(); actx.resume(); } catch (e) { unlocked = false; return; }
    if (want) api.play(want);
  };
  return api;
})();

['pointerup', 'click', 'keydown'].forEach(e => document.addEventListener(e, music.unlock));
document.addEventListener('visibilitychange', () => {
  if (!actx) return;
  if (document.hidden) actx.suspend(); else if (!muted) actx.resume();
});
