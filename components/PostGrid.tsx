import type { Post } from '@/lib/posts';
import PostCard from './PostCard';

export default function PostGrid({ posts, headingLevel }: { posts: Post[]; headingLevel?: 'h2' | 'h3' }) {
  return (
    <ul className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
      {posts.map((post) => (
        <li key={post.slug}>
          <PostCard post={post} headingLevel={headingLevel} />
        </li>
      ))}
    </ul>
  );
}
