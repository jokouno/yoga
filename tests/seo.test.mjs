import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { asJsonLd, homeDescription, publicPaths, studioSchema } from '../src/lib/seo.ts';

const read = file => JSON.parse(readFileSync('src/content/' + file + '.json', 'utf8'));
const studio = read('studio');
const { courses } = read('kurse');
const site = new URL('https://studio.example/');

test('Discovery is restricted to public pages and follows CMS changes', () => {
  assert.deepEqual(publicPaths(courses, false), []);
  const added = [...courses, { id: 'neuer-kurs' }];
  const paths = publicPaths(added, true);
  assert.deepEqual(paths, ['/', ...added.map(c => '/kurse/' + c.id + '/')]);
  assert.equal(new Set(paths).size, paths.length);
  assert.ok(courses.every(c => /^[a-z0-9-]+$/.test(c.id)));
});

test('Local SEO uses a real public venue only after release', () => {
  const full = { ...studio, street: 'Musterstraße 1', postalCode: '12345' };
  const draft = studioSchema(full, site, true);
  assert.equal(draft['@type'], 'Organization');
  assert.equal(draft.areaServed.name, studio.address);
  assert.equal(draft.address, undefined);
  assert.equal(studioSchema({ ...full, street: '' }, site, false).address, undefined);
  assert.equal(studioSchema({ ...full, postalCode: '' }, site, false).address, undefined);
  const local = studioSchema(full, site, false);
  assert.equal(local.address.streetAddress, full.street);
  assert.equal(local.address.addressLocality, full.address);
  assert.equal(local.address.postalCode, full.postalCode);
});

test('Description fallback and JSON-LD safely handle CMS text', () => {
  const auto = homeDescription({ ...studio, description: '' }, courses);
  for (const word of [studio.teacher, studio.address, courses[0].title]) assert.ok(auto.includes(word));
  assert.equal(homeDescription({ ...studio, description: ' Eigener Text ' }, courses), 'Eigener Text');
  const obj = { name: '</script><img src=x>', place: 'Schön & ruhig' };
  assert.ok(!asJsonLd(obj).includes('<'));
  assert.deepEqual(JSON.parse(asJsonLd(obj)), obj);
});
