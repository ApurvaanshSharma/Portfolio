import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <main id="main" className="relative mx-auto flex min-h-dvh max-w-[110rem] flex-col justify-between px-[var(--gutter)] py-8">
      <Link href="/" className="w-wide w-fit text-lg font-black tracking-tight hover:text-lime">
        AS
      </Link>

      <div className="py-16">
        <p className="font-mono text-sm text-violet">404 · decoy detected</p>
        <h1 className="w-wide mt-6 max-w-[12ch] text-[clamp(2.8rem,9vw,8.5rem)] font-black leading-[0.86] tracking-[-0.045em]">
          This address is a honeypot.
        </h1>
        <p className="mt-8 max-w-[38ch] font-serif text-[clamp(1.5rem,2.4vw,2.1rem)] italic leading-tight text-steel">
          It looks like a real page, answers like a real page, and holds nothing. Your visit has been noted with
          interest.
        </p>
        <div className="mt-12 flex flex-wrap gap-3">
          <Link
            href="/"
            className="inline-flex items-center rounded-full bg-lime px-5 py-2.5 font-semibold text-void transition-transform hover:-translate-y-0.5"
          >
            Go to the real homepage
          </Link>
          <Link
            href="/#work"
            className="inline-flex items-center rounded-full border border-hair-2 px-5 py-2.5 transition-colors hover:border-bone"
          >
            See the work
          </Link>
        </div>
      </div>

      <pre aria-hidden="true" className="overflow-hidden font-mono text-[0.75rem] leading-relaxed text-steel/70">
{`session   verdict    features   confidence
--------  ---------  ---------  ----------
you       visitor    14/14      not a bot, probably
this url  honeypot   14/14      very`}
      </pre>
    </main>
  );
}
