import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Clock3, Info, UserRound } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { BlogCover } from "@/components/blog/BlogCover";
import { BlogCard } from "@/components/blog/BlogCard";
import { ShareButtons } from "@/components/blog/ShareButtons";
import { CTASection } from "@/components/ui/CTASectionLegacy";
import { JsonLd } from "@/components/ui/JsonLd";
import { blogPosts, getPost } from "@/data/blog";
import { site } from "@/data/site";
import { articleSchema, breadcrumbSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { formatDate, readingTime } from "@/lib/utils";

type BlogPostPageProps = PageProps<"/blog/[slug]">;

// The page shell is fully derived from the slug, so let this route render
// per navigation instead of tying a prefetched App Shell to one URL.
export const instant = false;

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);

  if (!post) {
    return { title: "Article not found" };
  }

  return buildMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    keywords: [post.category, "The RAS insights", ...post.title.split(" ")],
    type: "article",
    publishedTime: post.date,
  });
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getPost(slug);

  if (!post) {
    notFound();
  }

  const minutes = readingTime(post.sections);
  const related = blogPosts
    .filter((item) => item.slug !== post.slug)
    .sort(
      (a, b) =>
        Number(b.category === post.category) -
        Number(a.category === post.category),
    )
    .slice(0, 2);

  const crumbs = [
    { name: "Home", href: "/" },
    { name: "Insights", href: "/blog" },
    { name: post.title, href: `/blog/${post.slug}` },
  ];

  return (
    <>
      <PageHero
        eyebrow={`Insights · ${post.category}`}
        title={post.title}
        description={post.excerpt}
        breadcrumbs={crumbs}
        compact
      />

      <section className="py-14 sm:py-20">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1fr_280px] lg:gap-16">
            <article className="min-w-0">
              <Reveal>
                <BlogCover
                  category={post.category}
                  title={post.title}
                  image={post.image}
                  imageAlt={post.imageAlt}
                  className="min-h-[220px]"
                />
              </Reveal>

              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-line pb-6 text-[13px] text-muted">
                <span className="flex items-center gap-1.5">
                  <UserRound className="h-3.5 w-3.5" aria-hidden="true" />
                  {post.author}
                </span>
                <span>{formatDate(post.date)}</span>
                <span className="flex items-center gap-1.5">
                  <Clock3 className="h-3.5 w-3.5" aria-hidden="true" />
                  {minutes} min read
                </span>
                {post.sample ? (
                  <span className="rounded-full border border-line px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em]">
                    Sample article
                  </span>
                ) : null}
              </div>

              {post.sample ? (
                <div className="mt-6 flex gap-3 rounded-xl border border-brand/20 bg-brand-soft/50 p-4">
                  <Info
                    className="mt-0.5 h-4 w-4 shrink-0 text-brand dark:text-accent-text"
                    aria-hidden="true"
                  />
                  <p className="text-xs leading-5 text-foreground/80">
                    This is sample editorial content for the new site preview,
                    written to demonstrate structure and tone. Replace or approve
                    it before production launch.
                  </p>
                </div>
              ) : null}

              <div className="mt-8 space-y-10">
                {post.sections.map((section) => (
                  <section
                    key={section.id}
                    aria-labelledby={section.id}
                    className="scroll-mt-32"
                  >
                    <h2
                      id={section.id}
                      className="text-2xl font-bold tracking-tight text-foreground"
                    >
                      {section.heading}
                    </h2>
                    <div className="mt-4 space-y-4 text-[15px] leading-8 text-muted sm:text-base">
                      {section.body.map((part, index) =>
                        Array.isArray(part) ? (
                          <ul
                            key={`list-${index}`}
                            className="space-y-2.5 rounded-xl border border-line bg-surface/40 p-5"
                          >
                            {part.map((item) => (
                              <li
                                key={item}
                                className="flex items-start gap-2.5 text-[15px] leading-6 text-foreground/90"
                              >
                                <span
                                  className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent-text"
                                  aria-hidden="true"
                                />
                                {item}
                              </li>
                            ))}
                          </ul>
                        ) : (
                          <p key={`p-${index}`}>{part}</p>
                        ),
                      )}
                    </div>
                  </section>
                ))}
              </div>

              <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                    Share this article
                  </p>
                  <div className="mt-3">
                    <ShareButtons title={post.title} />
                  </div>
                </div>
                <Link
                  href="/blog"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-accent-text hover:underline"
                >
                  All insights
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>

              <div className="mt-8 rounded-2xl border border-line bg-surface/60 p-6">
                <div className="flex items-start gap-3.5">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#7a22f5] to-[#b57dff] font-display text-[11px] font-bold text-white">
                    TR
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-foreground">
                      {post.author}
                    </p>
                    <p className="mt-1.5 text-sm leading-6 text-muted">
                      Editorial content from The RAS. We publish under the studio
                      name and only attribute articles to named team members
                      with their approval.
                    </p>
                  </div>
                </div>
              </div>
            </article>

            <aside className="hidden lg:block">
              <div className="sticky top-32 space-y-5">
                <div className="rounded-2xl border border-line bg-surface/60 p-5">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">
                    In this article
                  </p>
                  <nav aria-label="Table of contents" className="mt-3">
                    <ol className="space-y-2.5 text-[13px] leading-5">
                      {post.sections.map((section) => (
                        <li key={section.id}>
                          <a
                            href={`#${section.id}`}
                            className="text-muted transition-colors hover:text-accent-text"
                          >
                            {section.heading}
                          </a>
                        </li>
                      ))}
                    </ol>
                  </nav>
                </div>

                <div className="rounded-2xl border border-line bg-surface/60 p-5">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">
                    Share
                  </p>
                  <div className="mt-3">
                    <ShareButtons title={post.title} />
                  </div>
                </div>

                <div className="rounded-2xl border border-brand/20 bg-brand-soft/50 p-5">
                  <p className="text-sm font-semibold text-foreground">
                    Want this applied to your business?
                  </p>
                  <p className="mt-1.5 text-xs leading-5 text-muted">
                    A short conversation is the fastest way to know what is worth
                    building.
                  </p>
                  <ButtonLink href="/contact" size="sm" className="mt-4 w-full">
                    Get a free quote
                  </ButtonLink>
                </div>

                <div className="rounded-2xl border border-line bg-surface/60 p-5 text-xs leading-5 text-muted">
                  Based in {site.location}.
                  <br />
                  {site.availability}.
                </div>
              </div>
            </aside>
          </div>
        </Container>
      </section>

      {related.length ? (
        <section className="border-y border-line bg-surface/30 py-16 sm:py-20">
          <Container>
            <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-accent-text">
                  Keep reading
                </p>
                <h2 className="mt-3 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                  Related insights.
                </h2>
              </div>
              <ButtonLink href="/blog" variant="secondary" className="shrink-0">
                All articles
              </ButtonLink>
            </div>
            <div className="mt-8 grid gap-5 md:grid-cols-2">
              {related.map((item) => (
                <BlogCard key={item.slug} post={item} />
              ))}
            </div>
          </Container>
        </section>
      ) : null}

      <CTASection
        title="Let’s turn the idea into a plan."
        description="Tell us where the current site or process falls short. We will reply with a practical recommendation."
      />

      <JsonLd
        data={[articleSchema(post), breadcrumbSchema(crumbs)]}
      />
    </>
  );
}
