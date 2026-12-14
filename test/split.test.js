'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const S = require('../split.js');

const sum = (o) => Object.values(o).reduce((a, b) => a + b, 0);

// Apply transfers to balances; everyone should end at zero.
function applyTransfers(bal, transfers) {
  const b = { ...bal };
  for (const t of transfers) { b[t.from] += t.amount; b[t.to] -= t.amount; }
  return b;
}

test('toCents parses common formats', () => {
  assert.equal(S.toCents('12'), 1200);
  assert.equal(S.toCents('12.5'), 1250);
  assert.equal(S.toCents('12,05'), 1205);
  assert.equal(S.toCents('1 200.75'), 120075);
  assert.ok(Number.isNaN(S.toCents('abc')));
  assert.ok(Number.isNaN(S.toCents('1.234')));
  assert.ok(Number.isNaN(S.toCents('-5')));
});

test('formatCents', () => {
  assert.equal(S.formatCents(0), '0.00');
  assert.equal(S.formatCents(5), '0.05');
  assert.equal(S.formatCents(123456789), '1 234 567.89');
  assert.equal(S.formatCents(-1050), '-10.50');
});

test('splitByWeights always adds up exactly', () => {
  assert.deepEqual(S.splitByWeights(1000, [1, 1, 1]), [334, 333, 333]);
  assert.deepEqual(S.splitByWeights(100, [2, 1, 1]), [50, 25, 25]);
  for (let i = 0; i < 500; i++) {
    const cents = Math.floor(Math.random() * 100000);
    const w = Array.from({ length: 1 + Math.floor(Math.random() * 8) }, () => 1 + Math.floor(Math.random() * 5));
    const parts = S.splitByWeights(cents, w);
    assert.equal(parts.reduce((a, b) => a + b, 0), cents);
    parts.forEach((p) => assert.ok(p >= 0));
  }
});

test('balances: simple dinner', () => {
  const bal = S.computeBalances(['Ana', 'Bilal', 'Chloe'], [
    { amount: 9000, paidBy: 'Ana', shares: { Ana: 1, Bilal: 1, Chloe: 1 } }
  ]);
  assert.deepEqual(bal, { Ana: 6000, Bilal: -3000, Chloe: -3000 });
  assert.equal(sum(bal), 0);
});

test('payer not in the split is owed the full amount', () => {
  const bal = S.computeBalances(['Ana', 'Bilal'], [
    { amount: 2000, paidBy: 'Ana', shares: { Bilal: 1 } }
  ]);
  assert.deepEqual(bal, { Ana: 2000, Bilal: -2000 });
});

test('settle produces transfers that zero everyone out', () => {
  const people = ['Ana', 'Bilal', 'Chloe', 'Dina'];
  const expenses = [
    { amount: 12000, paidBy: 'Ana', shares: { Ana: 1, Bilal: 1, Chloe: 1, Dina: 1 } },
    { amount: 4500, paidBy: 'Bilal', shares: { Bilal: 1, Chloe: 1, Dina: 1 } },
    { amount: 3001, paidBy: 'Dina', shares: { Ana: 2, Dina: 1 } }
  ];
  const bal = S.computeBalances(people, expenses);
  const tr = S.settle(bal);
  const after = applyTransfers(bal, tr);
  Object.values(after).forEach((v) => assert.equal(v, 0));
  assert.ok(tr.length <= people.length - 1);
  tr.forEach((t) => assert.ok(t.amount > 0));
});

test('settle pairs exact matches into one transfer each', () => {
  const tr = S.settle({ A: 500, B: -500, C: 300, D: -300 });
  assert.equal(tr.length, 2);
});

test('settle randomized: always balanced, at most n-1 transfers', () => {
  for (let run = 0; run < 300; run++) {
    const n = 2 + Math.floor(Math.random() * 9);
    const people = Array.from({ length: n }, (_, i) => 'P' + i);
    const expenses = Array.from({ length: 1 + Math.floor(Math.random() * 15) }, () => {
      const shares = {};
      people.forEach((p) => { if (Math.random() < 0.7) shares[p] = 1 + Math.floor(Math.random() * 3); });
      if (!Object.keys(shares).length) shares[people[0]] = 1;
      return { amount: 1 + Math.floor(Math.random() * 50000), paidBy: people[Math.floor(Math.random() * n)], shares };
    });
    const bal = S.computeBalances(people, expenses);
    assert.equal(sum(bal), 0);
    const tr = S.settle(bal);
    assert.ok(tr.length <= n - 1, `too many transfers: ${tr.length} for ${n}`);
    Object.values(applyTransfers(bal, tr)).forEach((v) => assert.equal(v, 0));
  }
});

test('share links round-trip, including non-ASCII names', () => {
  const state = {
    name: 'Voyage à Béjaïa', currency: 'DA', people: ['Amine', 'Sara', 'Yacine'],
    expenses: [{ id: 'x', desc: 'Hôtel', amount: 1500000, paidBy: 'Sara', shares: { Amine: 1, Sara: 1, Yacine: 1 }, date: '2026-12-14' }]
  };
  const code = S.encodeState(state);
  assert.match(code, /^[A-Za-z0-9_-]+$/);
  assert.deepEqual(S.decodeState(code), state);
});

test('decodeState rejects junk', () => {
  assert.throws(() => S.decodeState(S.encodeState({ hello: 1 })));
  assert.throws(() => S.decodeState(S.encodeState({ people: [], expenses: [{ amount: -1, paidBy: 'a', shares: {} }] })));
});
