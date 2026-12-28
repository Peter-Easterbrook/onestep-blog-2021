import Link from 'next/link';

export default function SiteFooter() {
  return (
    <footer className="on-blueprint mt-20 bg-blueprint text-white">
      <div className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-8 text-lg">
        <p>© {new Date().getFullYear()} OneStepWeb</p>
        <nav aria-label="Footer" className="flex gap-6">
          <Link href="/blog" className="py-2 underline-offset-4 hover:underline">
            All posts
          </Link>
          <Link href="/about" className="py-2 underline-offset-4 hover:underline">
            About
          </Link>
        </nav>
      </div>
    </footer>
  );
}
