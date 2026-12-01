import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import articles from "@/data/articles.json";
import { siteUrl } from "@/lib/site";

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

type ArticlePageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata(
  props: ArticlePageProps,
): Promise<Metadata> {
  const { slug } = await props.params;
  const article = articles.find((item) => item.slug === slug);

  if (!article) return {};

  return {
    title: article.seo.title.replace(" | Organic Diet", ""),
    description: article.seo.description,
    alternates: { canonical: `/learn/${article.slug}` },
    openGraph: {
      type: "article",
      title: article.title,
      description: article.seo.description,
      url: `/learn/${article.slug}`,
      images: [{ url: article.image.src, alt: article.image.alt }],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.seo.description,
      images: [article.image.src],
    },
  };
}

function ArrowLeft() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="size-4">
      <path d="m12.5 5-5 5 5 5M8 10h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default async function ArticlePage(props: ArticlePageProps) {
  const { slug } = await props.params;
  const article = articles.find((item) => item.slug === slug);

  if (!article) notFound();

  const articleIndex = articles.findIndex((item) => item.slug === slug);
  const nextArticle = articles[(articleIndex + 1) % articles.length];
  const formattedDate = new Intl.DateTimeFormat("en", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(`${article.updatedAt}T00:00:00`));
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.seo.description,
    image: `${siteUrl}${article.image.src}`,
    mainEntityOfPage: `${siteUrl}/learn/${article.slug}`,
    dateModified: article.updatedAt,
    author: { "@type": "Organization", name: article.author.name },
    publisher: { "@type": "Organization", name: "Organic Diet" },
  };

  return (
    <main className="flex flex-1 flex-col bg-background text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd).replace(/</g, "\\u003c") }}
      />

      <header className="bg-primary-dark text-white">
        <div className="mx-auto w-full max-w-7xl px-5 pb-16 pt-10 sm:px-8 sm:pb-20 lg:px-12 lg:pb-24">
          <Link href="/learn" className="inline-flex items-center gap-2 text-sm text-white/65 transition-colors hover:text-white">
            <ArrowLeft />
            All articles
          </Link>
          <div className="mt-12 flex flex-wrap items-center gap-3 text-[0.68rem] font-semibold tracking-[0.14em] text-white/60 uppercase">
            <span className="text-accent">{article.category}</span>
            <span aria-hidden="true" className="size-1 rounded-full bg-white/30" />
            <span>{article.readingTimeMinutes} min read</span>
            <span aria-hidden="true" className="size-1 rounded-full bg-white/30" />
            <time dateTime={article.updatedAt}>Updated {formattedDate}</time>
          </div>
          <h1 className="mt-6 max-w-4xl font-serif text-4xl leading-[1.03] tracking-[-0.045em] text-balance sm:text-6xl lg:text-7xl">
            {article.title}
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-white/68">
            {article.excerpt}
          </p>
          <div className="mt-9 flex items-center gap-4 border-t border-white/12 pt-6">
            <div className="flex size-10 items-center justify-center rounded-full bg-white/10 font-serif text-lg text-accent">O</div>
            <div>
              <p className="text-sm font-medium">{article.author.name}</p>
              <p className="mt-0.5 text-xs text-white/50">{article.author.role}</p>
            </div>
          </div>
        </div>
      </header>

      <div className="mx-auto w-full max-w-7xl px-5 pt-8 sm:px-8 lg:px-12">
        <div className="relative aspect-[16/8] overflow-hidden bg-surface-muted">
          <div
            role="img"
            aria-label={article.image.alt}
            className="absolute inset-0 bg-cover"
            style={{ backgroundImage: `url(${article.image.src})`, backgroundPosition: article.image.position }}
          />
        </div>
      </div>

      <div className="mx-auto grid w-full max-w-6xl gap-12 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[minmax(0,1fr)_15rem] lg:px-12 lg:py-24">
        <article className="min-w-0">
          <p className="font-serif text-2xl leading-9 tracking-[-0.02em] text-primary-dark sm:text-3xl sm:leading-10">
            {article.introduction}
          </p>

          <div className="mt-12 space-y-12">
            {article.sections.map((section, index) => (
              <section key={section.heading} aria-labelledby={`section-${index}`}>
                <h2 id={`section-${index}`} className="font-serif text-3xl tracking-[-0.03em] text-primary-dark">
                  {section.heading}
                </h2>
                <div className="mt-5 space-y-5 text-base leading-8 text-muted">
                  {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                </div>
              </section>
            ))}
          </div>

          <section aria-labelledby="takeaways-heading" className="mt-14 bg-surface p-6 sm:p-8">
            <p className="text-xs font-semibold tracking-[0.18em] text-secondary uppercase">Keep in mind</p>
            <h2 id="takeaways-heading" className="mt-3 font-serif text-3xl tracking-[-0.03em] text-primary-dark">Key takeaways</h2>
            <ul className="mt-6 space-y-4">
              {article.keyTakeaways.map((takeaway) => (
                <li key={takeaway} className="flex gap-3 text-sm leading-6 text-muted">
                  <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-secondary" />
                  {takeaway}
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="references-heading" className="mt-14 border-t border-border pt-10">
            <h2 id="references-heading" className="font-serif text-2xl tracking-[-0.025em] text-primary-dark">References and further reading</h2>
            <ol className="mt-6 space-y-4">
              {article.references.map((reference, index) => (
                <li key={reference.url} className="grid grid-cols-[1.5rem_1fr] gap-2 text-sm leading-6 text-muted">
                  <span className="font-medium text-secondary">{index + 1}.</span>
                  <span>
                    {reference.publisher}.{" "}
                    <a href={reference.url} target="_blank" rel="noreferrer" className="font-medium text-primary underline decoration-primary/25 underline-offset-4 transition-colors hover:decoration-primary">
                      {reference.title}
                    </a>
                  </span>
                </li>
              ))}
            </ol>
          </section>

          <aside className="mt-12 border-l-2 border-secondary bg-surface px-5 py-4 text-xs leading-5 text-muted">
            <strong className="text-primary-dark">Health information notice: </strong>
            {article.disclaimer}
          </aside>
        </article>

        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="border-t border-border pt-5">
            <p className="text-[0.65rem] font-semibold tracking-[0.15em] text-muted uppercase">Editorial status</p>
            <p className="mt-3 text-sm leading-6 text-primary-dark">{article.review.status}</p>
          </div>
          <div className="mt-8 border-t border-border pt-5">
            <p className="text-[0.65rem] font-semibold tracking-[0.15em] text-muted uppercase">Topics</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {article.tags.map((tag) => <span key={tag} className="rounded-full bg-surface px-3 py-1.5 text-[0.68rem] text-primary">{tag}</span>)}
            </div>
          </div>
        </aside>
      </div>

      <aside className="bg-primary text-white">
        <div className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-5 py-14 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-12">
          <div>
            <p className="text-xs font-semibold tracking-[0.16em] text-white/55 uppercase">Continue learning</p>
            <h2 className="mt-3 max-w-xl font-serif text-3xl leading-tight tracking-[-0.03em]">{nextArticle.title}</h2>
          </div>
          <Link href={`/learn/${nextArticle.slug}`} className="inline-flex h-11 shrink-0 items-center justify-center rounded-full bg-white px-5 text-sm font-medium text-primary-dark transition-colors hover:bg-background">
            Read next article
          </Link>
        </div>
      </aside>
    </main>
  );
}
