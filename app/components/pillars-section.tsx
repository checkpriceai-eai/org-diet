const pillars = [
  {
    number: "01",
    title: "Health",
    description:
      "Making nutrition knowledge clear and practical, so healthier food choices become part of everyday life.",
    icon: (
      <svg aria-hidden="true" viewBox="0 0 32 32" fill="none" className="size-8">
        <path
          d="M16 27.5C10.5 22.9 5 18.6 5 12.3A6.3 6.3 0 0 1 16 8.1a6.3 6.3 0 0 1 11 4.2c0 6.3-5.5 10.6-11 15.2Z"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
        <path d="M16 8v12m0 0-4-4m4 4 4-4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Community",
    description:
      "Bringing people together to learn, participate, and encourage positive habits through a shared wellness ecosystem.",
    icon: (
      <svg aria-hidden="true" viewBox="0 0 32 32" fill="none" className="size-8">
        <circle cx="16" cy="10" r="4" stroke="currentColor" strokeWidth="1.3" />
        <circle cx="7.5" cy="14" r="3" stroke="currentColor" strokeWidth="1.3" />
        <circle cx="24.5" cy="14" r="3" stroke="currentColor" strokeWidth="1.3" />
        <path
          d="M8.5 25c.6-4.1 3.2-6.5 7.5-6.5s6.9 2.4 7.5 6.5M2.5 24c.4-3.4 2.1-5.2 5.2-5.2 1.1 0 2 .2 2.8.7M29.5 24c-.4-3.4-2.1-5.2-5.2-5.2-1.1 0-2 .2-2.8.7"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Technology",
    description:
      "Using accessible digital tools and transparent blockchain utilities to support learning, access, and participation.",
    icon: (
      <svg aria-hidden="true" viewBox="0 0 32 32" fill="none" className="size-8">
        <path
          d="m16 3.5 10.8 6.3v12.4L16 28.5 5.2 22.2V9.8L16 3.5Z"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
        <path d="m5.7 9.9 10.3 6 10.3-6M16 15.9v12" stroke="currentColor" strokeWidth="1.3" />
        <path d="m11 7 10.4 6.1" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      </svg>
    ),
  },
];

export function PillarsSection() {
  return (
    <section aria-labelledby="pillars-heading" className="bg-primary-dark text-white">
      <div className="mx-auto w-full max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
        <div className="grid gap-8 border-b border-white/15 pb-10 md:grid-cols-[0.6fr_1fr] md:items-end">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-accent" />
            <p className="text-xs font-semibold tracking-[0.18em] text-white/70 uppercase">
              What guides us
            </p>
          </div>
          <h2
            id="pillars-heading"
            className="max-w-2xl font-serif text-3xl leading-tight tracking-[-0.035em] text-balance sm:text-4xl"
          >
            Three ideas at the heart of Organic Diet.
          </h2>
        </div>

        <div className="grid md:grid-cols-3">
          {pillars.map((pillar) => (
            <article
              key={pillar.title}
              className="group border-b border-white/15 py-10 last:border-b-0 md:border-r md:border-b-0 md:px-8 md:first:pl-0 md:last:border-r-0 md:last:pr-0 lg:py-12 lg:px-12"
            >
              <div className="flex items-start justify-between">
                <span className="text-accent transition-transform duration-300 group-hover:-translate-y-1">
                  {pillar.icon}
                </span>
                <span className="font-mono text-[0.65rem] tracking-[0.18em] text-white/35">
                  {pillar.number}
                </span>
              </div>
              <h3 className="mt-12 font-serif text-3xl tracking-[-0.03em]">
                {pillar.title}
              </h3>
              <p className="mt-4 max-w-sm text-sm leading-6 text-white/65 sm:text-base sm:leading-7">
                {pillar.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
