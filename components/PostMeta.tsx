import Link from 'next/link';
import { formatDate, slugify, type Post } from '@/lib/posts';
import { categoryColor } from '@/lib/site';

export function CategoryLink({ name }: { name: string }) {
  return (
    <Link
      href={`/blog/category/${slugify(name)}`}
      className="relative z-1 inline-flex items-center gap-2 font-semibold underline-offset-4 hover:underline"
    >
      <span aria-hidden="true" className="size-3" style={{ background: categoryColor(name) }} />
      {name}
    </Link>
  );
}

export default function PostMeta({ post }: { post: Post }) {
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
      <CategoryLink name={post.category} />
      <time dateTime={post.date} className="text-ink-soft">
        {formatDate(post.date)}
      </time>
      {post.sample && <span className="font-semibold text-pencil">Sample</span>}
    </div>
  );
}
