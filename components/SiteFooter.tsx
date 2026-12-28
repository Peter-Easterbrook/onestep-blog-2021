import Link from 'next/link';

export default function SiteFooter() {
  return (
    <footer className="on-blueprint mt-20 bg-blueprint text-white">
      <div className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-8 text-lg">
        <p>© {new Date().getFullYear()} OneStepWeb</p>
        <nav aria-label="Footer" className="-mr-3 flex gap-1">
          <Link href="/blog" className="tactile px-3 py-2">
            All posts
          </Link>
          <Link href="/about" className="tactile px-3 py-2">
            About
          </Link>
        </nav>
      </div>
    </footer>
  );
}
