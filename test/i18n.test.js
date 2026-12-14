'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const I = require('../i18n.js');

const placeholders = (s) => (typeof s === 'object' ? s.one + s.other : s).match(/\{\w+\}/g)?.sort() ?? [];
const uniq = (a) => [...new Set(a)];

test('every language has every English string, with the same placeholders', () => {
  for (const lang of Object.keys(I.STRINGS)) {
    for (const [key, en] of Object.entries(I.STRINGS.en)) {
      const s = I.STRINGS[lang][key];
      assert.ok(s !== undefined && s !== '', `${lang} is missing "${key}"`);
      assert.deepEqual(uniq(placeholders(s)), uniq(placeholders(en)), `${lang}.${key} placeholders differ`);
    }
    assert.deepEqual(Object.keys(I.STRINGS[lang]).sort(), Object.keys(I.STRINGS.en).sort(), `${lang} has extra keys`);
  }
});

test('the three languages are offered, Arabic right-to-left', () => {
  assert.deepEqual(I.LANGS.map((l) => l.code), ['en', 'fr', 'ar']);
  assert.equal(I.langInfo('ar').dir, 'rtl');
  assert.equal(I.langInfo('fr').dir, 'ltr');
  assert.equal(I.langInfo('xx').code, 'en');
});

test('translate fills placeholders and plurals', () => {
  assert.equal(I.translate('en', 'pays', { from: 'Ana', to: 'Bilal' }), 'Ana pays Bilal');
  assert.equal(I.translate('fr', 'summary', { name: 'G', total: '10', n: 1 }), 'G : 10 dépensés en 1 dépense.');
  assert.equal(I.translate('fr', 'summary', { name: 'G', total: '10', n: 3 }), 'G : 10 dépensés en 3 dépenses.');
  assert.equal(I.translate('ar', 'pays', { from: 'سارة', to: 'أمين' }), 'من سارة إلى أمين');
  assert.equal(I.translate('de', 'add'), 'Add');
});

test('detect picks the first supported browser language', () => {
  assert.equal(I.detect(['ar-DZ', 'fr-FR']), 'ar');
  assert.equal(I.detect(['de-DE', 'fr-CA']), 'fr');
  assert.equal(I.detect(['de-DE']), 'en');
  assert.equal(I.detect([]), 'en');
});
