import Image from 'next/image';
import Link from 'next/link';
import mark from '@/public/images/osw-mark.png';
import Search from './Search';
import ThemeToggle from './ThemeToggle';

export default function SiteHeader() {
  const link =
    'flex h-11 items-center px-2 text-lg tactile sm:px-3';
  return (
    <header className="on-blueprint relative z-1 bg-blueprint text-white">
      <div className="wrap flex h-18 items-center gap-1 sm:gap-2">
        <Link href="/" className="mr-auto flex items-center gap-3">
          <Image src={mark} alt="" width={48} height={48} loading="eager" className="brand-mark size-10 sm:size-12" />
          <span className="font-display text-2xl font-light max-[430px]:sr-only sm:text-[1.75rem]">
            OneStep Blog
          </span>
        </Link>
        <nav aria-label="Main" className="flex">
          <Link href="/blog" className={link}>
            Posts
          </Link>
          <Link href="/about" className={link}>
            About
          </Link>
        </nav>
        <Search />
        <ThemeToggle />
      </div>
    </header>
  );
}
