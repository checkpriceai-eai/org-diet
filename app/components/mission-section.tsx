export function MissionSection() {
  return (
    <section aria-labelledby="mission-heading" className="bg-background">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[0.28fr_0.72fr] lg:gap-16 lg:px-12 lg:py-36">
        <div className="flex items-start gap-3 pt-1">
          <span className="mt-2.5 h-px w-8 shrink-0 bg-secondary" />
          <p className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">
            Our purpose
          </p>
        </div>

        <div>
          <h2
            id="mission-heading"
            className="max-w-4xl font-serif text-3xl leading-[1.16] tracking-[-0.035em] text-primary-dark text-balance sm:text-4xl lg:text-5xl"
          >
            We make reliable nutrition knowledge easier to understand, helping
            people build healthier lives through natural food choices and
            informed daily habits.
          </h2>

          <div className="mt-10 flex max-w-3xl flex-col gap-6 border-t border-border pt-6 sm:flex-row sm:items-start sm:justify-between">
            <p className="max-w-xl text-sm leading-6 text-muted sm:text-base sm:leading-7">
              Organic Diet brings thoughtful education, practical guidance, and
              community participation into one globally accessible ecosystem.
            </p>
            <p className="shrink-0 text-xs font-medium tracking-[0.14em] text-primary uppercase">
              Health · Knowledge · Community
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
