import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Project Roadmap & Future Plans",
  description:
    "View the Organic Diet roadmap for nutrition education, premium learning, community participation, strategic partnerships, and future platform utilities.",
  alternates: { canonical: "/roadmap" },
};

const phases = [
  {
    phase: "Phase 01",
    status: "Available now",
    statusStyle: "bg-primary text-white",
    title: "Foundation and education",
    description:
      "Establish the Organic Diet identity, publish the project direction, and begin building an accessible nutrition-learning experience.",
    items: [
      "Organic Diet vision, mission, and ecosystem model",
      "Initial nutrition and healthy-living article library",
      "ORGDIET token utility and tokenomics information",
      "Solana-based fair-launch framework",
      "Public website and educational foundation",
    ],
  },
  {
    phase: "Phase 02",
    status: "In development",
    statusStyle: "bg-accent text-primary-dark",
    title: "Premium learning platform",
    description:
      "Develop the Organic Diet WebApp into a richer learning environment with professionally reviewed premium resources.",
    items: [
      "Expanded nutrition and wellness article library",
      "Professional content-review workflow",
      "Healthy eating and nutritional guidance",
      "Dietary tips and meal-planning resources",
      "$3-equivalent 30-day premium membership",
      "ORGDIET subscription-payment experience",
    ],
  },
  {
    phase: "Phase 03",
    status: "In development",
    statusStyle: "bg-accent text-primary-dark",
    title: "Community participation",
    description:
      "Introduce transparent participation tools that support eligible subscribers and optional community referrals.",
    items: [
      "Subscriber eligibility and activity rules",
      "20% subscriber reward-sharing pool",
      "Optional personal referral links",
      "30% affiliate commission distribution",
      "Member reward and referral dashboards",
      "Published conversion and distribution rules",
    ],
  },
  {
    phase: "Phase 04",
    status: "Proposed",
    statusStyle: "border border-primary/25 bg-transparent text-primary",
    title: "Knowledge and product discovery",
    description:
      "Broaden the educational ecosystem with deeper guidance, expert participation, and practical tools for healthier living.",
    items: [
      "Expert-led educational sessions",
      "Organic food and healthy product discovery",
      "Expanded meal-planning tools",
      "Interactive wellness learning resources",
      "Healthy product and ingredient education",
    ],
  },
  {
    phase: "Phase 05",
    status: "Proposed",
    statusStyle: "border border-primary/25 bg-transparent text-primary",
    title: "Global ecosystem growth",
    description:
      "Grow Organic Diet through trusted partnerships, broader community access, and carefully evaluated platform utilities.",
    items: [
      "Global community education campaigns",
      "Nutritionist and dietician partnerships",
      "Organic food producer partnerships",
      "Wellness-organization collaborations",
      "Additional blockchain-powered utilities",
      "Future ecosystem integrations",
    ],
  },
];

const facts = [
  { label: "Blockchain", value: "Solana" },
  { label: "Token", value: "ORGDIET" },
  { label: "Supply", value: "1 billion" },
  { label: "Launch", value: "Pump.fun fair launch" },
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

export default function RoadmapPage() {
  return (
    <main className="flex flex-1 flex-col bg-background text-foreground">
      <section className="bg-primary-dark text-white">
        <div className="mx-auto grid w-full max-w-7xl gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[0.7fr_1.3fr] lg:items-end lg:px-12 lg:py-24">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-accent" />
              <p className="text-xs font-semibold tracking-[0.2em] text-white/70 uppercase">
                Project roadmap
              </p>
            </div>
            <p className="mt-8 max-w-sm text-sm leading-6 text-white/55">
              A progressive path from accessible nutrition education to a global,
              community-powered wellness ecosystem.
            </p>
          </div>
          <div>
            <h1 className="max-w-4xl font-serif text-5xl leading-[0.98] tracking-[-0.05em] text-balance sm:text-6xl lg:text-7xl">
              Better food choices. A healthier future.
            </h1>
            <p className="mt-6 text-xs font-medium tracking-[0.18em] text-accent uppercase">
              Eat Natural · Live Healthy · Earn Rewards
            </p>
          </div>
        </div>
      </section>

      <section aria-label="Project summary" className="border-b border-border bg-surface">
        <div className="mx-auto grid w-full max-w-7xl grid-cols-2 px-5 sm:px-8 lg:grid-cols-4 lg:px-12">
          {facts.map((fact) => (
            <dl
              key={fact.label}
              className="border-b border-border py-6 even:pl-5 odd:border-r odd:pr-5 sm:py-7 lg:border-b-0 lg:border-r lg:px-7 lg:first:pl-0 lg:last:border-r-0 lg:last:pr-0"
            >
              <dt className="text-[0.65rem] tracking-[0.12em] text-muted uppercase">
                {fact.label}
              </dt>
              <dd className="mt-2 text-sm font-semibold text-primary-dark sm:text-base">
                {fact.value}
              </dd>
            </dl>
          ))}
        </div>
      </section>

      <section aria-labelledby="roadmap-heading" className="bg-background">
        <div className="mx-auto w-full max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
          <div className="grid gap-8 border-b border-border pb-10 md:grid-cols-[0.65fr_1fr] md:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">
                Development path
              </p>
              <p className="mt-4 max-w-sm text-xs leading-5 text-muted">
                Roadmap items are delivered progressively and remain subject to
                resources, professional review, partnerships, and platform readiness.
              </p>
            </div>
            <h2
              id="roadmap-heading"
              className="max-w-2xl font-serif text-4xl leading-tight tracking-[-0.04em] text-primary-dark sm:text-5xl"
            >
              From foundation to global participation.
            </h2>
          </div>

          <div className="relative mt-4 lg:ml-[20%]">
            <div aria-hidden="true" className="absolute bottom-0 left-[0.32rem] top-0 w-px bg-border sm:left-[0.45rem]" />

            {phases.map((phase) => (
              <article
                key={phase.phase}
                className="relative grid gap-6 border-b border-border py-12 pl-9 last:border-b-0 sm:pl-12 lg:grid-cols-[0.42fr_0.58fr] lg:gap-14 lg:py-16"
              >
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-[3.25rem] size-3 rounded-full border-[3px] border-background bg-secondary sm:top-[4.25rem] sm:size-4"
                />

                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-mono text-[0.65rem] tracking-[0.16em] text-secondary">
                      {phase.phase}
                    </span>
                    <span className={`rounded-full px-3 py-1 text-[0.6rem] font-semibold tracking-[0.11em] uppercase ${phase.statusStyle}`}>
                      {phase.status}
                    </span>
                  </div>
                  <h3 className="mt-5 font-serif text-3xl leading-tight tracking-[-0.03em] text-primary-dark">
                    {phase.title}
                  </h3>
                  <p className="mt-4 max-w-md text-sm leading-6 text-muted">
                    {phase.description}
                  </p>
                </div>

                <ul className="grid content-start gap-4 border-t border-border pt-6">
                  {phase.items.map((item) => (
                    <li key={item} className="flex gap-3 text-sm leading-6 text-foreground">
                      <span aria-hidden="true" className="mt-[0.65rem] size-1 shrink-0 rounded-full bg-secondary" />
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="vision-heading" className="bg-surface-muted">
        <div className="mx-auto grid w-full max-w-7xl gap-10 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20 lg:px-12 lg:py-28">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">
              The long-term vision
            </p>
          </div>
          <div>
            <h2
              id="vision-heading"
              className="max-w-4xl font-serif text-4xl leading-[1.12] tracking-[-0.04em] text-primary-dark text-balance sm:text-5xl"
            >
              A globally accessible ecosystem where reliable nutrition knowledge,
              community, and useful technology support healthier lives.
            </h2>
            <p className="mt-7 max-w-2xl text-base leading-7 text-muted">
              Organic Diet is more than a token. The project is intended to connect
              education, practical guidance, and transparent participation while
              keeping human wellbeing at the centre of its development.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/learn"
                className="inline-flex h-12 items-center justify-center rounded-full bg-primary px-6 text-sm font-medium text-white transition-colors hover:bg-primary-light"
              >
                Explore learning
              </Link>
              <Link
                href="/orgdiet-token"
                className="group inline-flex h-12 items-center justify-center gap-2 rounded-full border border-border bg-surface px-6 text-sm font-medium text-primary transition-colors hover:border-primary/30"
              >
                Understand ORGDIET
                <span className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <aside aria-labelledby="roadmap-disclaimer" className="bg-background">
        <div className="mx-auto w-full max-w-7xl px-5 py-14 sm:px-8 lg:px-12">
          <div className="grid gap-5 border border-border bg-surface px-6 py-7 sm:px-8 md:grid-cols-[10rem_1fr]">
            <h2
              id="roadmap-disclaimer"
              className="text-xs font-semibold tracking-[0.16em] text-danger uppercase"
            >
              Disclaimer
            </h2>
            <p className="text-xs leading-5 text-muted">
              Roadmap items are forward-looking intentions, not guarantees of
              delivery or timing. ORGDIET is an ecosystem utility token and does
              not guarantee investment returns or income. Cryptocurrency can
              involve loss of capital. Subscriber rewards and affiliate
              commissions depend on qualifying activity and are not guaranteed.
              Organic Diet provides general nutrition education and does not
              replace professional medical advice or treatment.
            </p>
          </div>
        </div>
      </aside>
    </main>
  );
}
