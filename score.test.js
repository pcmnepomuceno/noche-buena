const assert = require('assert');
const { scoreTable } = require('./score.js');
const u = (id, pts, cat, n = 1) => Array.from({ length: n }, () => ({ id, pts, cat }));

const pan = scoreTable(u('pandesal', 6, 'filling', 12), 20);
assert.strictEqual(pan.title, 'Pandesal Survivor');
assert(pan.total < 30, 'pandesal-only must score low, got ' + pan.total);

const good = scoreTable([
  ...u('spaghetti', 22, 'filling'), ...u('ham', 30, 'ulam'),
  ...u('fruit', 14, 'sweet'), ...u('soft', 12, 'drink'),
], 40);
assert(good.balanced && good.bonus === 40);
assert(good.total > pan.total * 3);
assert.strictEqual(good.title, 'Diskarte Master');

assert.strictEqual(scoreTable([], 500).title, 'Hangin Lang Muna');
assert.strictEqual(scoreTable([], 500).sukli, 15, 'sukli capped at 15');
console.log('score tests ok');
