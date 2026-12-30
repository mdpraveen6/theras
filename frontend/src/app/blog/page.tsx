import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Info } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { BlogCover } from "@/components/blog/BlogCover";
import { BlogExplorer } from "@/components/blog/BlogExplorer";
import { CTASection } from "@/components/ui/CTASectionLegacy";
import { JsonLd } from "@/components/ui/JsonLd";
import { blogPosts } from "@/data/blog";
import { site } from "@/data/site";
import { breadcrumbSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { formatDate, readingTime } from "@/lib/utils";

export const metadata: Metadata = buildMetadata({
  title: "Insights",
  description:
    "Practical notes on AI automation, high-performing websites, and building custom software — from The RAS.",
  path: "/blog",
  keywords: [
    "AI automation insights",
    "web design articles",
    "custom software advice",
    "business website strategy",
  ],
});

const crumbs = [
  { name: "Home", href: "/" },
  { name: "Insights", href: "/blog" },
];

const featured = blogPosts.find((post) => post.featured) ?? blogPosts[0];

const blogSchema = {
  "@context": "https://schema.org",
  "@type": "Blog",
  name: "The RAS Insights",
  url: `${site.url}/blog`,
  description:
    "Practical notes on AI automation, high-performing websites, and custom software.",
  publisher: {
    "@type": "Organization",
    name: site.name,
    url: site.url,
  },
  blogPost: blogPosts.map((post) => ({
    "@type": "BlogPosting",
    headline: post.title,
    url: `${site.url}/blog/${post.slug}`,
    datePublished: post.date,
  })),
};

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="Insights"
        title={
          <>
            Notes on building{" "}
            <span className="text-gradient">better digital systems.</span>
          </>
        }
        description="Practical thinking on AI automation, conversion-focused websites, and software decisions — written for founders and small teams."
        breadcrumbs={crumbs}
        actions={
          <>
            <ButtonLink href="/contact" size="lg">
              Talk about your project
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink
              href="#articles"
              variant="outline-inverse"
              size="lg"
            >
              Browse articles
            </ButtonLink>
          </>
        }
        aside={
          <div className="rounded-2xl border border-line bg-background/80 p-5 shadow-[0_24px_60px_-50px_rgba(8,13,26,0.35)] backdrop-blur-md sm:p-6 dark:border-line dark:bg-surface/75 dark:shadow-none">
            <p className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-muted dark:text-white/55">
              <Info className="h-3.5 w-3.5 text-accent-text" aria-hidden="true" />
              Sample content notice
            </p>
            <p className="mt-4 text-sm leading-6 text-foreground/80 dark:text-white/70">
              The three articles below are clearly labelled sample content for
              this new site preview. They are written to demonstrate the
              editorial system, not attributed to named employees or passed off
              as client results.
            </p>
            <p className="mt-3 text-sm leading-6 text-muted dark:text-white/55">
              Replace or approve them before the production launch.
            </p>
            <p className="mt-5 border-t border-line pt-4 text-xs text-muted/80 dark:border-line dark:text-white/45">
              {site.location} · {site.availability}
            </p>
          </div>
        }
      />

      {featured ? (
        <section className="pt-16 sm:pt-20">
          <Container>
            <Reveal>
              <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-accent-text">
                Featured insight
              </p>
              <Link
                href={`/blog/${featured.slug}`}
                className="group card-hover grid overflow-hidden rounded-3xl border border-line bg-surface/60 p-3 lg:grid-cols-[1.05fr_0.95fr]"
              >
                <BlogCover
                  category={featured.category}
                  title={featured.title}
                  image={featured.image}
                  imageAlt={featured.imageAlt}
                  className="h-full min-h-[240px]"
                />
                <div className="flex flex-col justify-center p-5 sm:p-8">
                  <div className="flex flex-wrap items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
                    <span>{formatDate(featured.date)}</span>
                    <span
                      className="h-1 w-1 rounded-full bg-muted/40"
                      aria-hidden="true"
                    />
                    <span>{readingTime(featured.sections)} min read</span>
                    <span className="rounded-full border border-line px-2 py-0.5 text-[9px]">
                      Sample
                    </span>
                  </div>
                  <h2 className="mt-4 text-2xl font-bold leading-tight tracking-tight text-foreground sm:text-3xl">
                    {featured.title}
                  </h2>
                  <p className="mt-3 text-sm leading-7 text-muted sm:text-[15px]">
                    {featured.excerpt}
                  </p>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-accent-text">
                    Read the article
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </Link>
            </Reveal>
          </Container>
        </section>
      ) : null}

      <section id="articles" className="scroll-mt-32 py-16 sm:py-20">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="All insights"
              title="Browse the notebook."
              description="Search by topic or scan everything. Each article is self-contained and written for practical use."
            />
          </Reveal>
          <Reveal delay={0.05} className="mt-10">
            <BlogExplorer />
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-10 flex flex-col gap-4 rounded-2xl border border-line bg-surface/60 p-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm font-semibold text-foreground">
                  Want these ideas applied to your business?
                </p>
                <p className="mt-1 text-sm text-muted">
                  Start with a conversation. No pitch deck, no obligation.
                </p>
              </div>
              <ButtonLink href="/contact" variant="secondary" className="shrink-0">
                Get in touch
              </ButtonLink>
            </div>
          </Reveal>
        </Container>
      </section>

      <CTASection
        title="Have a question worth writing about?"
        description="We are happy to talk through the problem directly, even if it does not become a project."
      />

      <JsonLd data={[breadcrumbSchema(crumbs), blogSchema]} />
    </>
  );
}
