import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import PostMeta from '@/components/PostMeta';
import TableOfContents from '@/components/TableOfContents';
import { renderMarkdown } from '@/lib/markdown';
import { getPosts, type Post } from '@/lib/posts';

export const dynamicParams = false;

export function generateStaticParams() {
  return getPosts().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<'/blog/[slug]'>): Promise<Metadata> {
  const { slug } = await params;
  const post = getPosts().find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    authors: [{ name: post.author }],
    alternates: { canonical: `/blog/${slug}` },
    robots: { noimageindex: true, ...(post.sample && { index: false }) },
    openGraph: {
      type: 'article',
      title: post.title,
      description: post.excerpt,
      publishedTime: post.date,
      images: [post.cover],
    },
    twitter: { card: 'summary_large_image' },
  };
}

function Neighbour({ post, label }: { post?: Post; label: string }) {
  if (!post) return <span />;
  return (
    <Link href={`/blog/${post.slug}`} className="tactile my-2 -mx-3 block px-3 py-4 [&:hover>:last-child]:text-link">
      <span className="text-ink-soft">{label}</span>
      <span className="mt-1 block font-display text-2xl font-light transition-colors">
        {post.title}
      </span>
    </Link>
  );
}

export default async function PostPage({ params }: PageProps<'/blog/[slug]'>) {
  const { slug } = await params;
  const posts = getPosts();
  const index = posts.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();
  const post = posts[index];
  const { html, headings } = await renderMarkdown(post.content);
  const hasToc = headings.length > 1;

  return (
    <div className="wrap pt-12 lg:pt-16">
      <article>
        <header className="max-w-4xl">
          <PostMeta post={post} />
          <h1 className="mt-4 text-[clamp(2.25rem,5vw,3.75rem)]">{post.title}</h1>
          <p className="mt-4 max-w-[60ch] text-xl text-ink-soft">{post.excerpt}</p>
          <p className="mt-4">
            By {post.author}, {post.minutes} min read
          </p>
        </header>
        <Image
          src={post.cover}
          alt=""
          width={1200}
          height={600}
          preload
          sizes="(min-width: 1216px) 1136px, 100vw"
          className="mt-8 aspect-3/2 w-full rounded bg-sheet object-cover md:aspect-5/2"
        />
        <div className="mt-10 grid gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,43rem)_16rem] lg:justify-between">
          {hasToc && (
            <aside className="lg:order-2">
              <TableOfContents headings={headings} />
            </aside>
          )}
          <div className="min-w-0 max-w-172">
            {post.sample && (
              <p className="mb-8 rounded bg-sheet px-5 py-4">
                <strong className="text-pencil">Sample post.</strong> The text below is placeholder content.
              </p>
            )}
            <div className="prose" dangerouslySetInnerHTML={{ __html: html }} />
          </div>
        </div>
      </article>
      <nav
        aria-label="More posts"
        className="mt-16 grid gap-x-8 border-y border-rule sm:grid-cols-2 sm:[&>:last-child]:text-right"
      >
        <Neighbour post={posts[index + 1]} label="Older post" />
        <Neighbour post={posts[index - 1]} label="Newer post" />
      </nav>
    </div>
  );
}
