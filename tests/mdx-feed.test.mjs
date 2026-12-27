import test from 'node:test';
import assert from 'node:assert/strict';
import { mdxToFeedMarkdown } from '../src/lib/mdx-feed.ts';

const url = 'https://ursb.me/en/posts/sea-type/';

test('feed drops MDX imports and links interactive figures back to the post', () => {
  const out = mdxToFeedMarkdown("import Lab from './Lab.tsx';\n\nHi.\n\n<Lab lang=\"en\" name=\"Coffee\" client:load caption=\"Pick a cup.\" />\n", url, 'en');
  assert.equal(out, `\nHi.\n\n> Pick a cup. [Open the figure on the site](${url})\n`);
});

test('feed turns figures and images into absolute Markdown images', () => {
  const out = mdxToFeedMarkdown('<figure class="x">\n  <img src="/a.webp" width="1" alt="Alt" />\n  <figcaption>Cap</figcaption>\n</figure>\n\n<img src="/b.webp" alt="B" />\n', url);
  assert.equal(out, '![Alt](https://ursb.me/a.webp)\n\n*Cap*\n\n![B](https://ursb.me/b.webp)\n');
});

test('feed leaves code blocks untouched', () => {
  const code = "```js\nimport a from 'a';\n<Lab caption=\"x\" />\n```\n";
  assert.equal(mdxToFeedMarkdown(code, url), code);
});
