const $ = s => document.querySelector(s);
const show = id => document.querySelectorAll('.screen').forEach(s => s.classList.toggle('on', s.id === id));
const rand = (a, b) => a + Math.random() * (b - a);
const pick = a => a[Math.floor(Math.random() * a.length)];

let char = null, G = null;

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
$('#go').onclick = startShop;

/* ---------- shop ---------- */
function priceOf(it) { return Math.round(it.base * (1 + 0.012 * G.t) * it.spike); }

function startShop() {
  G = { t: 0, left: BUDGET, cart: [], over: false, nextEv: rand(4, 6), nextTip: 8,
        hamDone: false, soldDone: false, state: {} };
  ITEMS.forEach(i => G.state[i.id] = { spike: 1, srp: 0, shrunk: false, out: false });
  $('#grid').innerHTML = ITEMS.map(i =>
    `<button class="item" data-id="${i.id}">${ITEM_ART[i.id]}<span><span class="n">${i.name}</span><span class="p"></span></span><span class="q"></span></button>`).join('');
  $('#ticker').className = 'ticker';
  render();
  show('shop');
  clearInterval(G.iv);
  G.iv = setInterval(tick, 100);
}

function it(id) { const base = ITEMS.find(i => i.id === id); return { ...base, ...G.state[id] }; }
function price(id) { return priceOf(it(id)); }

function render() {
  $('#budget').textContent = '₱' + G.left;
  const left = Math.max(0, ROUND - G.t);
  $('#tleft').textContent = Math.ceil(left) + 's';
  $('#tbar').style.width = (left / ROUND * 100) + '%';
  document.querySelector('.timer').classList.toggle('low', left < 10);
  document.querySelectorAll('.item').forEach(el => {
    const id = el.dataset.id, s = G.state[id], p = price(id);
    el.querySelector('.p').innerHTML = s.out ? 'Ubos na' : (s.srp ? `<s>₱${s.srp}</s>` : '') + '₱' + p;
    const n = G.cart.filter(c => c.id === id).length;
    el.classList.toggle('has', n > 0);
    el.classList.toggle('out', s.out);
    el.querySelector('.q').textContent = '×' + n;
  });
}

let tickerTimer;
function say(msg, tip) {
  const t = $('#ticker');
  t.textContent = msg;
  t.className = 'ticker on' + (tip ? ' tip' : '');
  clearTimeout(tickerTimer);
  tickerTimer = setTimeout(() => t.classList.remove('on'), 3800);
}

function event() {
  if (!G.hamDone && G.t > 10 && Math.random() < .5) {
    G.hamDone = true; G.state.ham.shrunk = true; say(HAM_LINE); return;
  }
  if (!G.soldDone && G.t > 18 && Math.random() < .5) {
    G.soldDone = true; G.state.luncheon.out = true; say(SOLD_LINE); return;
  }
  const i = pick(ITEMS.filter(x => !G.state[x.id].out));
  const s = G.state[i.id], old = price(i.id);
  s.spike *= 1.15;
  const now = price(i.id);
  s.srp = old;
  say(pick(SRP_LINES)(i.name, old, now));
}

function tick() {
  G.t += 0.1;
  if (G.t >= G.nextEv) { event(); G.nextEv = G.t + rand(5, 7); }
  if (G.t >= G.nextTip) { say(pick(TIPS), true); G.nextTip = G.t + rand(11, 14); }
  render();
  if (G.t >= ROUND) finish();
}

$('#grid').onclick = e => {
  const el = e.target.closest('.item'); if (!el || G.over) return;
  const id = el.dataset.id, s = G.state[id], p = price(id), base = ITEMS.find(i => i.id === id);
  if (s.out) return;
  if (p > G.left) {
    el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake');
    say(BROKE_LINE); return;
  }
  G.left -= p;
  G.cart.push({ id, price: p, cat: base.cat, pts: base.pts * (id === 'ham' && s.shrunk ? 0.6 : 1) });
  render();
};
$('#undo').onclick = () => { const c = G.cart.pop(); if (c) { G.left += c.price; render(); } };
$('#done').onclick = () => finish();

/* ---------- result ---------- */
function finish() {
  if (G.over) return;
  G.over = true; clearInterval(G.iv);
  const r = G.result = scoreTable(G.cart, G.left);
  $('#rtitle').textContent = r.title;
  $('#rscore').textContent = `${r.total} puntos · sukli ₱${G.left}`;
  const lines = [`Handa: +${r.items}`];
  if (r.bonus) lines.push(`Balanseng lamesa: +${r.bonus}`);
  if (r.sukli) lines.push(`Sukli: +${r.sukli}`);
  $('#rlist').innerHTML = lines.map(l => `<li>${l}</li>`).join('');
  show('result');
}
$('#again').onclick = () => show('pick');
