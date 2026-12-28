import { Marked, type Tokens } from 'marked';
import { bundledLanguages, codeToHtml } from 'shiki';
import { slugify } from './posts';

export type Heading = { id: string; text: string; depth: number };

const stripTags = (html: string) =>
  html
    .replace(/<[^>]+>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");

/** Renders a post body at build time; no highlighting code reaches the browser. */
export async function renderMarkdown(source: string) {
  const headings: Heading[] = [];
  const used = new Map<string, number>();
  const highlighted = new WeakMap<object, string>();

  const marked = new Marked({ async: true });

  // The page title is the only h1, so demote everything if the body has its own.
  const shift = marked.lexer(source).some((t) => t.type === 'heading' && t.depth === 1) ? 1 : 0;

  marked.use({
    async walkTokens(token) {
      if (token.type !== 'code') return;
      const lang = (token.lang ?? '').split(/\s/)[0];
      highlighted.set(
        token,
        await codeToHtml(token.text, {
          lang: lang in bundledLanguages ? lang : 'text',
          themes: { light: 'github-light-high-contrast', dark: 'github-dark-high-contrast' },
          defaultColor: 'light-dark()',
        })
      );
    },
    renderer: {
      code(token: Tokens.Code) {
        return highlighted.get(token) ?? false;
      },
      heading({ tokens, depth }: Tokens.Heading) {
        const html = this.parser.parseInline(tokens);
        const text = stripTags(html);
        const base = slugify(text) || 'section';
        const seen = used.get(base) ?? 0;
        used.set(base, seen + 1);
        const id = seen ? `${base}-${seen + 1}` : base;
        const level = Math.min(6, depth + shift);
        headings.push({ id, text, depth: level });
        return `<h${level} id="${id}">${html}</h${level}>\n`;
      },
    },
  });

  const html = (await marked.parse(source))
    .replaceAll('<table>', '<div class="table-scroll" tabindex="0"><table>')
    .replaceAll('</table>', '</table></div>');

  return { html, headings: headings.filter((h) => h.depth <= 3) };
}
