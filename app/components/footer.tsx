import Image from "next/image";
import Link from "next/link";
import { CurrentYear } from "./current-year";

const navigation = [
  { href: "/", label: "Home" },
  { href: "/orgdiet-token", label: "ORGDIET Token" },
  { href: "/learn", label: "Learn" },
  { href: "/roadmap", label: "Roadmap" },
];

export function Footer() {
  return (
    <footer className="bg-primary-dark text-white">
      <div className="mx-auto w-full max-w-7xl px-5 py-12 sm:px-8 sm:py-14 lg:px-12">
        <div className="flex flex-col gap-10 border-b border-white/15 pb-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <Link href="/" className="inline-flex items-center gap-3" aria-label="Organic Diet home">
              <Image
                src="/logo.png"
                alt=""
                width={42}
                height={42}
                className="size-10 object-contain"
              />
              <span className="text-sm font-semibold tracking-[0.14em] uppercase">
                Organic Diet
              </span>
            </Link>
            <p className="mt-4 text-sm leading-6 text-white/60">
              Practical nutrition education for better food choices and healthier
              everyday living.
            </p>
          </div>

          <div className="flex flex-col gap-7 sm:flex-row sm:items-center sm:gap-9">
            <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-3">
              {navigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-sm text-white/65 transition-colors hover:text-white"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <a
              href="https://drive.google.com/file/d/1Xg2UIdTCNamMIxLqkgi2GQSS1T_S3zXr/view?usp=drive_link"
              target="_blank"
              rel="noopener noreferrer"
              className="w-fit border-b border-white/35 pb-1 text-sm text-white transition-colors hover:border-white"
            >
              White paper
            </a>
          </div>
        </div>

        <p className="max-w-5xl border-b border-white/15 py-7 text-[0.68rem] leading-5 text-white/45">
          Organic Diet provides general educational information and does not
          replace professional medical, nutritional, legal, or financial advice.
          Digital assets involve risk, and ecosystem rewards are subject to
          eligibility, actual activity, and availability; they are not fixed or
          guaranteed income.
        </p>

        <div className="flex flex-col gap-2 pt-6 text-[0.65rem] tracking-wide text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <CurrentYear /> Organic Diet. All rights reserved.
          </p>
          <p>Eat Natural. Live Healthy.</p>
        </div>
      </div>
    </footer>
  );
}
