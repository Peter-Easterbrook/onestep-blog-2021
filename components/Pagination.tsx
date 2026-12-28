import Link from 'next/link';

const pageHref = (page: number) => (page === 1 ? '/blog' : `/blog/page/${page}`);

export default function Pagination({ current, total }: { current: number; total: number }) {
  if (total < 2) return null;
  const item = 'grid h-11 min-w-11 place-items-center rounded px-3 hover:bg-sheet';
  return (
    <nav aria-label="Pages" className="mt-14 border-t border-rule pt-6">
      <ul className="flex flex-wrap items-center justify-center gap-1">
        {current > 1 && (
          <li>
            <Link href={pageHref(current - 1)} rel="prev" className={item}>
              Newer
            </Link>
          </li>
        )}
        {Array.from({ length: total }, (_, i) => i + 1).map((page) => (
          <li key={page}>
            <Link
              href={pageHref(page)}
              aria-label={`Page ${page}`}
              aria-current={page === current ? 'page' : undefined}
              className={`${item} aria-[current=page]:bg-blueprint aria-[current=page]:font-normal aria-[current=page]:text-white`}
            >
              {page}
            </Link>
          </li>
        ))}
        {current < total && (
          <li>
            <Link href={pageHref(current + 1)} rel="next" className={item}>
              Older
            </Link>
          </li>
        )}
      </ul>
    </nav>
  );
}
