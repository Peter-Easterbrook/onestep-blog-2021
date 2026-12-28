import Link from 'next/link';
import type { Category, Post } from '@/lib/posts';
import { categoryColor } from '@/lib/site';
import PostGrid from './PostGrid';

type Props = {
  title: string;
  posts: Post[];
  categories: Category[];
  activeCategory?: string;
  children?: React.ReactNode;
};

/** Shared by the paginated post list and the category pages. */
export default function BlogListing({ title, posts, categories, activeCategory, children }: Props) {
  const tabs = [
    { name: 'All', href: '/blog', active: !activeCategory, color: '' },
    ...categories.map((c) => ({
      name: `${c.name} (${c.count})`,
      href: `/blog/category/${c.slug}`,
      active: c.slug === activeCategory,
      color: categoryColor(c.name),
    })),
  ];
  return (
    <div className="wrap pt-12 lg:pt-16">
      <h1 className="text-4xl lg:text-5xl">{title}</h1>
      <nav aria-label="Categories" className="mt-6 mb-10 border-b border-rule">
        <ul className="flex flex-wrap gap-x-6">
          {tabs.map((tab) => (
            <li key={tab.href}>
              <Link
                href={tab.href}
                aria-current={tab.active ? 'page' : undefined}
                className="-mb-px flex h-11 items-center gap-2 border-b-3 border-transparent hover:border-rule aria-[current=page]:border-pencil aria-[current=page]:font-semibold"
              >
                {tab.color && <span aria-hidden="true" className="size-3" style={{ background: tab.color }} />}
                {tab.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <PostGrid posts={posts} />
      {children}
    </div>
  );
}
