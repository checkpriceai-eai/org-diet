"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

export type ArticlePreview = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  format: string;
  readingTimeMinutes: number;
  image: {
    src: string;
    alt: string;
    position: string;
  };
};

type LearnLibraryProps = {
  articles: ArticlePreview[];
};

export function LearnLibrary({ articles }: LearnLibraryProps) {
  const categories = ["All", ...new Set(articles.map((article) => article.category))];
  const [activeCategory, setActiveCategory] = useState("All");

  const visibleArticles = useMemo(
    () =>
      activeCategory === "All"
        ? articles
        : articles.filter((article) => article.category === activeCategory),
    [activeCategory, articles],
  );

  return (
    <section aria-labelledby="article-library-heading" className="bg-surface">
      <div className="mx-auto w-full max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
        <div className="flex flex-col gap-7 border-b border-border pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">
              Browse the library
            </p>
            <h2
              id="article-library-heading"
              className="mt-4 font-serif text-3xl tracking-[-0.035em] text-primary-dark sm:text-4xl"
            >
              All articles
            </h2>
          </div>

          <div className="flex flex-wrap gap-2" aria-label="Filter articles by topic">
            {categories.map((category) => {
              const isActive = category === activeCategory;

              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full border px-4 py-2 text-xs font-medium transition-colors ${
                    isActive
                      ? "border-primary bg-primary text-white"
                      : "border-border bg-transparent text-muted hover:border-primary/40 hover:text-primary"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid gap-x-7 gap-y-12 pt-10 md:grid-cols-2 lg:grid-cols-3">
          {visibleArticles.map((article) => (
            <article key={article.id} className="group">
              <Link
                href={`/learn/${article.slug}`}
                className="block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-surface-muted">
                  <div
                    role="img"
                    aria-label={article.image.alt}
                    className="absolute inset-0 scale-[1.01] bg-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    style={{
                      backgroundImage: `linear-gradient(180deg, transparent 65%, rgba(18,53,41,0.16)), url(${article.image.src})`,
                      backgroundPosition: article.image.position,
                    }}
                  />
                  <span className="absolute left-4 top-4 bg-surface/95 px-3 py-1.5 text-[0.62rem] font-semibold tracking-[0.12em] text-primary uppercase backdrop-blur-sm">
                    {article.format}
                  </span>
                </div>

                <div className="pt-5">
                  <div className="flex items-center gap-2 text-[0.65rem] font-medium tracking-[0.1em] text-muted uppercase">
                    <span>{article.category}</span>
                    <span aria-hidden="true" className="size-1 rounded-full bg-secondary" />
                    <span>{article.readingTimeMinutes} min read</span>
                  </div>
                  <h3 className="mt-3 font-serif text-2xl leading-tight tracking-[-0.025em] text-primary-dark transition-colors group-hover:text-primary-light">
                    {article.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-muted">{article.excerpt}</p>
                  <span className="mt-5 inline-flex border-b border-primary/30 pb-1 text-xs font-semibold tracking-[0.1em] text-primary uppercase transition-colors group-hover:border-primary">
                    Read article
                  </span>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
