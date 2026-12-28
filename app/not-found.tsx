import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <div className="wrap pt-20 lg:pt-28">
      <h1 className="text-4xl lg:text-6xl">This page isn’t on the plans</h1>
      <p className="mt-5 max-w-[50ch] text-xl text-ink-soft">
        The address may be mistyped, or the post may have moved. Search with Ctrl K, or start from the full list.
      </p>
      <Link
        href="/blog"
        className="sheet sheet-button mt-8 inline-flex h-12 items-center rounded bg-blueprint px-6 text-lg text-white [--sheet-shadow:var(--rule)]"
      >
        See all posts
      </Link>
    </div>
  );
}
