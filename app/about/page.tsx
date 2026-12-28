import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'About',
  description: 'What OneStep Blog covers and how it is built.',
  alternates: { canonical: '/about' },
};

const stack = [
  ['Next.js and React', 'Every page is built ahead of time and served as static HTML.'],
  ['TypeScript', 'Checks the code and the shape of each post at build time.'],
  ['Markdown', 'Each post is one text file, with its details at the top.'],
  ['Shiki', 'Colours the code samples during the build, so readers download no highlighter.'],
  ['Tailwind CSS', 'Styles the site from one small set of colours and type sizes.'],
];

export default function AboutPage() {
  return (
    <div className="wrap pt-12 lg:pt-16">
      <h1 className="text-4xl lg:text-5xl">About this blog</h1>
      <p className="mt-5 max-w-[60ch] text-xl text-ink-soft">
        OneStep Blog is the writing side of OneStep Web: tips, tricks and notes on web development.
      </p>
      <h2 className="mt-14 text-3xl">How it is built</h2>
      <dl className="mt-6 max-w-4xl border-t border-rule">
        {stack.map(([name, text]) => (
          <div key={name} className="grid gap-x-8 border-b border-rule py-4 sm:grid-cols-[14rem_1fr]">
            <dt className="font-display text-xl font-semibold">{name}</dt>
            <dd className="text-ink-soft">{text}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-10">
        <Link href="/blog" className="text-link underline underline-offset-4">
          Read all posts
        </Link>
      </p>
    </div>
  );
}
