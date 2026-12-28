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
        <ul className="-mx-3 flex flex-wrap">
          {tabs.map((tab) => (
            <li key={tab.href}>
              <Link
                href={tab.href}
                aria-current={tab.active ? 'page' : undefined}
                className="tactile relative mb-1 flex h-11 items-center gap-2 px-3 after:absolute after:inset-x-3 after:-bottom-1.25 after:h-0.75 aria-[current=page]:font-semibold aria-[current=page]:after:bg-pencil"
              >
                {tab.color && <span aria-hidden="true" className="swatch size-3" style={{ background: tab.color }} />}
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
