import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { parse } from 'yaml';
import { courseBalance, money, bookwhenLinks } from '../src/lib/booking.ts';
import { sampleStart } from '../src/lib/dates.ts';

const read = file => readFileSync(file, 'utf8');
const { courses } = JSON.parse(read('src/content/kurse.json'));
const studio = JSON.parse(read('src/content/studio.json'));

test('Bookwhen accepts public schedule URLs and rejects malformed overrides', () => {
  assert.equal(bookwhenLinks(), null);
  assert.equal(bookwhenLinks('   '), null);
  assert.deepEqual(bookwhenLinks('https://bookwhen.com/de/mein-studio/'), {
    schedule: 'https://bookwhen.com/de/mein-studio',
    iframe: 'https://bookwhen.com/de/mein-studio/iframe'
  });
  assert.equal(bookwhenLinks('https://bookwhen.com/studio').iframe, 'https://bookwhen.com/studio/iframe');
  for (const bad of ['https://bookwhen.com.example.org/site', 'javascript:alert(1)', 'http://bookwhen.com/site',
    'https://bookwhen.com/de/studio/iframe', 'https://bookwhen.com/de/studio?private=true']) {
    assert.throws(() => bookwhenLinks(bad));
  }
});

test('Deposits use cents and never exceed the total', () => {
  assert.equal(courseBalance(9.90, 8.80), 1.10);
  assert.equal(courseBalance(144, 36), 108);
  assert.match(money(35.30), /35,30/);
  for (const bad of [-1, 0, 100, 101, NaN]) assert.throws(() => courseBalance(100, bad));
  for (const {price, deposit} of courses) assert.ok(courseBalance(price, deposit) > 0);
});

test('First sample date is next Monday in Berlin, including DST and year changes', () => {
  assert.equal(sampleStart(0, new Date('2026-12-27T18:00Z')).iso, '2026-12-28');
  assert.equal(sampleStart(5, new Date('2026-12-27T18:00Z')).iso, '2027-01-02');
  assert.equal(sampleStart(0, new Date('2026-12-27T23:10Z')).iso, '2027-01-04');
  assert.equal(sampleStart(0, new Date('2026-03-29T22:10Z')).iso, '2026-04-06');
});

test('Image references are local and every file exists', () => {
  for (const img of [studio.hero, studio.room, studio.portrait, ...courses.map(c => c.image)]) {
    assert.match(img, /^\/bilder\//);
    assert.ok(existsSync('public' + img), img);
  }
});

test('CMS definitions match content and nested list fields', () => {
  const config = parse(read('.pages.yml'));
  assert.equal(config.media.output, '/bilder');
  assert.equal(config.content.length, 5);
  function check(fields, object) {
    const keys = fields.map(f => f.name);
    for (const key of Object.keys(object)) assert.ok(keys.includes(key), key);
    for (const field of fields) {
      const value = object[field.name];
      if (field.required) assert.ok(value, field.name);
      if (field.type === 'number') assert.equal(typeof value, 'number');
      if (field.type === 'select') assert.ok(field.options.values.includes(value));
      if (field.list) {
        assert.ok(Array.isArray(value));
        for (const nested of value) check(field.fields, nested);
      }
    }
  }
  for (const entry of config.content) check(entry.fields, JSON.parse(read(entry.path)));
});

import { legalIssues } from '../src/lib/legal.ts';

test('Release checks catch unfinished legal fields, even in optional text', () => {
  const valid = file => Object.fromEntries(Object.keys(JSON.parse(read(file))).map(key => [key, 'Text']));
  const provider = {...valid('src/content/rechtliches.json'), email: 'info@studio.de', phone: '+49 1234 56789'};
  const privacy = valid('src/content/datenschutz.json');
  assert.deepEqual(legalIssues({...provider, vat: ''}, privacy), []);
  assert.deepEqual(legalIssues({...provider, vat: '[optional]'}, privacy), ['Impressum/vat']);
  assert.deepEqual(legalIssues(provider, {...privacy, hosting: 'Text [prüfen].'}), ['Datenschutz/hosting']);
  assert.ok(legalIssues({...provider, email: ''}, privacy).length);
  assert.ok(legalIssues(provider, {...privacy, cookies: undefined}).length);
});
