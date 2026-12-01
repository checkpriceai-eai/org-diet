import Image from "next/image";
import Link from "next/link";

const utilities = [
  {
    number: "01",
    title: "Access",
    description: "Pay for 30-day premium learning membership with ORGDIET.",
  },
  {
    number: "02",
    title: "Participation",
    description: "Receive eligible subscriber reward-pool distributions.",
  },
  {
    number: "03",
    title: "Referrals",
    description: "Receive optional affiliate commissions for successful referrals.",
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

export function TokenIntroduction() {
  return (
    <section aria-labelledby="token-heading" className="bg-surface-muted">
      <div className="mx-auto grid w-full max-w-7xl lg:grid-cols-2">
        <div className="flex flex-col justify-center px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-secondary" />
            <p className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">
              The ecosystem token
            </p>
          </div>

          <h2
            id="token-heading"
            className="mt-6 max-w-xl font-serif text-4xl leading-[1.06] tracking-[-0.04em] text-primary-dark text-balance sm:text-5xl"
          >
            One token connecting learning and participation.
          </h2>
          <p className="mt-6 max-w-xl text-base leading-7 text-muted">
            ORGDIET is the native ecosystem token on Solana. It provides a
            transparent way to access premium education and participate in
            eligible community programmes.
          </p>

          <div className="mt-9 border-y border-border">
            {utilities.map((utility) => (
              <div
                key={utility.number}
                className="grid grid-cols-[2rem_1fr] gap-4 border-b border-border py-5 last:border-b-0 sm:grid-cols-[2rem_7rem_1fr] sm:items-start"
              >
                <span className="font-mono text-[0.65rem] tracking-[0.14em] text-secondary">
                  {utility.number}
                </span>
                <h3 className="text-sm font-semibold text-primary-dark">
                  {utility.title}
                </h3>
                <p className="col-start-2 text-sm leading-6 text-muted sm:col-start-auto">
                  {utility.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <Link
              href="/orgdiet-token"
              className="group inline-flex w-fit items-center gap-3 rounded-full bg-primary px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-primary-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              Explore ORGDIET
              <span className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowUpRight />
              </span>
            </Link>
            <p className="text-xs font-medium tracking-[0.12em] text-primary uppercase">
              Solana · SPL Token
            </p>
          </div>

          <p className="mt-7 max-w-xl border-l border-secondary pl-4 text-xs leading-5 text-muted">
            Digital assets involve risk and may fluctuate in value. ORGDIET
            rewards depend on eligibility, actual activity, and available
            allocations; they are not fixed or guaranteed income.
          </p>
        </div>

        <div className="relative flex min-h-[30rem] items-center justify-center overflow-hidden bg-primary-dark px-8 py-16 sm:min-h-[38rem] lg:min-h-full">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(213,166,60,0.17),transparent_38%),linear-gradient(135deg,transparent_45%,rgba(255,255,255,0.025)_45%)]"
          />
          <div aria-hidden="true" className="absolute inset-10 rounded-full border border-white/8 sm:inset-16" />
          <div aria-hidden="true" className="absolute inset-20 rounded-full border border-accent/15 sm:inset-28" />

          <div className="relative w-full max-w-[25rem]">
            <Image
              src="/logo.png"
              alt="Organic Diet ORGDIET token emblem"
              width={1080}
              height={1080}
              className="h-auto w-full drop-shadow-[0_30px_45px_rgba(0,0,0,0.38)]"
              sizes="(max-width: 1024px) 70vw, 36vw"
            />
          </div>

          <div className="absolute inset-x-8 bottom-8 flex items-center justify-between border-t border-white/15 pt-4 text-[0.62rem] font-medium tracking-[0.16em] text-white/55 uppercase sm:inset-x-12 sm:bottom-10">
            <span>Organic Diet</span>
            <span>1,000,000,000 supply</span>
          </div>
        </div>
      </div>
    </section>
  );
}
