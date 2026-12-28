import Image from 'next/image';
import Link from 'next/link';
import type { Post } from '@/lib/posts';
import PostMeta from './PostMeta';

type Props = { post: Post; headingLevel?: 'h2' | 'h3'; feature?: boolean };

export default function PostCard({ post, headingLevel: Heading = 'h2', feature = false }: Props) {
  return (
    <article
      className={`card relative ${feature ? 'grid items-center gap-6 md:grid-cols-[1.35fr_1fr] md:gap-10' : ''}`}
    >
      <div className="sheet overflow-hidden rounded bg-sheet">
        <Image
          src={post.cover}
          alt=""
          width={960}
          height={640}
          sizes={
            feature
              ? '(min-width: 1216px) 660px, (min-width: 768px) 55vw, 100vw'
              : '(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw'
          }
          className="aspect-3/2 w-full object-cover"
        />
      </div>
      <div className={feature ? '' : 'mt-4'}>
        <PostMeta post={post} />
        <Heading className={feature ? 'mt-3 text-3xl lg:text-[2.75rem]' : 'mt-2 text-[1.625rem]'}>
          {/* The link covers the whole card; the category link sits above it. */}
          <Link
            href={`/blog/${post.slug}`}
            className="card-link after:absolute after:inset-0"
          >
            {post.title}
          </Link>
        </Heading>
        <p className={`mt-3 text-ink-soft ${feature ? 'text-lg' : 'line-clamp-3'}`}>{post.excerpt}</p>
      </div>
    </article>
  );
}
