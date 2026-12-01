import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "ORGDIET Token Utility & Ecosystem",
  description:
    "Explore the ORGDIET token on Solana, including its supply, premium learning access, subscriber rewards, referral model, and ecosystem utility.",
  alternates: { canonical: "/orgdiet-token" },
};

const tokenFacts = [
  { label: "Token name", value: "Organic Diet" },
  { label: "Symbol", value: "ORGDIET" },
  { label: "Blockchain", value: "Solana" },
  { label: "Token type", value: "SPL Token" },
  { label: "Launch platform", value: "Pump.fun" },
  { label: "Launch model", value: "Fair launch" },
  { label: "Total supply", value: "1,000,000,000" },
  { label: "Initial circulating supply", value: "1,000,000,000" },
];

const utilities = [
  {
    number: "01",
    title: "Premium access",
    description:
      "Use ORGDIET to pay for 30-day premium membership and access deeper nutrition articles and wellness resources.",
  },
  {
    number: "02",
    title: "Subscriber rewards",
    description:
      "Eligible active premium subscribers may receive distributions from the subscriber reward-sharing pool.",
  },
  {
    number: "03",
    title: "Affiliate commissions",
    description:
      "Members who choose to participate may receive ORGDIET commissions for eligible successful referrals.",
  },
  {
    number: "04",
    title: "Community participation",
    description:
      "ORGDIET provides a common ecosystem currency for access, participation, and future platform utilities.",
  },
];

const allocations = [
  {
    value: "20%",
    label: "Subscriber reward pool",
    description: "Shared among eligible active premium subscribers.",
    color: "bg-accent",
    width: "20%",
  },
  {
    value: "30%",
    label: "Affiliate commission",
    description: "Paid for eligible subscriptions through referral links.",
    color: "bg-secondary",
    width: "30%",
  },
  {
    value: "50%",
    label: "Platform and content",
    description: "Supports operations, research, education, and ecosystem growth.",
    color: "bg-primary-light",
    width: "50%",
  },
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

export default function OrgdietTokenPage() {
  return (
    <main className="flex flex-1 flex-col bg-background text-foreground">
      <section className="overflow-hidden bg-primary-dark text-white">
        <div className="mx-auto grid w-full max-w-7xl gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:px-12 lg:py-24">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-accent" />
              <p className="text-xs font-semibold tracking-[0.2em] text-white/70 uppercase">
                Built on Solana
              </p>
            </div>
            <h1 className="mt-6 max-w-3xl font-serif text-5xl leading-[0.96] tracking-[-0.05em] text-balance sm:text-6xl lg:text-7xl">
              The token behind the Organic Diet ecosystem.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-white/65 sm:text-lg sm:leading-8">
              ORGDIET connects premium nutrition education, eligible community
              rewards, and transparent digital participation in one ecosystem
              currency.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#token-details"
                className="inline-flex h-12 items-center justify-center rounded-full bg-white px-6 text-sm font-medium text-primary-dark transition-colors hover:bg-background"
              >
                View token details
              </a>
              <a
                href="https://drive.google.com/file/d/1Xg2UIdTCNamMIxLqkgi2GQSS1T_S3zXr/view?usp=drive_link"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/30 px-6 text-sm font-medium text-white transition-colors hover:border-white hover:bg-white/10"
              >
                Read white paper
                <ArrowUpRight />
              </a>
            </div>
          </div>

          <div className="relative mx-auto flex w-full max-w-md items-center justify-center py-6 lg:justify-end">
            <div aria-hidden="true" className="absolute size-[95%] rounded-full border border-white/10" />
            <div aria-hidden="true" className="absolute size-[72%] rounded-full border border-accent/20" />
            <Image
              src="/logo.png"
              alt="Organic Diet ORGDIET token emblem"
              width={1080}
              height={1080}
              priority
              className="relative h-auto w-[78%] drop-shadow-[0_32px_45px_rgba(0,0,0,0.38)]"
              sizes="(max-width: 1024px) 70vw, 32vw"
            />
          </div>
        </div>
      </section>

      <section id="token-details" aria-labelledby="details-heading" className="bg-background scroll-mt-24">
        <div className="mx-auto grid w-full max-w-7xl gap-12 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20 lg:px-12 lg:py-28">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">
              Token details
            </p>
            <h2
              id="details-heading"
              className="mt-5 font-serif text-4xl leading-tight tracking-[-0.04em] text-primary-dark sm:text-5xl"
            >
              Clear facts, open participation.
            </h2>
            <p className="mt-5 text-sm leading-6 text-muted sm:text-base sm:leading-7">
              ORGDIET uses a fair-launch model intended to support open market
              participation without a conventional private presale or reserved
              public ICO allocation.
            </p>
          </div>

          <dl className="grid border-t border-l border-border sm:grid-cols-2">
            {tokenFacts.map((fact) => (
              <div key={fact.label} className="border-r border-b border-border px-5 py-5 sm:px-6">
                <dt className="text-xs text-muted">{fact.label}</dt>
                <dd className="mt-2 text-sm font-semibold text-primary-dark sm:text-base">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section aria-labelledby="utility-heading" className="bg-surface">
        <div className="mx-auto w-full max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
          <div className="grid gap-8 border-b border-border pb-9 md:grid-cols-[0.6fr_1fr] md:items-end">
            <p className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">
              Token utility
            </p>
            <h2
              id="utility-heading"
              className="max-w-2xl font-serif text-4xl leading-tight tracking-[-0.04em] text-primary-dark"
            >
              Designed to be used within the platform.
            </h2>
          </div>

          <div className="grid md:grid-cols-2">
            {utilities.map((utility) => (
              <article
                key={utility.number}
                className="grid grid-cols-[2.5rem_1fr] gap-5 border-b border-border py-8 md:odd:border-r md:odd:pr-8 md:even:pl-8 lg:py-10 lg:odd:pr-12 lg:even:pl-12"
              >
                <span className="font-mono text-[0.65rem] tracking-[0.16em] text-secondary">
                  {utility.number}
                </span>
                <div>
                  <h3 className="font-serif text-2xl tracking-[-0.025em] text-primary-dark">
                    {utility.title}
                  </h3>
                  <p className="mt-3 max-w-lg text-sm leading-6 text-muted">
                    {utility.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="membership-token-heading" className="bg-background">
        <div className="mx-auto grid w-full max-w-7xl gap-12 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-[0.8fr_1.2fr] lg:items-start lg:gap-20 lg:px-12 lg:py-28">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">
              Membership
            </p>
            <h2
              id="membership-token-heading"
              className="mt-5 font-serif text-4xl leading-tight tracking-[-0.04em] text-primary-dark sm:text-5xl"
            >
              Premium learning for a simple 30-day fee.
            </h2>
          </div>

          <div>
            <div className="flex items-end gap-4 border-b border-border pb-7">
              <span className="font-serif text-6xl leading-none tracking-[-0.06em] text-primary">$3</span>
              <div className="pb-1">
                <p className="text-sm font-semibold text-primary-dark">Equivalent in ORGDIET</p>
                <p className="mt-1 text-xs text-muted">Renewed every 30 days</p>
              </div>
            </div>
            <p className="mt-7 max-w-2xl text-base leading-7 text-muted">
              The applicable number of ORGDIET tokens is calculated using the
              published conversion rate at the time of payment. Premium access
              includes the platform&apos;s exclusive nutrition articles, wellness
              resources, and eligible community benefits.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="allocation-heading" className="bg-primary-dark text-white">
        <div className="mx-auto w-full max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
          <div className="grid gap-8 md:grid-cols-[0.7fr_1fr] md:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] text-white/60 uppercase">
                Subscription allocation
              </p>
              <h2
                id="allocation-heading"
                className="mt-5 font-serif text-4xl leading-tight tracking-[-0.04em] sm:text-5xl"
              >
                Transparent by design.
              </h2>
            </div>
            <p className="max-w-xl text-sm leading-6 text-white/60 sm:text-base sm:leading-7">
              Each successful premium subscription is allocated across subscriber
              participation, optional referrals, and continued platform development.
            </p>
          </div>

          <div
            className="mt-10 flex h-4 overflow-hidden rounded-full bg-white/10"
            aria-label="Subscription allocation: 20 percent subscriber rewards, 30 percent affiliate commission, and 50 percent platform and content"
          >
            {allocations.map((allocation) => (
              <span
                key={allocation.label}
                aria-hidden="true"
                className={allocation.color}
                style={{ width: allocation.width }}
              />
            ))}
          </div>

          <div className="mt-8 grid gap-7 md:grid-cols-3">
            {allocations.map((allocation) => (
              <article key={allocation.label} className="border-t border-white/15 pt-5">
                <p className="font-serif text-4xl text-accent">{allocation.value}</p>
                <h3 className="mt-3 text-sm font-semibold">{allocation.label}</h3>
                <p className="mt-2 text-sm leading-6 text-white/55">{allocation.description}</p>
              </article>
            ))}
          </div>

          <p className="mt-10 max-w-4xl border-l border-accent pl-4 text-xs leading-5 text-white/50">
            Subscriber distributions and affiliate commissions depend on actual
            eligible subscription activity, applicable programme rules, and
            available allocations. They are not fixed or guaranteed income.
          </p>
        </div>
      </section>

      <section aria-labelledby="transparency-heading" className="bg-surface-muted">
        <div className="mx-auto grid w-full max-w-7xl gap-12 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20 lg:px-12 lg:py-28">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">
              Transparency
            </p>
            <h2
              id="transparency-heading"
              className="mt-5 font-serif text-4xl leading-tight tracking-[-0.04em] text-primary-dark"
            >
              Verify before you participate.
            </h2>
          </div>

          <div className="border-t border-border">
            <div className="grid gap-2 border-b border-border py-6 sm:grid-cols-[11rem_1fr]">
              <p className="text-xs text-muted">Contract address</p>
              <p className="text-sm font-medium text-primary-dark">To be published after verification</p>
            </div>
            <div className="grid gap-2 border-b border-border py-6 sm:grid-cols-[11rem_1fr]">
              <p className="text-xs text-muted">Solana explorer</p>
              <p className="text-sm font-medium text-primary-dark">Available after token launch</p>
            </div>
            <div className="grid gap-2 border-b border-border py-6 sm:grid-cols-[11rem_1fr] sm:items-center">
              <p className="text-xs text-muted">Project document</p>
              <a
                href="https://drive.google.com/file/d/1Xg2UIdTCNamMIxLqkgi2GQSS1T_S3zXr/view?usp=drive_link"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex w-fit items-center gap-2 text-sm font-medium text-primary"
              >
                Read the Organic Diet white paper
                <span className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight />
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <aside aria-labelledby="risk-heading" className="bg-background">
        <div className="mx-auto w-full max-w-7xl px-5 py-14 sm:px-8 lg:px-12">
          <div className="grid gap-5 border border-border bg-surface px-6 py-7 sm:px-8 md:grid-cols-[10rem_1fr]">
            <h2 id="risk-heading" className="text-xs font-semibold tracking-[0.16em] text-danger uppercase">
              Risk notice
            </h2>
            <p className="text-xs leading-5 text-muted">
              Digital assets can be volatile and may lose value. Token ownership
              does not guarantee profit, income, platform performance, or future
              utility. Review verified contract information, programme terms, and
              applicable professional advice before participating. Nothing on this
              page is financial, investment, legal, medical, or tax advice.
            </p>
          </div>
        </div>
      </aside>
    </main>
  );
}
