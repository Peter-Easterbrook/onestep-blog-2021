import type { Heading } from '@/lib/markdown';

function Links({ headings }: { headings: Heading[] }) {
  return (
    <ol className="mt-2">
      {headings.map(({ id, text, depth }) => (
        <li key={id} className={depth > 2 ? 'pl-4' : ''}>
          <a href={`#${id}`} className="block py-1.5 text-ink-soft underline-offset-4 hover:text-ink hover:underline">
            {text}
          </a>
        </li>
      ))}
    </ol>
  );
}

/** Collapsed above the article on small screens, sticky beside it on large ones. */
export default function TableOfContents({ headings }: { headings: Heading[] }) {
  return (
    <>
      <details className="rounded bg-sheet px-5 py-3 lg:hidden">
        <summary className="cursor-pointer py-1 font-semibold">On this page</summary>
        <nav aria-label="On this page">
          <Links headings={headings} />
        </nav>
      </details>
      <nav aria-label="On this page" className="sticky top-6 max-h-[calc(100dvh-3rem)] overflow-y-auto max-lg:hidden">
        <p className="font-semibold">On this page</p>
        <Links headings={headings} />
      </nav>
    </>
  );
}
