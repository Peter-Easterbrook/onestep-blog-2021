import type { Metadata } from 'next';
import BlogListing from '@/components/BlogListing';
import Pagination from '@/components/Pagination';
import { getCategories, getPosts, pageCount } from '@/lib/posts';
import { site } from '@/lib/site';

export const dynamicParams = false;

// Page 1 stays available for old links; /blog is its canonical address.
export function generateStaticParams() {
  return Array.from({ length: pageCount(getPosts()) }, (_, i) => ({ page: String(i + 1) }));
}

export async function generateMetadata({ params }: PageProps<'/blog/page/[page]'>): Promise<Metadata> {
  const { page } = await params;
  return {
    title: `All posts, page ${page}`,
    alternates: { canonical: page === '1' ? '/blog' : `/blog/page/${page}` },
  };
}

export default async function BlogPagedPage({ params }: PageProps<'/blog/page/[page]'>) {
  const page = Number((await params).page);
  const posts = getPosts();
  return (
    <BlogListing
      title="All posts"
      posts={posts.slice((page - 1) * site.postsPerPage, page * site.postsPerPage)}
      categories={getCategories(posts)}
    >
      <Pagination current={page} total={pageCount(posts)} />
    </BlogListing>
  );
}
