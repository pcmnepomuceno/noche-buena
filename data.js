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
    open: 'Kakauwi lang mula night shift. Pagod, pero may ₱500 at may Noche Buena pang dapat ihanda.' },
  { id: 'parent', budget: 500, name: 'Magulang', blurb: 'May batang gising pa.',
    open: 'Gising pa ang bata at hinihintay ang handa. ₱500 lang ang laman ng bulsa. Kaya ’yan.' },
  { id: 'alone', budget: 500, name: 'Mag-isa ngayong taon', blurb: 'Tahimik ang bahay.',
    open: 'Tahimik ang bahay ngayong taon. Pero Noche Buena pa rin, kaya mamimili ka pa rin.' },
  { id: 'ofw', budget: 500, name: 'OFW', blurb: 'Naka-video call lang.',
    open: 'Nasa malayo ka, naka-video call. “Pa, nag-buffer ka po.” Ikaw pa rin ang bahala sa handa nila: ₱500.' },
  { id: 'bida', budget: 500, name: 'Ang Bida', blurb: 'Probinsyano sa Maynila.',
    open: 'Isang probinsyano sa gitna ng Maynila. Mag-isa, walang takot, ₱500 sa bulsa. Ito na ang huling misyon.' },
  { id: 'ninong', budget: 500, name: 'Ninong', blurb: 'Nagtatago sa inaanak.',
    open: 'Nagtatago ka sa likod ng halaman. Paparating ang mga inaanak, nakalahad ang kamay. ₱500 ang meron ka, hindi ₱500 bawat bata.' },
  { id: 'marites', budget: 500, name: 'Marites', blurb: 'Alam ang handa ng lahat.',
    open: 'Kilala mo ang handa ng bawat kapitbahay: sino ang may ham, sino ang puro pandesal. Ngayon, handa mo naman ang pag-uusapan.' },
  { id: 'buwaya', budget: 50000, name: 'Buwaya', blurb: 'Sobra-sobra ang “budget”.',
    open: 'Ang dami mong “budget” ngayong taon. ₱50,000, walang tanong-tanong. Kunin mo na lahat.' },
];

// ending beats: scene key, lines (a leading '!' makes the line big), optional sepia memory look
const ENDINGS = {
  night: [
    { scene: 'table', lines: ['Madaling-araw na. Inilatag mo ang handa sa maliit na mesa.', 'Isang plato lang ang nakasalang. Okay lang.'] },
    { scene: 'door', lines: ['!Tok-tok-tok.', 'Si kasamahan mo sa shift, may dalang pancit mula sa canteen.', '“Nakita kong may ilaw pa. Sabay na tayo?”'] },
    { scene: 'table', lines: ['Dalawa kayong kumain habang sumisikat ang araw.', 'Pasko na. Pahinga muna.'] },
  ],
  parent: [
    { scene: 'table', lines: ['Nasa mesa na ang lahat ng kaya ng ₱500.', 'Nakatingin ang bata sa spaghetti. Parang mas malaki pa sa ilaw ng parol.'] },
    { scene: 'door', lines: ['!Tok-tok-tok.', 'Si Lola, may dalang pancit.', '“Hindi ko matiis, apo. Sama ako.”'] },
    { scene: 'table', lines: ['Dagdag na upuan, dagdag na kwento.', 'Sapat ang handa. Sobra pa ang ingay.'] },
  ],
  alone: [
    { scene: 'memory', sepia: true, lines: ['Naalala mo ang mga Noche Buena noon.', 'Mahabang mesa. Ingay ng mga tito at tita.'] },
    { scene: 'memory', sepia: true, lines: ['Paputok sa labas. Parol sa bintana.', 'Laging may nagsasabing “Kain ka pa.”'] },
    { scene: 'table', lines: ['Ngayon, tahimik. Isang plato, isang baso.', 'Pero nakahain pa rin.'] },
    { scene: 'door', lines: ['!Tok-tok-tok.', 'Ang kapitbahay, may dalang bibingka.', '“Naamoy ko ang handa mo. Pwede bang makisabay?”'] },
    { scene: 'table', lines: ['Dalawang plato na ngayong Noche Buena.', 'Sapat na. Kain na.'] },
  ],
  ofw: [
    { scene: 'table', mood: 'minor', lines: ['Ikaw ang namili ng handa, mula sa malayo.', 'Nag-lag ang video call. Frozen ang mukha mo sa screen nila, nakanganga pa.'] },
    { scene: 'call', mood: 'major', lines: ['!Biglang bumalik ang signal.', 'Kumakaway ang buong pamilya. Si bunso, halos nakadikit na sa camera.', '“Pa, may tinira kaming plato para sa iyo!”'] },
    { scene: 'call', mood: 'major', lines: ['Nakatakip ang isang plato sa mesa nila, para sa iyo.', 'Magkaiba ang oras, pero sabay kayong kumain.'] },
  ],
  bida: [
    { scene: 'table', mood: 'minor', lines: ['Tapos na ang misyon: kumpleto ang handa.', 'Wala nang kalaban. Maliban sa traffic pauwi.'] },
    { scene: 'bus', mood: 'minor', lines: ['Bumaba ka ng bus sa tapat ng bahay.', 'Slow-motion ang lakad, may hangin pa sa buhok mo.', 'Walang nakakaalam na kinakabahan ka.'] },
    { scene: 'door', mood: 'major', lines: ['!Tok-tok.', 'Si Nanay, nasa pinto, may hawak na mainit na kanin.', '“Anak, kain na. Kanina pa nakasalang ’yan.”', 'Nawala ang bida. Anak na lang ang naiwan.'] },
  ],
  ninong: [
    { scene: 'hide', mood: 'minor', lines: ['Nasa likod ka ng sofa. Nanlalaki ang mata mo, pinipigil ang hininga.', 'Ang kalaban mo: maliliit na yabag at ang listahan ng inaanak.'] },
    { scene: 'kid', mood: 'major', lines: ['!Nahanap ka.', 'Ang pinakamaliit mong inaanak, may hawak na plato.', '“Ninong, kain po. Tinirhan ka namin ng ham.”'] },
    { scene: 'table', mood: 'major', lines: ['Umupo ka sa gitna ng mga bata. Ikaw pala ang pinaglilingkuran.', 'Lumabas din ang pitaka mo. Dahan-dahan.'] },
  ],
  marites: [
    { scene: 'table', mood: 'minor', lines: ['Handa na ang mesa mo. Handa ka na rin sa mga komento ng kapitbahay.', 'Bukas ang bintana. Para sa hangin, syempre.'] },
    { scene: 'street', mood: 'major', lines: ['!Tok-tok-tok. Tok-tok-tok. Tok-tok-tok.', 'Isa-isang dumating ang buong kalye, may dalang ulam.', '“Narinig namin ang handa mo!” sabay-sabay nilang sabi.'] },
    { scene: 'street', mood: 'major', lines: ['Bawat plato, may kasamang chismis.', 'Sa unang pagkakataon, kumpleto ang balita at kumpleto ang handa.'] },
  ],
  buwaya: [
    { scene: 'bigtable', lines: ['Napakahabang mesa. Dose-dosenang upuan.', 'Kumpleto ang handa, kasi walang limitasyon.'] },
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
