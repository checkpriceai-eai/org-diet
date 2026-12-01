import Link from "next/link";

function ArrowRight() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="size-4">
      <path
        d="M3.5 10h13m0 0-5-5m5 5-5 5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ClosingCta() {
  return (
    <section aria-labelledby="closing-cta-heading" className="bg-secondary text-white">
      <div className="relative mx-auto w-full max-w-7xl overflow-hidden px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
        <div
          aria-hidden="true"
          className="absolute -right-24 -top-48 size-[32rem] rounded-full border border-white/10 sm:-right-8"
        />
        <div
          aria-hidden="true"
          className="absolute -right-8 -top-32 size-[22rem] rounded-full border border-white/10 sm:right-16"
        />

        <div className="relative grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-white/70 uppercase">
              Begin with knowledge
            </p>
            <h2
              id="closing-cta-heading"
              className="mt-5 max-w-4xl font-serif text-5xl leading-[0.96] tracking-[-0.05em] text-balance sm:text-6xl lg:text-7xl"
            >
              Learn better.
              <span className="block italic">Live healthier.</span>
            </h2>
            <p className="mt-6 max-w-xl text-base leading-7 text-white/75 sm:text-lg">
              Explore practical nutrition knowledge designed to support more
              thoughtful food choices, one useful article at a time.
            </p>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center lg:flex-col lg:items-stretch">
            <Link
              href="/learn"
              className="group inline-flex h-12 items-center justify-center gap-3 rounded-full bg-white px-7 text-sm font-medium text-primary-dark transition-colors hover:bg-background focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Start learning
              <span className="transition-transform duration-200 group-hover:translate-x-1">
                <ArrowRight />
              </span>
            </Link>
            <Link
              href="/roadmap"
              className="inline-flex h-12 items-center justify-center rounded-full border border-white/35 px-7 text-sm font-medium text-white transition-colors hover:border-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              View roadmap
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
