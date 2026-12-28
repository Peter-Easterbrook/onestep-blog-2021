import type { Metadata } from 'next';
import Link from 'next/link';
import Hero from '@/components/Hero';
import PostCard from '@/components/PostCard';
import PostGrid from '@/components/PostGrid';
import { getPosts } from '@/lib/posts';

export const metadata: Metadata = { alternates: { canonical: '/' } };

export default function HomePage() {
  const [latest, ...rest] = getPosts();
  return (
    <>
      <Hero />
      {/* The home page is set lighter than the rest: labels at 400, not 600. */}
      <div className="wrap [--font-weight-semibold:400]">
        <section aria-labelledby="latest" className="pt-16">
          <h2 id="latest" className="mb-6 text-3xl">
            Latest post
          </h2>
          {latest && <PostCard post={latest} headingLevel="h3" feature />}
        </section>
        <section aria-labelledby="recent" className="mt-16 border-t border-rule pt-10">
          <div className="mb-6 flex items-baseline justify-between gap-4">
            <h2 id="recent" className="text-3xl">
              More recent posts
            </h2>
            <Link href="/blog" className="tactile -mr-3 px-3 py-2 text-link">
              All posts
            </Link>
          </div>
          <PostGrid posts={rest.slice(0, 3)} headingLevel="h3" />
        </section>
      </div>
    </>
  );
}
