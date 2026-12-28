import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import BlogListing from '@/components/BlogListing';
import { getCategories, getPosts, slugify } from '@/lib/posts';

export const dynamicParams = false;

export function generateStaticParams() {
  return getCategories().map(({ slug }) => ({ category: slug }));
}

export async function generateMetadata({ params }: PageProps<'/blog/category/[category]'>): Promise<Metadata> {
  const { category } = await params;
  const name = getCategories().find((c) => c.slug === category)?.name;
  return {
    title: `${name} posts`,
    alternates: { canonical: `/blog/category/${category}` },
  };
}

export default async function CategoryPage({ params }: PageProps<'/blog/category/[category]'>) {
  const { category } = await params;
  const posts = getPosts();
  const categories = getCategories(posts);
  const current = categories.find((c) => c.slug === category);
  if (!current) notFound();
  return (
    <BlogListing
      title={`${current.name} posts`}
      posts={posts.filter((post) => slugify(post.category) === category)}
      categories={categories}
      activeCategory={category}
    />
  );
}
