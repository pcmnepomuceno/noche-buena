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
  { id: 'buwaya', budget: 50000, name: 'Buwaya', blurb: 'Sobra-sobra ang “budget”.',
    open: 'Ang dami mong “budget” ngayong taon. ₱50,000, walang tanong-tanong. Kunin mo na lahat.' },
];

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
