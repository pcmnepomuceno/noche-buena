// cart: [{id, pts, cat}] one entry per unit bought. left: pesos left.
// Nth unit of the same item is worth pts/n^1.5, so spamming one item stays low.
function scoreTable(cart, left) {
  const seen = {};
  const cats = new Set();
  let items = 0;
  for (const c of cart) {
    seen[c.id] = (seen[c.id] || 0) + 1;
    items += c.pts / Math.pow(seen[c.id], 1.5);
    cats.add(c.cat);
  }
  items = Math.round(items);
  const balanced = cats.has('filling') && cats.has('sweet') && cats.has('drink');
  const bonus = (balanced ? 40 : 0) + (balanced && cats.has('ulam') ? 15 : 0);
  const sukli = balanced ? Math.min(10, Math.floor(left / 40)) : 0; // no reward for just not shopping
  const total = items + bonus + sukli;
  return { items, balanced, bonus, sukli, total, title: titleFor(seen, total, balanced) };
}

function titleFor(seen, total, balanced) {
  const ids = Object.keys(seen);
  if (!ids.length) return 'Hangin Lang Muna';
  if (ids.length === 1 && ids[0] === 'pandesal') return 'Pandesal Survivor';
  if (total >= 140) return 'Noche Buena Ninja';
  if (total >= 110 && balanced) return 'Diskarte Master';
  if (seen.ham && total >= 70) return 'Sana All May Ham';
  if (total >= 45) return 'Kaya Pa ’Yan';
  return 'Pa-simpleng Noche Buena';
}

if (typeof module !== 'undefined') module.exports = { scoreTable, titleFor };
