// All art is code. ONE svg per item: used in the shop grid (inline),
// and rasterised once (itemImg) for the table reveal and share card canvas.
const S = (body, vb = '0 0 48 48') => `<svg viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${body}</svg>`;

const ITEM_ART = {
  pandesal: S('<ellipse cx="17" cy="29" rx="12" ry="9" fill="#c98a4b"/><ellipse cx="32" cy="27" rx="12" ry="9" fill="#d99a58"/><path d="M26 20c-2 4-2 10 0 15" stroke="#9a6430" stroke-width="2" fill="none"/>'),
  tasty: S('<rect x="6" y="14" width="36" height="24" rx="9" fill="#d9a35f"/><rect x="9" y="17" width="30" height="18" rx="6" fill="#f1d9a6"/><path d="M18 17v18M30 17v18" stroke="#d9a35f" stroke-width="1.5"/>'),
  spaghetti: S('<ellipse cx="24" cy="30" rx="19" ry="9" fill="#e8e2d6"/><ellipse cx="24" cy="26" rx="14" ry="8" fill="#e9c35a"/><path d="M14 25c4-5 8 3 12-2s6 2 9-2" stroke="#d1a63a" stroke-width="2" fill="none"/><ellipse cx="24" cy="21" rx="9" ry="5" fill="#b8382c"/><circle cx="21" cy="20" r="2" fill="#7e2219"/><circle cx="28" cy="22" r="2" fill="#7e2219"/>'),
  ham: S('<ellipse cx="22" cy="26" rx="16" ry="13" fill="#d9776f"/><ellipse cx="22" cy="26" rx="12" ry="9" fill="#ee9b92"/><rect x="34" y="12" width="5" height="12" rx="2" fill="#efe6d8" transform="rotate(30 36 18)"/><circle cx="41" cy="9" r="4" fill="#efe6d8"/><path d="M14 22c3 2 6 2 9 0" stroke="#d9776f" stroke-width="1.5" fill="none"/>'),
  keso: S('<path d="M5 34L30 12l13 8v14z" fill="#e6b93a"/><path d="M5 34h38v4H5z" fill="#c99a25"/><circle cx="26" cy="27" r="3" fill="#c99a25"/><circle cx="35" cy="30" r="2" fill="#c99a25"/><circle cx="17" cy="31" r="2" fill="#c99a25"/>'),
  luncheon: S('<rect x="5" y="16" width="38" height="22" rx="4" fill="#b0705f"/><rect x="5" y="12" width="38" height="8" rx="3" fill="#aeb0b8"/><rect x="13" y="24" width="22" height="8" rx="2" fill="#e8a79a"/><circle cx="24" cy="28" r="2" fill="#c97d6f"/>'),
  fruit: S('<rect x="10" y="12" width="28" height="28" rx="5" fill="#cfd2d8"/><rect x="10" y="12" width="28" height="6" rx="3" fill="#a9acb5"/><circle cx="19" cy="28" r="4" fill="#d6455a"/><rect x="25" y="25" width="7" height="6" rx="1.5" fill="#f1c84b"/><rect x="18" y="33" width="7" height="4" rx="1.5" fill="#f3a65a"/>'),
  soft: S('<path d="M20 6h8v7c4 3 6 6 6 11v16a3 3 0 0 1-3 3H17a3 3 0 0 1-3-3V24c0-5 2-8 6-11z" fill="#5a3a2a"/><rect x="19" y="4" width="10" height="4" rx="1.5" fill="#c4423a"/><rect x="15" y="25" width="18" height="9" rx="2" fill="#e9dcc2"/>'),
  oil: S('<path d="M19 6h10v6c5 3 8 7 8 13v14a3 3 0 0 1-3 3H14a3 3 0 0 1-3-3V25c0-6 3-10 8-13z" fill="#d9a53a"/><rect x="21" y="3" width="6" height="5" rx="1.5" fill="#6f7a3a"/><rect x="15" y="25" width="18" height="9" rx="2" fill="#f4e7b8"/>'),
  manok: S('<ellipse cx="24" cy="30" rx="17" ry="11" fill="#c9833f"/><ellipse cx="22" cy="27" rx="11" ry="6" fill="#e0a355"/><path d="M38 24c5-3 7-8 5-12" stroke="#c9833f" stroke-width="5" stroke-linecap="round" fill="none"/><rect x="4" y="38" width="40" height="3" rx="1.5" fill="#8a6a46"/><circle cx="43" cy="11" r="3" fill="#efe6d8"/>'),
  lechon: S('<ellipse cx="24" cy="32" rx="19" ry="10" fill="#b5602c"/><ellipse cx="24" cy="29" rx="15" ry="6" fill="#d98a42"/><circle cx="39" cy="24" r="8" fill="#c9733a"/><path d="M36 17l-3-5 6 2zM42 18l4-4 1 6z" fill="#a24f22"/><circle cx="41" cy="22" r="1.5" fill="#2a1a10"/><ellipse cx="45" cy="27" rx="3" ry="2.5" fill="#e8a79a"/><circle cx="46" cy="29" r="3" fill="#c4423a"/><rect x="3" y="39" width="42" height="4" rx="2" fill="#efe6d8"/>'),
  sibuyas: S('<path d="M16 12c-8 6-9 22 2 25 9 2 14-6 10-15-2-5-6-8-12-10z" fill="#a24c7a"/><path d="M16 12c2-4 3-6 6-8" stroke="#6b8e4e" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M36 22c-5 3-7 12-1 17 5 3 10-2 9-8-1-4-4-8-8-9z" fill="#efe6d8"/><path d="M36 22c0-3 1-5 2-7" stroke="#cdbb97" stroke-width="2" fill="none"/>'),
};

const imgCache = {};
// rasterise any svg once; canvas code reads these after loadItemImages()
function artImg(key, svg, px = 192) {
  if (!imgCache[key]) {
    const im = new Image();
    im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg.replace('<svg ', `<svg width="${px}" height="${px}" `));
    imgCache[key] = im;
  }
  return imgCache[key];
}
const itemImg = id => artImg(id, ITEM_ART[id]);
function loadItemImages() {
  const all = [...Object.keys(ITEM_ART).map(itemImg), artImg('parol', parolSVG()),
    ...Object.keys(CHAR_ART).map(k => artImg('c_' + k, CHAR_ART[k]))];
  return Promise.all(all.map(im => (im.decode ? im.decode().catch(() => {}) : Promise.resolve())));
}

function starPts(cx, cy, R, r, n) {
  let p = '';
  for (let i = 0; i < n * 2; i++) {
    const a = Math.PI * i / n - Math.PI / 2, d = i % 2 ? r : R;
    p += (cx + Math.cos(a) * d).toFixed(1) + ',' + (cy + Math.sin(a) * d).toFixed(1) + ' ';
  }
  return p;
}
function parolSVG(c1 = '#e0b45a', c2 = '#c4423a') {
  return S(`<polygon points="${starPts(50, 50, 44, 22, 8)}" fill="${c1}"/><polygon points="${starPts(50, 50, 30, 15, 8)}" fill="${c2}" opacity=".85"/><circle cx="50" cy="50" r="7" fill="#fff3c9"/><path d="M50 94l-5 18M50 94v22M50 94l5 18" stroke="${c1}" stroke-width="3" stroke-linecap="round"/>`, '0 0 100 118');
}

const SKIN = '#e0b48c';
const BUWAYA = '#6f9a62';
const CHAR_ART = {
  night: S(`<circle cx="52" cy="14" r="7" fill="#e8dcae"/><circle cx="55" cy="12" r="6" fill="#14121f"/><rect x="18" y="34" width="28" height="26" rx="10" fill="#2f4a78"/><rect x="29" y="36" width="6" height="12" rx="1" fill="#efe6d8"/><circle cx="32" cy="22" r="11" fill="${SKIN}"/><path d="M20 22a12 12 0 0 1 24 0" stroke="#9aa3b5" stroke-width="3" fill="none"/><rect x="17" y="21" width="5" height="8" rx="2" fill="#9aa3b5"/>`, '0 0 64 64'),
  parent: S(`<rect x="12" y="32" width="26" height="28" rx="10" fill="#7a2c3b"/><circle cx="25" cy="20" r="11" fill="${SKIN}"/><path d="M14 18c2-9 20-9 22 0-6-4-16-4-22 0z" fill="#2a2020"/><rect x="42" y="44" width="14" height="16" rx="6" fill="#c9a24a"/><circle cx="49" cy="38" r="7" fill="${SKIN}"/>`, '0 0 64 64'),
  ofw: S(`<rect x="8" y="36" width="26" height="24" rx="10" fill="#4a6a7a"/><circle cx="21" cy="24" r="11" fill="${SKIN}"/><path d="M10 22c2-10 20-10 22 0-6-4-16-4-22 0z" fill="#2a2020"/><rect x="38" y="20" width="20" height="32" rx="4" fill="#1c2a44" stroke="#9aa3b5" stroke-width="2"/><circle cx="48" cy="33" r="5" fill="${SKIN}"/><path d="M43 32a5 5 0 0 1 10 0z" fill="#2a2020"/><rect x="43" y="40" width="10" height="7" rx="3" fill="#c4423a"/><path d="M42 12a9 9 0 0 1 12 0M39 8a14 14 0 0 1 18 0" stroke="#e0b45a" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M31 44l8-8" stroke="${SKIN}" stroke-width="4" stroke-linecap="round"/>`, '0 0 64 64'),
  bida: S(`<path d="M2 24h9M0 32h11M4 40h8" stroke="#6a6478" stroke-width="2" stroke-linecap="round"/><rect x="16" y="36" width="30" height="24" rx="9" fill="#3a3a4a"/><path d="M26 36l6 8 6-8z" fill="#efe6d8"/><circle cx="31" cy="24" r="11" fill="${SKIN}"/><path d="M19 20c2-9 22-9 24 0z" fill="#b5602c"/><path d="M42 20l8 3-8 1z" fill="#b5602c"/><rect x="21" y="23" width="20" height="5" rx="2" fill="#14121f"/><path d="M28 33h7" stroke="#8a5a3a" stroke-width="2"/>`, '0 0 64 64'),
  buwaya: S(`<rect x="10" y="38" width="30" height="22" rx="9" fill="#2a2a3c"/><path d="M22 38l5 9 5-9z" fill="#efe6d8"/><circle cx="26" cy="26" r="12" fill="${BUWAYA}"/><path d="M30 24h30v10H30z" fill="${BUWAYA}"/><path d="M30 34h30l-3 4-4-3-4 3-4-3-4 3-4-3-3 3z" fill="#efe6d8"/><circle cx="26" cy="17" r="5" fill="${BUWAYA}"/><circle cx="26" cy="17" r="2.2" fill="#fff3c9"/><circle cx="26.6" cy="17" r="1" fill="#14121f"/><circle cx="52" cy="26" r="1.5" fill="#3d5a36"/><path d="M14 42h4v6h-4z" fill="#e0b45a"/>`, '0 0 64 64'),
  alone: S(`<rect x="38" y="8" width="20" height="26" rx="2" fill="#1c2540"/><circle cx="48" cy="18" r="5" fill="#e8dcae"/><path d="M48 8v26M38 21h20" stroke="#6a5a48" stroke-width="2"/><rect x="12" y="34" width="26" height="26" rx="10" fill="#5b6b5c"/><circle cx="25" cy="22" r="11" fill="${SKIN}"/><path d="M14 20c2-10 20-10 22 0-6-5-16-5-22 0z" fill="#3a2a2a"/>`, '0 0 64 64'),
};

// ending scenes, 160x90, all code
const SC = body => S(body, '0 0 160 90');
const parolBit = (x, y, r) => `<polygon points="${starPts(x, y, r, r / 2, 8)}" fill="#e0b45a"/><circle cx="${x}" cy="${y}" r="${r / 4}" fill="#fff3c9"/>`;
const SCENES = {
  bus: SC(`<rect width="160" height="90" fill="#1c1830"/><rect y="70" width="160" height="20" fill="#2a2236"/><rect x="4" y="36" width="64" height="32" rx="6" fill="#c9a24a"/>${[10, 24, 38, 52].map(x => `<rect x="${x}" y="41" width="10" height="10" rx="2" fill="#f1d98c"/>`).join('')}<rect x="4" y="56" width="64" height="3" fill="#8a6f2a"/><circle cx="18" cy="68" r="6" fill="#14121f"/><circle cx="52" cy="68" r="6" fill="#14121f"/><polygon points="84,40 120,18 156,40" fill="#7a2c3b"/><rect x="88" y="40" width="64" height="30" fill="#4a3426"/><rect x="94" y="46" width="14" height="12" fill="#f1d98c"/><rect x="124" y="44" width="16" height="26" fill="#f1d98c"/><circle cx="132" cy="53" r="5" fill="#3a2a2a"/><rect x="127" y="58" width="10" height="12" rx="4" fill="#3a2a2a"/><path d="M124 64a8 6 0 0 1 16 0z" fill="#efe6d8"/><path d="M129 50c-2-4 2-5 0-9M135 50c-2-4 2-5 0-9" stroke="#efe6d8" stroke-width="1.2" fill="none" opacity=".6"/>${parolBit(100, 14, 7)}`),
  call: SC(`<rect width="160" height="90" fill="#1c1830"/><rect x="26" y="4" width="108" height="62" rx="6" fill="#2a3a5c"/><rect x="31" y="9" width="98" height="52" rx="3" fill="#3b5078"/>${[[48, 32, '#7a2c3b'], [72, 28, '#c9a24a'], [96, 32, '#5b6b5c'], [116, 30, '#a24c7a']].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="6" fill="#e0b48c"/><path d="M${x - 6} ${y - 2}a6 6 0 0 1 12 0z" fill="#2a2020"/><rect x="${x - 6}" y="${y + 7}" width="12" height="11" rx="4" fill="${c}"/><path d="M${x + 7} ${y + 10}l5-9" stroke="#e0b48c" stroke-width="2.5" stroke-linecap="round"/>`).join('')}<rect x="72" y="66" width="16" height="5" fill="#2a3a5c"/><ellipse cx="80" cy="84" rx="18" ry="3.5" fill="#efe6d8"/><path d="M66 84a14 11 0 0 1 28 0z" fill="#d9a35f"/><circle cx="80" cy="71" r="1.8" fill="#efe6d8"/>`),
  table: SC(`<rect width="160" height="90" fill="#1c1830"/>${parolBit(80, 16, 11)}<rect x="14" y="52" width="132" height="8" rx="3" fill="#7a2c3b"/><rect x="22" y="60" width="5" height="26" fill="#4a1824"/><rect x="133" y="60" width="5" height="26" fill="#4a1824"/><ellipse cx="45" cy="50" rx="12" ry="3" fill="#efe6d8"/><ellipse cx="80" cy="50" rx="12" ry="3" fill="#efe6d8"/><ellipse cx="115" cy="50" rx="12" ry="3" fill="#efe6d8"/><path d="M36 50a9 8 0 0 1 18 0z" fill="#d9a35f"/><path d="M71 50a9 8 0 0 1 18 0z" fill="#d9776f"/><path d="M106 50a9 8 0 0 1 18 0z" fill="#e6b93a"/>`),
  door: SC(`<rect width="160" height="90" fill="#1c1830"/><rect x="46" y="6" width="68" height="84" rx="3" fill="#f1d98c"/><circle cx="80" cy="36" r="9" fill="#3a2a2a"/><rect x="66" y="45" width="28" height="45" rx="11" fill="#3a2a2a"/><ellipse cx="80" cy="64" rx="17" ry="3.5" fill="#efe6d8"/><path d="M67 64a13 10 0 0 1 26 0z" fill="#d9a35f"/><rect x="40" y="2" width="80" height="6" fill="#4a3426"/><rect x="40" y="2" width="6" height="88" fill="#4a3426"/><rect x="114" y="2" width="6" height="88" fill="#4a3426"/><circle cx="107" cy="50" r="2" fill="#c9a24a"/>`),
  memory: SC(`<rect width="160" height="90" fill="#3a2c1f"/><rect x="10" y="8" width="42" height="46" rx="2" fill="#5a4630"/><path d="M31 16l-12 20h24zM31 26l-15 20h30z" fill="#7a6a3c"/><circle cx="25" cy="30" r="1.5" fill="#f1d98c"/><circle cx="37" cy="38" r="1.5" fill="#d9a35f"/><circle cx="29" cy="44" r="1.5" fill="#f1d98c"/>${parolBit(110, 20, 10)}<rect x="60" y="62" width="92" height="7" rx="2" fill="#6a5238"/>${[68, 82, 96, 110, 124, 138].map((x, i) => `<circle cx="${x}" cy="${i % 2 ? 54 : 52}" r="${i % 3 ? 5 : 4}" fill="#a88b62"/>`).join('')}<rect x="66" y="69" width="4" height="18" fill="#4a3826"/><rect x="142" y="69" width="4" height="18" fill="#4a3826"/>`),
  bigtable: SC(`<rect width="160" height="90" fill="#17152a"/>${parolBit(20, 14, 8)}${parolBit(140, 14, 8)}<rect x="4" y="42" width="152" height="8" rx="3" fill="#7a2c3b"/>${[10, 34, 58, 82, 106, 130].map(x => `<rect x="${x}" y="24" width="12" height="16" rx="2" fill="#3a3550"/><rect x="${x}" y="54" width="12" height="16" rx="2" fill="#3a3550"/><ellipse cx="${x + 12}" cy="41" rx="6" ry="1.8" fill="#efe6d8"/>`).join('')}<path d="M70 41a8 6 0 0 1 16 0z" fill="#d9a35f"/><path d="M118 41a8 6 0 0 1 16 0z" fill="#d9776f"/>`),
};
