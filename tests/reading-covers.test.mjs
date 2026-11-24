import assert from 'node:assert/strict';
import test from 'node:test';
import { repairReadingCovers } from '../src/lib/reading-covers.ts';

const item = (id, cover_url, cover_url_en) => ({ id, slug: `s-${id}`, cover_url, cover_url_en });

function checker(okUrls) {
  const calls = [];
  const check = async (url) => {
    calls.push(url);
    return okUrls.has(url);
  };
  return { check, calls };
}

test('keeps items whose covers all load, untouched', async () => {
  const { check } = checker(new Set(['zh1', 'en1']));
  const { items, warnings } = await repairReadingCovers([item(1, 'zh1', 'en1')], check);
  assert.deepEqual(items, [item(1, 'zh1', 'en1')]);
  assert.deepEqual(warnings, []);
});

test('falls back to the English cover when the Chinese one is missing', async () => {
  const { check } = checker(new Set(['en1']));
  const { items, warnings } = await repairReadingCovers([item(1, 'zh1', 'en1')], check);
  assert.equal(items[0].cover_url, 'en1');
  assert.equal(items[0].cover_url_en, 'en1');
  assert.equal(warnings.length, 1);
  assert.match(warnings[0], /s-1/);
});

test('falls back to the Chinese cover when the English one is missing', async () => {
  const { check } = checker(new Set(['zh1']));
  const { items } = await repairReadingCovers([item(1, 'zh1', 'en1')], check);
  assert.equal(items[0].cover_url, 'zh1');
  assert.equal(items[0].cover_url_en, 'zh1');
});

test('drops items with no loadable cover and keeps the rest in order', async () => {
  const { check } = checker(new Set(['zh2', 'zh3']));
  const { items, warnings } = await repairReadingCovers(
    [item(1, 'zh1', 'en1'), item(2, 'zh2', null), item(3, 'zh3', 'zh3')],
    check,
  );
  assert.deepEqual(items.map((i) => i.id), [2, 3]);
  assert.equal(warnings.length, 1);
  assert.match(warnings[0], /dropped/);
});

test('checks each distinct URL only once', async () => {
  const { check, calls } = checker(new Set(['shared']));
  await repairReadingCovers([item(1, 'shared', 'shared'), item(2, 'shared', null)], check);
  assert.deepEqual(calls, ['shared']);
});
