import Link from "next/link";

const benefits = [
  "Full access to premium nutrition articles",
  "Practical healthy-living resources",
  "Eligibility for subscriber reward sharing",
  "Optional affiliate referral programme",
];

const allocations = [
  { label: "Subscriber pool", value: "20%", width: "20%", color: "bg-accent" },
  { label: "Affiliate commission", value: "30%", width: "30%", color: "bg-secondary" },
  { label: "Platform & content", value: "50%", width: "50%", color: "bg-primary" },
];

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

function Checkmark() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="size-4 shrink-0">
      <path
        d="m4.5 10.5 3.5 3.5 7.5-8"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function MembershipOverview() {
  return (
    <section aria-labelledby="membership-heading" className="bg-background">
      <div className="mx-auto w-full max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
        <div className="grid gap-14 lg:grid-cols-[0.88fr_1.12fr] lg:gap-20">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-secondary" />
              <p className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">
                Membership
              </p>
            </div>

            <h2
              id="membership-heading"
              className="mt-6 max-w-xl font-serif text-4xl leading-[1.06] tracking-[-0.04em] text-primary-dark text-balance sm:text-5xl"
            >
              Learn more for less than the cost of a meal.
            </h2>
            <p className="mt-6 max-w-lg text-base leading-7 text-muted">
              Premium membership unlocks deeper nutrition education and eligible
              community benefits through one simple 30-day plan.
            </p>

            <div className="mt-9 flex items-end gap-3 border-y border-border py-6">
              <span className="font-serif text-6xl leading-none tracking-[-0.06em] text-primary">
                $3
              </span>
              <div className="pb-1.5">
                <p className="text-sm font-medium text-foreground">equivalent in ORGDIET</p>
                <p className="mt-1 text-xs text-muted">Every 30 days</p>
              </div>
            </div>

            <ul className="mt-7 grid gap-4">
              {benefits.map((benefit) => (
                <li key={benefit} className="flex items-center gap-3 text-sm text-foreground">
                  <span className="text-secondary">
                    <Checkmark />
                  </span>
                  {benefit}
                </li>
              ))}
            </ul>
          </div>

          <div className="border border-border bg-surface px-6 py-8 sm:px-9 sm:py-10 lg:px-10">
            <p className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">
              Clear by design
            </p>
            <h3 className="mt-4 max-w-lg font-serif text-3xl leading-tight tracking-[-0.03em] text-primary-dark">
              Every subscription supports learning and participation.
            </h3>
            <p className="mt-4 max-w-xl text-sm leading-6 text-muted sm:text-base sm:leading-7">
              The current subscription allocation supports active subscribers,
              optional community referrals, and the ongoing research and content
              behind the platform.
            </p>

            <div className="mt-8 flex h-3 overflow-hidden rounded-full bg-surface-muted" aria-label="Subscription allocation: 20 percent subscriber pool, 30 percent affiliate commission, 50 percent platform and content">
              {allocations.map((allocation) => (
                <span
                  key={allocation.label}
                  aria-hidden="true"
                  className={allocation.color}
                  style={{ width: allocation.width }}
                />
              ))}
            </div>

            <dl className="mt-7 grid gap-5 sm:grid-cols-3">
              {allocations.map((allocation) => (
                <div key={allocation.label} className="border-t border-border pt-4">
                  <dt className="text-xs leading-5 text-muted">{allocation.label}</dt>
                  <dd className="mt-1 font-serif text-2xl text-primary-dark">{allocation.value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-9 flex flex-col gap-5 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-md text-xs leading-5 text-muted">
                Rewards depend on eligible subscription activity and available
                allocations. They are not fixed or guaranteed income.
              </p>
              <Link
                href="/orgdiet-token"
                className="group inline-flex shrink-0 items-center gap-2 text-sm font-medium text-primary"
              >
                How ORGDIET works
                <span className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
