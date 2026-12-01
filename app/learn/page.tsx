import type { Metadata } from "next";
import Link from "next/link";
import articles from "@/data/articles.json";
import { LearnLibrary, type ArticlePreview } from "../components/learn-library";

export const metadata: Metadata = {
  title: "Nutrition & Healthy Living Articles",
  description:
    "Read practical nutrition articles about balanced meals, whole foods, meal planning, movement, sleep, and sustainable habits for everyday wellbeing.",
  alternates: { canonical: "/learn" },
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

export default function LearnPage() {
  const articlePreviews: ArticlePreview[] = articles.map((article) => ({
    id: article.id,
    slug: article.slug,
    title: article.title,
    excerpt: article.excerpt,
    category: article.category,
    format: article.format,
    readingTimeMinutes: article.readingTimeMinutes,
    image: article.image,
  }));
  const featuredArticle = [...articles]
    .filter((article) => article.featured)
    .sort((a, b) => a.featuredOrder - b.featuredOrder)[0];

  return (
    <main className="flex flex-1 flex-col bg-background text-foreground">
      <section className="bg-primary-dark text-white">
        <div className="mx-auto grid w-full max-w-7xl gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[0.75fr_1.25fr] lg:items-end lg:px-12 lg:py-24">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-accent" />
              <p className="text-xs font-semibold tracking-[0.2em] text-white/70 uppercase">
                Learn
              </p>
            </div>
            <p className="mt-8 max-w-sm text-sm leading-6 text-white/55">
              Practical nutrition education designed for real routines, varied
              cultures, and thoughtful everyday choices.
            </p>
          </div>
          <h1 className="max-w-4xl font-serif text-5xl leading-[0.98] tracking-[-0.05em] text-balance sm:text-6xl lg:text-7xl">
            Knowledge for everyday nourishment.
          </h1>
        </div>
      </section>

      {featuredArticle && (
        <section aria-labelledby="featured-article-heading" className="bg-background">
          <div className="mx-auto grid w-full max-w-7xl gap-8 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:gap-14 lg:px-12 lg:py-24">
            <div className="relative aspect-[16/10] overflow-hidden bg-surface-muted">
              <div
                role="img"
                aria-label={featuredArticle.image.alt}
                className="absolute inset-0 bg-cover"
                style={{
                  backgroundImage: `linear-gradient(180deg, transparent 68%, rgba(18,53,41,0.18)), url(${featuredArticle.image.src})`,
                  backgroundPosition: featuredArticle.image.position,
                }}
              />
            </div>

            <div>
              <p className="text-xs font-semibold tracking-[0.18em] text-secondary uppercase">
                Featured article
              </p>
              <div className="mt-4 flex items-center gap-2 text-[0.68rem] font-medium tracking-[0.1em] text-muted uppercase">
                <span>{featuredArticle.category}</span>
                <span aria-hidden="true" className="size-1 rounded-full bg-secondary" />
                <span>{featuredArticle.readingTimeMinutes} min read</span>
              </div>
              <h2
                id="featured-article-heading"
                className="mt-5 font-serif text-3xl leading-tight tracking-[-0.035em] text-primary-dark sm:text-4xl"
              >
                {featuredArticle.title}
              </h2>
              <p className="mt-5 max-w-xl text-base leading-7 text-muted">
                {featuredArticle.excerpt}
              </p>
              <Link
                href={`/learn/${featuredArticle.slug}`}
                className="group mt-7 inline-flex items-center gap-3 rounded-full bg-primary px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-primary-light"
              >
                Read featured article
                <span className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight />
                </span>
              </Link>
            </div>
          </div>
        </section>
      )}

      <LearnLibrary articles={articlePreviews} />

      <aside className="bg-background" aria-label="Health information notice">
        <div className="mx-auto w-full max-w-7xl px-5 py-10 sm:px-8 lg:px-12">
          <p className="max-w-4xl border-l border-secondary pl-4 text-xs leading-5 text-muted">
            Organic Diet articles provide general educational information and do
            not replace individual advice from a qualified healthcare or
            nutrition professional. Articles marked for professional review must
            be reviewed before public release.
          </p>
        </div>
      </aside>
    </main>
  );
}
