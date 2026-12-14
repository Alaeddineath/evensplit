/*
 * EvenSplit core logic. No dependencies.
 * All money is handled in integer cents to avoid floating point drift.
 * Works in the browser (window.EvenSplit) and in Node (module.exports).
 */
(function (root) {
  'use strict';

  /** Parse a user-typed amount like "12.5", "12,50" or "1 200.75" into cents. */
  function toCents(input) {
    if (typeof input === 'number') {
      if (!isFinite(input)) return NaN;
      return Math.round(input * 100);
    }
    var s = String(input || '').trim().replace(/[\s ]/g, '').replace(',', '.');
    if (!/^\d+(\.\d{0,2})?$/.test(s)) return NaN;
    var parts = s.split('.');
    var whole = parseInt(parts[0], 10);
    var frac = parts[1] ? parseInt((parts[1] + '00').slice(0, 2), 10) : 0;
    return whole * 100 + frac;
  }

  /** Format cents as "12.50" (sign kept for negatives). */
  function formatCents(cents) {
    var sign = cents < 0 ? '-' : '';
    var abs = Math.abs(cents);
    var whole = Math.floor(abs / 100).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
    var frac = String(abs % 100).padStart(2, '0');
    return sign + whole + '.' + frac;
  }

  /**
   * Split `cents` across `weights` (array of positive integers) so the parts
   * add up exactly to `cents`. Leftover cents go to the largest remainders,
   * ties broken by order, so the result is deterministic.
   */
  function splitByWeights(cents, weights) {
    var total = weights.reduce(function (a, b) { return a + b; }, 0);
    if (total <= 0) throw new Error('Weights must add up to more than zero');
    var parts = weights.map(function (w) { return Math.floor((cents * w) / total); });
    var given = parts.reduce(function (a, b) { return a + b; }, 0);
    var order = weights
      .map(function (w, i) { return { i: i, rem: (cents * w) % total }; })
      .sort(function (a, b) { return b.rem - a.rem || a.i - b.i; });
    for (var k = 0; given < cents; k++, given++) parts[order[k % order.length].i] += 1;
    return parts;
  }

  /**
   * Net balance per person, in cents. Positive = is owed money, negative = owes.
   * expense: { amount: cents, paidBy: name, shares: { name: weight, ... } }
   */
  function computeBalances(people, expenses) {
    var bal = {};
    people.forEach(function (p) { bal[p] = 0; });
    expenses.forEach(function (e) {
      var names = Object.keys(e.shares).filter(function (n) { return e.shares[n] > 0; });
      if (!names.length) return;
      if (!(e.paidBy in bal)) bal[e.paidBy] = 0;
      bal[e.paidBy] += e.amount;
      var parts = splitByWeights(e.amount, names.map(function (n) { return e.shares[n]; }));
      names.forEach(function (n, i) {
        if (!(n in bal)) bal[n] = 0;
        bal[n] -= parts[i];
      });
    });
    return bal;
  }

  /**
   * Turn balances into a list of transfers { from, to, amount }.
   * Greedy: the biggest debtor pays the biggest creditor until one is square.
   * Every step settles at least one person, so there are at most (people - 1)
   * transfers, and exact matches are paired first to save a transfer.
   */
  function settle(balances) {
    var debtors = [], creditors = [];
    Object.keys(balances).forEach(function (n) {
      var v = balances[n];
      if (v < 0) debtors.push({ name: n, amt: -v });
      else if (v > 0) creditors.push({ name: n, amt: v });
    });
    var transfers = [];
    // Pair exact matches first: one transfer clears two people.
    debtors.forEach(function (d) {
      var c = creditors.find(function (c) { return c.amt === d.amt && c.amt > 0; });
      if (c && d.amt > 0) {
        transfers.push({ from: d.name, to: c.name, amount: d.amt });
        c.amt = 0; d.amt = 0;
      }
    });
    var byAmt = function (a, b) { return b.amt - a.amt || (a.name < b.name ? -1 : 1); };
    for (;;) {
      debtors = debtors.filter(function (d) { return d.amt > 0; }).sort(byAmt);
      creditors = creditors.filter(function (c) { return c.amt > 0; }).sort(byAmt);
      if (!debtors.length || !creditors.length) break;
      var d = debtors[0], c = creditors[0];
      var pay = Math.min(d.amt, c.amt);
      transfers.push({ from: d.name, to: c.name, amount: pay });
      d.amt -= pay; c.amt -= pay;
    }
    return transfers;
  }

  /** Encode / decode a whole group for sharing in a URL hash. */
  function encodeState(state) {
    var json = JSON.stringify(state);
    var bytes = new TextEncoder().encode(json);
    var bin = '';
    bytes.forEach(function (b) { bin += String.fromCharCode(b); });
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  function decodeState(str) {
    var b64 = str.replace(/-/g, '+').replace(/_/g, '/');
    while (b64.length % 4) b64 += '=';
    var bin = atob(b64);
    var bytes = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return validateState(JSON.parse(new TextDecoder().decode(bytes)));
  }

  /** Check a loaded state has the expected shape; throws if not. */
  function validateState(s) {
    if (!s || !Array.isArray(s.people) || !Array.isArray(s.expenses)) throw new Error('Not an EvenSplit group');
    s.people.forEach(function (p) { if (typeof p !== 'string') throw new Error('Bad person'); });
    s.expenses.forEach(function (e) {
      if (!Number.isInteger(e.amount) || e.amount <= 0) throw new Error('Bad amount');
      if (typeof e.paidBy !== 'string' || !e.shares || typeof e.shares !== 'object') throw new Error('Bad expense');
    });
    if (typeof s.name !== 'string') s.name = 'My group';
    if (typeof s.currency !== 'string') s.currency = '';
    return s;
  }

  var api = {
    toCents: toCents,
    formatCents: formatCents,
    splitByWeights: splitByWeights,
    computeBalances: computeBalances,
    settle: settle,
    encodeState: encodeState,
    decodeState: decodeState,
    validateState: validateState
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.EvenSplit = api;
})(this);
