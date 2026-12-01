import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  description: "The page you requested could not be found.",
};

function ArrowUpRight() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="size-4">
      <path
        d="M5 15 15 5m0 0H7m8 0v8"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function NotFound() {
  return (
    <main className="relative flex min-h-[calc(100svh-5rem)] flex-1 items-center overflow-hidden bg-primary-dark text-white">
      <div aria-hidden="true" className="absolute inset-0 opacity-30">
        <div className="absolute -right-20 -top-24 size-[28rem] rounded-full border border-white/20" />
        <div className="absolute -right-4 -top-8 size-[20rem] rounded-full border border-accent/50" />
        <div className="absolute -bottom-48 -left-40 size-[32rem] rounded-full bg-primary blur-3xl" />
      </div>

      <div className="relative mx-auto grid w-full max-w-7xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:px-12">
        <div aria-hidden="true" className="relative select-none">
          <p className="font-serif text-[10rem] leading-none tracking-[-0.09em] text-white/8 sm:text-[14rem] lg:text-[18rem]">
            404
          </p>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="flex size-24 items-center justify-center rounded-full border border-accent/60 bg-white/5 backdrop-blur-sm sm:size-32">
              <svg viewBox="0 0 80 80" fill="none" className="size-16 text-accent sm:size-20">
                <path d="M40 67V31" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                <path d="M40 45C29 43 23 35 24 24c11-1 19 5 21 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M40 35c4-12 12-18 23-16 1 11-5 19-18 22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </div>
        </div>

        <div className="max-w-2xl">
          <div className="flex items-center gap-3">
            <span className="h-px w-9 bg-accent" />
            <p className="text-xs font-semibold tracking-[0.2em] text-white/65 uppercase">
              Lost in the garden
            </p>
          </div>
          <h1 className="mt-7 font-serif text-5xl leading-[0.98] tracking-[-0.05em] text-balance sm:text-6xl lg:text-7xl">
            This page has wandered off the path.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-white/65 sm:text-lg sm:leading-8">
            The link may be outdated, or the page may have moved. There is still
            plenty of practical nutrition guidance waiting for you.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link
              href="/"
              className="group inline-flex h-12 items-center gap-3 rounded-full bg-white px-6 text-sm font-medium text-primary-dark transition-colors hover:bg-background"
            >
              Return home
              <span className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowUpRight />
              </span>
            </Link>
            <Link
              href="/learn"
              className="inline-flex h-12 items-center rounded-full border border-white/25 px-6 text-sm font-medium text-white transition-colors hover:border-white/50 hover:bg-white/5"
            >
              Browse learning
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
