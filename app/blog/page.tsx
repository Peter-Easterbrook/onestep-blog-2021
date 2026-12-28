import type { Metadata } from 'next';
import BlogListing from '@/components/BlogListing';
import Pagination from '@/components/Pagination';
import { getCategories, getPosts, pageCount } from '@/lib/posts';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'All posts',
  alternates: { canonical: '/blog' },
};

export default function BlogPage() {
  const posts = getPosts();
  return (
    <BlogListing
      title="All posts"
      posts={posts.slice(0, site.postsPerPage)}
      categories={getCategories(posts)}
    >
      <Pagination current={1} total={pageCount(posts)} />
    </BlogListing>
  );
}
