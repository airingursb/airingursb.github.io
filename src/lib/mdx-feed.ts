/**
 * Feeds render post bodies with plain Markdown, which would print MDX imports and
 * components as text. Swap them for what a feed reader can show: a link to each
 * interactive figure, and ordinary images with absolute URLs.
 */
export function mdxToFeedMarkdown(body: string, postUrl: string, lang: 'zh' | 'en' = 'zh'): string {
  const attr = (tag: string, name: string) => tag.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1] ?? '';
  const image = (tag: string) => `![${attr(tag, 'alt')}](${new URL(attr(tag, 'src'), postUrl).href})`;
  // Leave fenced code alone: it may legitimately contain imports or JSX.
  return body
    .split(/(^```[\s\S]*?^```)/m)
    .map((part, i) =>
      i % 2
        ? part
        : part
            .replace(/^import .+ from .+;\n/gm, '')
            .replace(/<figure[^>]*>\s*(<img[^>]*>)\s*<figcaption>([\s\S]*?)<\/figcaption>\s*<\/figure>/g, (_, img, caption) => `${image(img)}\n\n*${caption}*`)
            .replace(/^<img[^>]*>$/gm, image)
            .replace(/^<[A-Z]\w*\s[^\n]*\/>$/gm, (tag) => {
              const label = lang === 'en' ? 'Open the figure on the site' : '到网页上查看这张图';
              return `> ${attr(tag, 'caption')} [${label}](${postUrl})`;
            }),
    )
    .join('');
}
