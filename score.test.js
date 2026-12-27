const assert = require('assert');
const { scoreTable } = require('./score.js');
const u = (id, pts, cat, n = 1) => Array.from({ length: n }, () => ({ id, pts, cat }));

const pan = scoreTable(u('pandesal', 6, 'filling', 12), 20);
assert.strictEqual(pan.title, 'Pandesal Survivor');
assert(pan.total < 20, 'pandesal-only must score low, got ' + pan.total);

const good = scoreTable([
  ...u('spaghetti', 22, 'filling'), ...u('ham', 30, 'ulam'),
  ...u('fruit', 14, 'sweet'), ...u('soft', 12, 'drink'),
], 40);
assert(good.balanced && good.bonus === 55);
assert(good.total > pan.total * 5);
assert.strictEqual(good.title, 'Diskarte Master');

assert.strictEqual(scoreTable([], 500).title, 'Hangin Lang Muna');
assert.strictEqual(scoreTable([], 500).sukli, 0, 'no sukli for unbalanced table');
const one = scoreTable(u('pandesal', 6, 'filling'), 460);
assert(one.total < pan.total + 1 && one.total <= 6, 'one pandesal must not get sukli');
const bal = scoreTable([...u('pandesal', 6, 'filling'), ...u('fruit', 14, 'sweet'), ...u('soft', 12, 'drink')], 305);
assert.strictEqual(bal.sukli, 7);
const manok = scoreTable([...u('manok', 30, 'ulam'), ...u('fruit', 14, 'sweet'), ...u('pandesal', 6, 'filling')], 40);
assert(manok.total < good.total * 0.6, 'lechon manok must not win, got ' + manok.total);
console.log('score tests ok');
