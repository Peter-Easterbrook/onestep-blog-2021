import Image from 'next/image';
import Link from 'next/link';
import logo from '@/public/images/osw-logo-26.png';

const ticks = Array.from({ length: 72 }, (_, i) => i * 5);

/** The logo set out as a technical drawing, with its construction lines showing. */
function Drawing() {
  return (
    <div className="relative mx-auto aspect-square w-[min(68vw,27rem)] md:w-full md:max-w-108">
      <svg viewBox="-100 -100 200 200" className="construction" aria-hidden="true">
        <g opacity="0.5">
          <path className="drawn" pathLength="1" d="M-141 0H1000" />
          <path className="drawn" pathLength="1" d="M0 -400V141" />
          <path className="drawn" pathLength="1" d="M-400 -400L141 141" />
          <path className="drawn" pathLength="1" d="M400 -400L-141 141" />
        </g>
        <g opacity="0.35">
          <path d="M-141 -100H1000M-141 100H1000M-100 -400V141M100 -400V141" />
          {/* Only wide screens have room for lines past the text column. */}
          <path className="max-lg:hidden" d="M-1000 -100H-141M-1000 100H-141" />
          <circle r="141.4" />
        </g>
        <circle className="drawn" pathLength="1" r="112" opacity="0.8" />
        <g opacity="0.8">
          {ticks.map((deg) => (
            <path key={deg} d={`M0 -112V${deg % 45 ? (deg % 15 ? -114.5 : -117) : -121}`} transform={`rotate(${deg})`} />
          ))}
        </g>
      </svg>
      <div className="absolute inset-0 rounded-full bg-blueprint" />
      <Image
        src={logo}
        alt="One Step Web Development: a drafting compass, pencil and paintbrush in polished steel"
        preload
        sizes="(min-width: 768px) 432px, 68vw"
        className="relative h-auto w-full"
      />
    </div>
  );
}

export default function Hero() {
  return (
    <section className="on-blueprint overflow-clip bg-blueprint text-white">
      <div className="wrap grid items-center gap-x-10 gap-y-16 pt-14 pb-20 md:grid-cols-[1.25fr_1fr] md:pt-20 md:pb-28">
        <div className="relative z-1 max-md:order-2">
          <h1 className="text-[clamp(2.5rem,5.4vw,4.4rem)] leading-[1.03]">
            Web development, one step at a time
          </h1>
          <p className="mt-5 max-w-[34ch] text-[1.375rem] leading-normal text-[#d5e4f4]">
            Tips, tricks and working notes on JavaScript, CSS, Python and the tools around them.
          </p>
          <Link
            href="/blog"
            className="sheet sheet-button mt-8 inline-flex h-12 items-center rounded bg-white px-6 text-lg font-normal text-blueprint [--sheet-shadow:#6fa9e6]"
          >
            Read all posts
          </Link>
        </div>
        <Drawing />
      </div>
    </section>
  );
}
