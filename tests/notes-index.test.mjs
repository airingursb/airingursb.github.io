import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { splitTitle } from '../src/lib/field-notes.ts';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

test('every published note has a plate for the /notes wall', () => {
  for (const dir of ['src/content/notes', 'src/content/notes/en']) {
    for (const file of readdirSync(new URL(`../${dir}`, import.meta.url)).filter((f) => f.endsWith('.mdx'))) {
      const frontmatter = read(`${dir}/${file}`).split('---\n')[1];
      if (/^(draft: true|public: false)/m.test(frontmatter)) continue;
      const cover = frontmatter.match(/^cover: ["']?([^"'\n]+)/m)?.[1];
      assert.ok(cover && existsSync(new URL(`../public${cover}`, import.meta.url)), `${dir}/${file}: ${cover}`);
    }
  }
});

test('card titles split into headline and subtitle', () => {
  assert.deepEqual(splitTitle('一次 TLS 握手的一生 —— TLS 1.3 协议全景'), { main: '一次 TLS 握手的一生', sub: 'TLS 1.3 协议全景' });
  assert.deepEqual(splitTitle('从 Kopi 到 Nguyễn：东南亚互联网的文字设计'), { main: '从 Kopi 到 Nguyễn', sub: '东南亚互联网的文字设计' });
  assert.deepEqual(splitTitle('Claude 101: An Interactive Tour'), { main: 'Claude 101', sub: 'An Interactive Tour' });
  assert.deepEqual(splitTitle('用控制论理解 AI Coding'), { main: '用控制论理解 AI Coding', sub: '' });
});
