import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { site } from './site';

const postsDir = path.join(process.cwd(), 'posts');

export type Post = {
  slug: string;
  title: string;
  /** ISO calendar date, e.g. 2021-05-08 */
  date: string;
  excerpt: string;
  cover: string;
  category: string;
  author: string;
  /** Placeholder content: labelled in the UI and kept out of search engines. */
  sample: boolean;
  minutes: number;
  content: string;
};

export type Category = { name: string; slug: string; count: number };

export const slugify = (text: string) =>
  text
    .toLowerCase()
    .trim()
    .replace(/[^\p{L}\p{N}]+/gu, '-')
    .replace(/^-|-$/g, '');

function toIsoDate(value: unknown, file: string): string {
  // Unquoted YAML dates arrive as UTC Date objects.
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  const text = String(value);
  if (/^\d{4}-\d{2}-\d{2}/.test(text)) return text.slice(0, 10);
  const parsed = new Date(`${text} UTC`);
  if (Number.isNaN(parsed.getTime())) {
    throw new Error(`posts/${file}: cannot read date "${text}"`);
  }
  return parsed.toISOString().slice(0, 10);
}

function readPost(file: string): Post {
  const { data, content } = matter(
    fs.readFileSync(path.join(postsDir, file), 'utf-8')
  );
  for (const field of ['title', 'date', 'excerpt', 'cover_image', 'category', 'author']) {
    if (!data[field]) {
      throw new Error(`posts/${file}: missing "${field}" in frontmatter`);
    }
  }
  return {
    slug: file.replace(/\.md$/, ''),
    title: data.title,
    date: toIsoDate(data.date, file),
    excerpt: data.excerpt,
    cover: data.cover_image,
    category: data.category,
    author: data.author,
    sample: data.sample === true,
    minutes: Math.max(1, Math.round(content.split(/\s+/).length / 220)),
    content,
  };
}

/** All posts, newest first. */
export function getPosts(): Post[] {
  return fs
    .readdirSync(postsDir)
    .filter((file) => file.endsWith('.md'))
    .map(readPost)
    .sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
}

export function getCategories(posts = getPosts()): Category[] {
  const counts = new Map<string, number>();
  for (const { category } of posts) {
    counts.set(category, (counts.get(category) ?? 0) + 1);
  }
  return [...counts]
    .map(([name, count]) => ({ name, slug: slugify(name), count }))
    .sort((a, b) => a.name.localeCompare(b.name));
}

export const pageCount = (posts: Post[]) =>
  Math.max(1, Math.ceil(posts.length / site.postsPerPage));

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
