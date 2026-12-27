// All prices are made-up game prices.
const ROUND = 45;

const ITEMS = [
  { id: 'pandesal',  name: 'Pandesal',        base: 40,  pts: 6,  cat: 'filling' },
  { id: 'tasty',     name: 'Tasty bread',     base: 60,  pts: 8,  cat: 'filling' },
  { id: 'spaghetti', name: 'Spaghetti set',   base: 130, pts: 22, cat: 'filling' },
  { id: 'ham',       name: 'Ham',             base: 220, pts: 30, cat: 'ulam' },
  { id: 'keso',      name: 'Keso',            base: 80,  pts: 12, cat: 'sahog' },
  { id: 'luncheon',  name: 'Luncheon meat',   base: 90,  pts: 12, cat: 'ulam' },
  { id: 'fruit',     name: 'Fruit cocktail',  base: 70,  pts: 14, cat: 'sweet' },
  { id: 'soft',      name: 'Softdrinks',      base: 85,  pts: 12, cat: 'drink' },
  { id: 'oil',       name: 'Mantika',         base: 60,  pts: 3,  cat: 'sahog' },
  { id: 'sibuyas',   name: 'Sibuyas at bawang', base: 35, pts: 4, cat: 'sahog' },
  { id: 'manok',     name: 'Lechon manok',    base: 350, pts: 30, cat: 'ulam' },
  { id: 'lechon',    name: 'Lechon',          base: 8000, pts: 60, cat: 'ulam' },
];

const CHARS = [
  { id: 'night', budget: 500, name: 'Night-shift worker', blurb: 'Uwi galing duty, 5 AM na.',
    open: 'Night-shift ka, kakauwi lang, antok na. Pero ₱500 ang meron ka at Noche Buena pa ang ihahanda.' },
  { id: 'parent', budget: 500, name: 'Magulang', blurb: 'May batang gising pa.',
    open: 'Magulang ka. Gising pa ang anak mo, hinihintay ang handa. ₱500 lang ang laman ng bulsa. Kaya ’yan.' },
  { id: 'alone', budget: 500, name: 'Mag-isa ngayong taon', blurb: 'Tahimik ang bahay.',
    open: 'Mag-isa ka ngayong Noche Buena at tahimik ang bahay. Pero mamimili ka pa rin ng handa: ₱500.' },
  { id: 'ofw', budget: 500, name: 'OFW', blurb: 'Naka-video call lang.',
    open: 'OFW ka, nasa malayo, naka-video call. Sabi ng anak mo: “Pa, nag-buffer ka po!” Ikaw pa rin ang pipili ng handa nila: ₱500.' },
  { id: 'bida', budget: 500, name: 'Ang Bida', blurb: 'Probinsyano sa Maynila.',
    open: 'Probinsyano ka sa Maynila at feeling bida ng aksyon: walang takot, ₱500 sa bulsa. Misyon: Noche Buena bago umuwi.' },
  { id: 'ninong', budget: 500, name: 'Ninong', blurb: 'Nagtatago sa inaanak.',
    open: 'Ninong ka, nagtatago sa likod ng halaman. Paparating ang mga inaanak mo, nakalahad ang kamay. ₱500 lang ang meron ka, hindi ₱500 bawat bata.' },
  { id: 'marites', budget: 500, name: 'Marites', blurb: 'Alam ang handa ng lahat.',
    open: 'Ikaw si Marites. Alam mo ang handa ng bawat kapitbahay: sino ang may ham, sino ang puro pandesal. Ngayon, ang handa mo ang pag-uusapan.' },
  { id: 'buwaya', budget: 50000, name: 'Buwaya', blurb: 'Sobra-sobra ang “budget”.',
    open: 'Ikaw ang Buwaya, at ang dami mong “budget” ngayong taon: ₱50,000, walang tanong-tanong. Kunin mo na lahat.' },
];

// ending beats: scene key, lines (a leading '!' makes the line big), optional sepia memory look
const ENDINGS = {
  night: [
    { scene: 'table', lines: ['Madaling-araw na, kakauwi mo lang. Inilatag mo ang handa sa maliit na mesa.', 'Isang plato lang ang nakahain. Okay lang, pagod ka naman.'] },
    { scene: 'door', lines: ['!Tok-tok-tok.', 'Kasamahan mo sa shift ang kumakatok, may dalang pancit mula sa canteen.', '“Nakita kong may ilaw pa sa bahay mo. Sabay na tayong mag-Noche Buena?”'] },
    { scene: 'table', lines: ['Dalawa kayong kumain habang sumisikat ang araw.', 'Pasko na. Pahinga muna.'] },
  ],
  parent: [
    { scene: 'table', lines: ['Nasa mesa na ang lahat ng kaya ng ₱500.', 'Nakatitig ang anak mo sa spaghetti. Mas maliwanag pa sa parol ang mata niya.'] },
    { scene: 'door', lines: ['!Tok-tok-tok.', 'Si Lola ang kumakatok, may dalang pancit.', '“Hindi ko matiis, apo. Sama ako sa Noche Buena niyo!”'] },
    { scene: 'table', lines: ['Dagdag na upuan para kay Lola, dagdag na kwento.', 'Sapat ang handa. Sobra pa ang ingay.'] },
  ],
  alone: [
    { scene: 'memory', sepia: true, lines: ['Naalala mo ang mga Noche Buena noong bata ka.', 'Mahabang mesa, ingay ng mga tito at tita.'] },
    { scene: 'memory', sepia: true, lines: ['Paputok sa labas. Parol sa bintana.', 'Laging may tita na nagsasabing “Kain ka pa!”'] },
    { scene: 'table', lines: ['Ngayon, tahimik. Isang plato, isang baso.', 'Pero nakahain pa rin ang handa mo.'] },
    { scene: 'door', lines: ['!Tok-tok-tok.', 'Kapitbahay mo ang kumakatok, may dalang bibingka.', '“Naamoy ko ang handa mo! Pwede bang makisabay?”'] },
    { scene: 'table', lines: ['Dalawang plato na ngayong Noche Buena.', 'Sapat na. Kain na.'] },
  ],
  ofw: [
    { scene: 'table', mood: 'minor', lines: ['Ikaw ang namili ng handa nila, mula sa malayo.', 'Nag-lag ang video call. Frozen ang mukha mo sa screen ng pamilya mo, nakanganga pa.'] },
    { scene: 'call', mood: 'major', lines: ['!Biglang bumalik ang signal.', 'Kumakaway ang buong pamilya mo. Ang bunso, halos nakadikit na sa camera.', 'Sabi ng anak mo: “Pa, may tinira kaming plato para sa iyo!”'] },
    { scene: 'call', mood: 'major', lines: ['Nakatakip ang isang plato sa mesa nila, tinira para sa iyo.', 'Magkaiba ang oras, pero sabay kayong kumain.'] },
  ],
  bida: [
    { scene: 'table', mood: 'minor', lines: ['Tapos na ang misyon: kumpleto na ang handa mo.', 'Wala nang kalaban. Maliban sa traffic pauwi sa probinsya.'] },
    { scene: 'bus', mood: 'minor', lines: ['Bumaba ka ng bus sa tapat ng bahay niyo sa probinsya.', 'Slow-motion ang lakad, may hangin pa sa buhok mo.', 'Walang nakakaalam na kinakabahan ka.'] },
    { scene: 'door', mood: 'major', lines: ['!Tok-tok.', 'Nasa pinto si Nanay mo, may hawak na mainit na kanin.', 'Sabi ni Nanay: “Anak, kain na. Kanina pa nakasalang ’yan.”', 'Nawala ang bida. Anak na lang ang naiwan.'] },
  ],
  ninong: [
    { scene: 'hide', mood: 'minor', lines: ['Nasa likod ka ng sofa, nanlalaki ang mata, pinipigil ang hininga.', 'Ang kalaban mo: maliliit na yabag ng mga inaanak mo.'] },
    { scene: 'kid', mood: 'major', lines: ['!Nahanap ka.', 'Ang pinakamaliit mong inaanak ang nakahanap sa iyo, may hawak na plato.', 'Sabi niya: “Ninong, kain po! Tinirhan ka namin ng ham.”'] },
    { scene: 'table', mood: 'major', lines: ['Umupo ka sa gitna ng mga inaanak mo. Ikaw pala ang aalagaan nila.', 'Lumabas din ang pitaka mo, dahan-dahan, pang-regalo sa kanila.'] },
  ],
  marites: [
    { scene: 'table', mood: 'minor', lines: ['Handa na ang mesa mo. Handa ka na rin sa komento ng mga kapitbahay.', 'Bukas ang bintana mo. Para sa hangin daw.'] },
    { scene: 'street', mood: 'major', lines: ['!Tok-tok-tok. Tok-tok-tok. Tok-tok-tok.', 'Isa-isang dumating ang mga kapitbahay mo, may dalang ulam.', '“Narinig naming may handa ka!” sabi nilang lahat.'] },
    { scene: 'street', mood: 'major', lines: ['Bawat plato, may kasamang chismis.', 'Sa unang pagkakataon, kumpleto ang balita at kumpleto ang handa mo.'] },
  ],
  buwaya: [
    { scene: 'bigtable', lines: ['Napakahabang mesa. Dose-dosenang upuan.', 'Kumpleto ang handa mo, kasi walang limit ang pera.'] },
    { scene: 'bigtable', lines: ['Pero bakante lahat ng upuan.', 'Mainit pa ang ham. Malamig ang bahay.', 'Baka sa susunod na taon, mag-imbita ka.'] },
  ],
};

const SRP_LINES = [
  (n, a, b) => `${n}: SRP daw ₱${a}… totoong presyo ₱${b}. Sige na nga.`,
  (n, a, b) => `${n} ₱${a} sa tarpaulin, ₱${b} sa kahera. Magkaiba ’yan, te.`,
  (n, a, b) => `Tumaas ang ${n}: ₱${a} → ₱${b}. Pasko eh.`,
];
const HAM_LINE = 'Parehong presyo, mas maliit na ham. Pa-diet daw.';
const SOLD_LINE = 'Luncheon meat: ubos na po, kanina pa.';
const DREAM_LINE = 'Sa panaginip na lang';
const BROKE_LINE = 'Kulang ang pera. Kaya pa ba ’yung mas mura?';
const TIPS = [
  'Opisyal na Budget Tip: Mas mura ang pandesal kapag mas maaga kang gising.',
  'Opisyal na Budget Tip: Ang sukli ay hindi sobra. Ito ay pang-bukas.',
  'Opisyal na Budget Tip: Maghati-hati. Kahit ang isang hotdog ay may pamilya.',
  'Opisyal na Budget Tip: Bilang ng handa ≠ saya. Pero masarap pa rin.',
  'Opisyal na Budget Tip: Magdala ng sariling bayong at pag-asa.',
  'Opisyal na Budget Tip: Kapag ubos na ang paborito mo, paborito mo na ang natira.',
];
