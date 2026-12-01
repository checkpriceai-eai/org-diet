import Link from "next/link";
import articles from "@/data/articles.json";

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

export function FeaturedLearning() {
  const featuredArticles = articles
    .filter((article) => article.featured)
    .sort((a, b) => a.featuredOrder - b.featuredOrder)
    .slice(0, 3);

  return (
    <section aria-labelledby="learning-heading" className="bg-surface">
      <div className="mx-auto w-full max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
        <div className="flex flex-col gap-7 border-b border-border pb-9 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-secondary" />
              <p className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">
                Featured learning
              </p>
            </div>
            <h2
              id="learning-heading"
              className="mt-5 max-w-2xl font-serif text-3xl leading-tight tracking-[-0.035em] text-primary-dark text-balance sm:text-4xl"
            >
              Useful knowledge for healthier everyday choices.
            </h2>
          </div>

          <Link
            href="/learn"
            className="group inline-flex w-fit items-center gap-2 text-sm font-medium text-primary"
          >
            View all learning
            <span className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
              <ArrowUpRight />
            </span>
          </Link>
        </div>

        <div className="grid gap-x-6 gap-y-12 pt-10 md:grid-cols-3 lg:gap-x-8">
          {featuredArticles.map((article) => (
            <article key={article.id} className="group">
              <Link href={`/learn/${article.slug}`} className="block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary">
                <div className="relative aspect-[4/3] overflow-hidden bg-surface-muted">
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 scale-[1.01] bg-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    style={{
                      backgroundImage: `linear-gradient(180deg, transparent 65%, rgba(18,53,41,0.18)), url(${article.image.src})`,
                      backgroundPosition: article.image.position,
                    }}
                  />
                  <span className="absolute left-4 top-4 bg-surface/95 px-3 py-1.5 text-[0.62rem] font-semibold tracking-[0.12em] text-primary uppercase backdrop-blur-sm">
                    {article.format}
                  </span>
                </div>

                <div className="pt-5">
                  <div className="flex items-center gap-2 text-[0.65rem] font-medium tracking-[0.11em] text-muted uppercase">
                    <span>{article.category}</span>
                    <span aria-hidden="true" className="size-1 rounded-full bg-secondary" />
                    <span>{article.readingTimeMinutes} min read</span>
                  </div>
                  <h3 className="mt-3 font-serif text-2xl leading-tight tracking-[-0.025em] text-primary-dark transition-colors group-hover:text-primary-light">
                    {article.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-muted">
                    {article.excerpt}
                  </p>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
