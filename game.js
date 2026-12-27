const $ = (s, root = document) => root.querySelector(s);
const show = id => { document.querySelectorAll('.screen').forEach(s => s.classList.toggle('on', s.id === id)); music.screen(id); document.body.dataset.screen = id; };
const rand = (a, b) => a + Math.random() * (b - a);
const pick = a => a[Math.floor(Math.random() * a.length)];

let char = null, G = null;

const muteBtn = $('#mute');
function paintMute() { muteBtn.classList.toggle('off', muted); muteBtn.setAttribute('aria-pressed', muted); }
muteBtn.onclick = () => { setMuted(!muted); paintMute(); };
paintMute();
const peso = n => '₱' + Math.round(n).toLocaleString('en-US');

/* ---------- title + pick ---------- */
$('#parol').innerHTML = parolSVG();
$('#start').onclick = () => show('pick');

$('#cards').innerHTML = CHARS.map(c =>
  `<button class="card" data-id="${c.id}">${CHAR_ART[c.id]}<div><b>${c.name}</b><span>${c.blurb}</span></div></button>`).join('');
$('#cards').onclick = e => {
  const b = e.target.closest('.card'); if (!b) return;
  char = CHARS.find(c => c.id === b.dataset.id);
  document.querySelectorAll('.card').forEach(x => x.classList.toggle('sel', x === b));
  $('#open').textContent = char.open;
  $('#go').disabled = false;
};
$('#go').onclick = () => seenHow() ? startShop() : openHow(char.budget, startShop);

/* ---------- how to play (shown once; timer starts only after it closes) ---------- */
const seenHow = () => { try { return localStorage.getItem('nb-how') === '1'; } catch (e) { return false; } };
const markHow = () => { try { localStorage.setItem('nb-how', '1'); } catch (e) {} };
const HOW_ICON = {
  tap: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="none" stroke="#e0b45a" stroke-width="2"/><circle cx="12" cy="12" r="3.5" fill="#e0b45a"/></svg>',
  up: '<svg viewBox="0 0 24 24"><path d="M12 20V6M6 12l6-6 6 6" stroke="#d9776f" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  undo: '<svg viewBox="0 0 24 24"><path d="M9 6L4 11l5 5M4 11h10a5 5 0 0 1 0 9h-3" stroke="#efe6d8" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
};
let howNext = null;
function openHow(budget, next, fromTitle) {
  howNext = next;
  const food = ['pandesal', 'fruit', 'soft'].map(i => ITEM_ART[i]).join('');
  $('#howlist').innerHTML = [
    ['one', HOW_ICON.tap, `May <b>${ROUND} seconds</b> at <b>${peso(budget)}</b>. I-tap ang pagkain para bilhin.`],
    ['one', HOW_ICON.up, 'Tumataas ang presyo, kaya bilisan.'],
    ['wide', food, 'Kumpletuhin ang handa: <b>pampabusog</b>, <b>matamis</b>, <b>inumin</b>. May dagdag na bonus kung may ulam.'],
    ['one', HOW_ICON.undo, '<b>Bawiin</b> para i-undo, <b>Tapos na</b> kung okay na.'],
  ].map(([c, ic, t]) => `<li><span class="ic ${c}">${ic}</span><span>${t}</span></li>`).join('');
  $('#howskip').hidden = !!fromTitle;
  $('#howok').textContent = fromTitle ? 'Sige' : 'Simulan na!';
  $('.two', $('#how')).style.gridTemplateColumns = fromTitle ? '1fr' : '';
  show('how');
}
const closeHow = () => { markHow(); howNext(); };
$('#howok').onclick = closeHow;
$('#howskip').onclick = closeHow;
$('#howbtn').onclick = () => openHow(500, () => show('title'), true);

/* ---------- shop ---------- */
function priceOf(it) { return Math.round(it.base * (1 + 0.012 * G.t) * it.spike); }

function startShop() {
  cancelAnimationFrame(raf); // an unfinished table reveal must not draw into the new round
  G = { t: 0, budget: char.budget, left: char.budget, cart: [], over: false, nextEv: rand(4, 6), nextTip: 8,
        hamDone: false, soldDone: false, state: {} };
  ITEMS.forEach(i => G.state[i.id] = { spike: 1, srp: 0, shrunk: false, out: false });
  $('#grid').innerHTML = ITEMS.map(i =>
    `<button class="item" data-id="${i.id}">${ITEM_ART[i.id]}<span><span class="n">${i.name}</span><span class="p"></span></span><span class="q"></span></button>`).join('');
  $('#ticker').className = 'ticker';
  render();
  show('shop');
  clearInterval(G.iv);
  G.iv = setInterval(tick, 100);
  music.speed = 1;
}

function it(id) { const base = ITEMS.find(i => i.id === id); return { ...base, ...G.state[id] }; }
function price(id) { return priceOf(it(id)); }

function render() {
  $('#budget').textContent = peso(G.left);
  const left = Math.max(0, ROUND - G.t);
  $('#tleft').textContent = Math.ceil(left) + 's';
  $('#tbar').style.width = (left / ROUND * 100) + '%';
  document.querySelector('.timer').classList.toggle('low', left < 10);
  document.querySelectorAll('.item').forEach(el => {
    const id = el.dataset.id, s = G.state[id], p = price(id);
    const dream = p > G.budget;
    const html = dream ? DREAM_LINE : s.out ? 'Ubos na' : (s.srp ? `<s>${peso(s.srp)}</s>` : '') + peso(p);
    const pe = el.querySelector('.p');
    // only touch the DOM when text changed, so a finger-down node is never replaced mid-tap
    if (pe._h !== html) { pe._h = html; pe.innerHTML = html; }
    const n = G.cart.filter(c => c.id === id).length;
    el.classList.toggle('has', n > 0);
    el.classList.toggle('out', s.out);
    el.classList.toggle('dream', dream);
    const qe = el.querySelector('.q'), qt = '×' + n;
    if (qe.textContent !== qt) qe.textContent = qt;
  });
}

// kind: 'event' (price news, never replaced while visible), 'tip', 'info'
const EVENT_MS = 4000;
let tickerTimer, cur = { kind: '', at: 0 };
function say(msg, kind = 'info') {
  const now = performance.now();
  if (kind !== 'event' && cur.kind === 'event' && now - cur.at < EVENT_MS) return false;
  const t = $('#ticker');
  t.textContent = msg;
  t.className = 'ticker on' + (kind === 'tip' ? ' tip' : '');
  cur = { kind, at: now };
  if (kind === 'event') sfx.event();
  clearTimeout(tickerTimer);
  tickerTimer = setTimeout(() => t.classList.remove('on'), kind === 'event' ? EVENT_MS : 3800);
  return true;
}

function event() {
  if (!G.hamDone && G.t > 10 && Math.random() < .5) {
    G.hamDone = true; G.state.ham.shrunk = true; say(HAM_LINE, 'event'); return;
  }
  if (!G.soldDone && G.t > 18 && Math.random() < .5) {
    G.soldDone = true; G.state.luncheon.out = true; say(SOLD_LINE, 'event'); return;
  }
  const i = pick(ITEMS.filter(x => !G.state[x.id].out && price(x.id) <= G.budget));
  const s = G.state[i.id], old = price(i.id);
  s.spike *= 1.15;
  const now = price(i.id);
  s.srp = old;
  say(pick(SRP_LINES)(i.name, old, now), 'event');
}

function tick() {
  G.t += 0.1;
  music.speed = G.t >= ROUND - 10 ? 1.4 : 1;
  if (G.t >= G.nextEv) { event(); G.nextEv = G.t + rand(5, 7); }
  if (G.t >= G.nextTip) { G.nextTip = G.t + (say(pick(TIPS), 'tip') ? rand(11, 14) : 1.5); }
  render();
  if (G.t >= ROUND) finish();
}

$('#grid').onclick = e => {
  const el = e.target.closest('.item'); if (!el || G.over) return;
  const id = el.dataset.id, s = G.state[id], p = price(id), base = ITEMS.find(i => i.id === id);
  if (s.out || p > G.budget) return;
  if (p > G.left) {
    el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake');
    sfx.broke(); say(BROKE_LINE); return;
  }
  G.left -= p; sfx.buy();
  G.cart.push({ id, price: p, cat: base.cat, pts: base.pts * (id === 'ham' && s.shrunk ? 0.6 : 1) });
  render();
};
$('#undo').onclick = () => { const c = G.cart.pop(); if (c) { G.left += c.price; render(); } };
$('#done').onclick = () => finish();

/* ---------- table (one draw fn: reveal canvas + share card) ---------- */
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const backOut = x => { const c = 1.70158, y = x - 1; return 1 + (c + 1) * y * y * y + c * y * y; };

// entries: [{id, n}]; prog = how many items have popped in (float)
function drawTable(ctx, W, H, entries, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#6a2433'); g.addColorStop(1, '#4a1824');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = '#e0b45a'; ctx.lineWidth = Math.max(2, W / 240);
  ctx.strokeRect(W * .02, H * .03, W * .96, H * .94);
  const n = entries.length;
  if (!n) {
    ctx.fillStyle = '#efe6d8'; ctx.textAlign = 'center'; ctx.font = `${H / 10}px system-ui, sans-serif`;
    ctx.fillText('Walang handa… pero may kwento.', W / 2, H / 2); return;
  }
  const cols = n <= 3 ? n : n <= 6 ? 3 : 4, rows = Math.ceil(n / cols);
  const cw = W * .9 / cols, ch = H * .86 / rows, size = Math.min(cw, ch) * .74;
  entries.forEach((e, i) => {
    const s = backOut(clamp(prog - i, 0, 1)); if (s <= 0) return;
    const r = Math.floor(i / cols), inRow = Math.min(cols, n - r * cols);
    const cx = W / 2 + (i % cols - (inRow - 1) / 2) * cw, cy = H / 2 + (r - (rows - 1) / 2) * ch;
    ctx.save(); ctx.translate(cx, cy); ctx.scale(s, s);
    ctx.fillStyle = '#efe6d8'; ctx.beginPath();
    ctx.ellipse(0, size * .3, size * .62, size * .2, 0, 0, 7); ctx.fill();
    ctx.drawImage(itemImg(e.id), -size / 2, -size / 2, size, size);
    if (e.n > 1) {
      ctx.fillStyle = '#e0b45a'; ctx.beginPath(); ctx.arc(size * .42, -size * .38, size * .17, 0, 7); ctx.fill();
      ctx.fillStyle = '#2a1a10'; ctx.textAlign = 'center'; ctx.font = `bold ${size * .2}px system-ui, sans-serif`;
      ctx.fillText('×' + e.n, size * .42, -size * .31);
    }
    ctx.restore();
  });
}

const tableEntries = cart => {
  const m = {};
  cart.forEach(c => (m[c.id] = m[c.id] || { id: c.id, n: 0 }).n++);
  return Object.values(m);
};

/* ---------- result ---------- */
let raf;
function finish() {
  if (G.over) return;
  G.over = true; clearInterval(G.iv);
  const spent = G.budget - G.left;
  const r = G.result = char.id === 'buwaya'
    ? { special: true, total: 0, items: 0, bonus: 0, sukli: 0, title: 'Buwaya ng Noche Buena' }
    : scoreTable(G.cart, G.left);
  G.entries = tableEntries(G.cart);
  $('#rtitle').textContent = r.title;
  const lines = r.special ? ['Walang iskor. Walang kalaban.'] : [`Handa: +${r.items}`];
  if (r.bonus) lines.push(`Balanseng lamesa: +${r.bonus}`);
  if (r.sukli) lines.push(`Sukli: +${r.sukli}`);
  $('#rlist').innerHTML = lines.map(l => `<li>${l}</li>`).join('');
  $('#rtext').classList.remove('on');
  show('result'); sfx.end();
  reveal(r);
  loadItemImages().then(() => makeCard(r)); // ready before the user ever taps share
}

const scoreLine = (r, k = 1) => r.special ? `${peso(G.budget - G.left)} ang nagastos`
  : `${Math.round(r.total * k)} puntos · sukli ${peso(G.left)}`;

function reveal(r) {
  const cv = $('#table'), ctx = cv.getContext('2d'), n = G.entries.length;
  const quick = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const pop = quick ? 1 : 350, popEnd = n * pop + 300, t0 = performance.now();
  cancelAnimationFrame(raf);
  const label = k => scoreLine(r, k);
  (function frame(now) {
    const el = now - t0;
    drawTable(ctx, cv.width, cv.height, G.entries, quick ? n : el / pop);
    const k = quick ? 1 : clamp((el - popEnd) / 800, 0, 1);
    $('#rscore').textContent = label(k);
    if (el >= popEnd) $('#rtext').classList.add('on');
    if (k < 1) raf = requestAnimationFrame(frame);
  })(t0);
}

/* ---------- share card ---------- */
function makeCard(r) {
  G.cardFile = null;
  const W = 1080, H = 1350, cv = document.createElement('canvas');
  cv.width = W; cv.height = H;
  const c = cv.getContext('2d');
  c.fillStyle = '#14121f'; c.fillRect(0, 0, W, H);
  for (let x = 20, i = 0; x < W; x += 54, i++) {
    c.fillStyle = i % 2 ? '#d9776f' : '#e0b45a'; c.beginPath(); c.arc(x, 24, 9, 0, 7); c.fill();
  }
  c.drawImage(artImg('parol'), W / 2 - 100, 56, 200, 200);
  c.textAlign = 'center';
  let fs = 88; c.font = `bold ${fs}px system-ui, sans-serif`;
  while (c.measureText(r.title).width > 960) c.font = `bold ${fs -= 4}px system-ui, sans-serif`;
  c.fillStyle = '#e0b45a'; c.fillText(r.title, W / 2, 350);
  c.fillStyle = '#efe6d8'; c.font = '46px system-ui, sans-serif';
  c.fillText(scoreLine(r), W / 2, 420);
  c.drawImage(artImg('c_' + char.id), W / 2 - 50, 440, 100, 100);
  c.fillStyle = '#9a8f9e'; c.font = '30px system-ui, sans-serif';
  c.fillText(char.name, W / 2, 575);
  c.save(); c.translate(60, 600); drawTable(c, 960, 580, G.entries, G.entries.length + 1); c.restore();
  c.fillStyle = '#e0b45a'; c.font = 'bold 44px system-ui, sans-serif';
  c.fillText('₱500 Noche Buena', W / 2, 1222);
  c.fillStyle = '#9a8f9e'; c.font = '28px system-ui, sans-serif';
  c.fillText('Gawa-gawang presyo lang ito, pang-laro.', W / 2, 1262);
  c.font = '24px system-ui, sans-serif';
  c.fillText('Made for the AppBuildersPH Holiday Game Jam 2026', W / 2, 1300);
  const host = /^(localhost|127\.)/.test(location.host) ? '' : location.host;
  c.fillText(['Made by pcmnepomuceno', host].filter(Boolean).join(' · '), W / 2, 1334);
  // img src is a data URL: long-press save works in in-app browsers
  $('#cardimg').src = cv.toDataURL('image/png');
  cv.toBlob(b => { if (b) G.cardFile = new File([b], 'noche-buena.png', { type: 'image/png' }); }, 'image/png');
}

/* ---------- endings ---------- */
let beat = 0;
function playBeat() {
  const b = ENDINGS[char.id][beat], last = beat === ENDINGS[char.id].length - 1;
  $('#scene').innerHTML = SCENES[b.scene];
  $('#scene').classList.toggle('sepia', !!b.sepia);
  $('#etext').innerHTML = b.lines.map((l, i) => {
    const big = l[0] === '!';
    return `<p${big ? ' class="knock"' : ''} style="animation-delay:${i * 0.9}s">${big ? l.slice(1) : l}</p>`;
  }).join('');
  $('#enext').textContent = last ? 'Tingnan ang card' : 'Tuloy';
  show('ending');
  if (b.lines[0][0] === '!') sfx.knock();
  const door = ENDINGS[char.id].findIndex(x => x.scene === 'door');
  music.play(char.id === 'buwaya' ? 'hollow' : b.mood || (beat >= door ? 'major' : 'minor'));
}
$('#next').onclick = () => { beat = 0; playBeat(); };
$('#enext').onclick = () => { if (++beat < ENDINGS[char.id].length) playBeat(); else toShare(); };

const link = () => {
  const base = location.origin + location.pathname;
  return G.result.special ? base : `${base}?score=${G.result.total}`;
};
const shareText = () => G.result.special
  ? `Buwaya ng Noche Buena ako. Ang daming handa, ang daming bakanteng upuan. ${link()}`
  : `Naka-${G.result.total} ako (${G.result.title}) sa ₱500 Noche Buena. Kaya mo bang talunin? ${link()}`;
const SAVE_HINT = 'I-long-press ang card para ma-save, tapos i-send.';
function note(m) { $('#msg').textContent = m; }

function toShare() {
  $('#copy').textContent = G.result.special ? 'I-copy ang mensahe' : 'I-copy ang score';
  note('');
  show('share');
}

// no await before navigator.share: it must run inside the tap
$('#sharebtn').onclick = () => {
  const f = G.cardFile, text = shareText();
  if (!navigator.share) return copyText(text, true);
  const withFile = f && navigator.canShare && navigator.canShare({ files: [f] });
  if (!withFile) note(SAVE_HINT);
  // link lives inside text (not a separate url) so Messenger can't drop it
  navigator.share(withFile ? { text, files: [f] } : { text })
    .catch(e => { if (e.name !== 'AbortError') copyText(text, true); });
};
$('#copy').onclick = () => copyText(shareText(), false);
function copyText(t, hint) {
  const ok = () => note('Na-copy na!' + (hint ? ' ' + SAVE_HINT : ''));
  const old = () => {
    const a = document.createElement('textarea'); a.value = t; a.style.position = 'fixed'; a.style.opacity = 0;
    document.body.appendChild(a); a.select();
    let done = false; try { done = document.execCommand('copy'); } catch (e) {}
    a.remove(); done ? ok() : note('Hindi ma-copy: ' + t);
  };
  if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(t).then(ok, old); else old();
}

// ?score=NN from a friend's link: plain number only
const sc = new URLSearchParams(location.search).get('score');
if (/^\d{1,3}$/.test(sc || '') && +sc >= 1 && +sc <= 250) {
  $('#beat').textContent = `Talunin mo ang ${+sc}!`;
  $('#beat').hidden = false;
}

$('#again').onclick = () => show('pick');
loadItemImages();
music.screen('title'); // starts on the first tap (browsers block audio before that)
