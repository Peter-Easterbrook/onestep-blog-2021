import { renderMarkdown } from '@/lib/markdown';
import { getPosts } from '@/lib/posts';

// Written once per build, so search can never fall behind the posts.
export const dynamic = 'force-static';

export type SearchEntry = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  headings: string;
};

export async function GET() {
  const entries: SearchEntry[] = await Promise.all(
    getPosts().map(async ({ slug, title, excerpt, category, content }) => ({
      slug,
      title,
      excerpt,
      category,
      headings: (await renderMarkdown(content)).headings.map((h) => h.text).join(' '),
    }))
  );
  return Response.json(entries);
}
