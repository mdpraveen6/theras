import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { blogPosts } from "@/data/blog";
import { formatDate, readingTime } from "@/lib/utils";

const coverPositions = ["50% 50%", "56% 38%", "50% 50%"];

export function HomeInsights() {
  const posts = blogPosts.slice(0, 3);

  return (
    <section className="relative isolate overflow-hidden border-b border-line bg-background py-24 sm:py-32 dark:border-line dark:bg-background">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.24em] text-accent dark:text-accent-bright">
              <span
                className="h-px w-6 bg-accent dark:bg-accent-bright"
                aria-hidden="true"
              />
              Insights
            </p>
            <h2 className="mt-5 text-[34px] font-light leading-[1.02] tracking-[-0.045em] text-foreground sm:text-[48px] lg:text-[58px] dark:text-white">
              Practical thinking for{" "}
              <span className="italic text-accent">
                digital decisions.
              </span>
            </h2>
            <p className="mt-5 max-w-xl text-[15px] leading-7 text-muted sm:text-base dark:text-white/60">
              Short, useful notes on web strategy, AI, and engineering. Articles
              are clearly labelled while the editorial library is being built.
            </p>
          </div>
          <ButtonLink
            href="/blog"
            variant="secondary"
            className="shrink-0 dark:border-white/25 dark:text-white"
          >
            All insights
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </ButtonLink>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3 lg:mt-16">
          {posts.map((post, index) => {
            const position =
              coverPositions[index % coverPositions.length] ?? "50% 50%";

            return (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group flex flex-col overflow-hidden border border-line bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-accent/70 hover:shadow-[0_32px_74px_-50px_rgba(10,8,56,0.5)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background dark:border-line dark:bg-surface dark:hover:shadow-none"
              >
                <div className="relative aspect-[16/11] overflow-hidden bg-[#0b1030] dark:bg-[#080512]">
                  <Image
                    src={post.image}
                    alt={post.imageAlt}
                    fill
                    sizes="(min-width: 768px) 420px, 100vw"
                    style={{ objectPosition: position }}
                    className="object-cover transition-transform duration-[1600ms] ease-out group-hover:scale-[1.07]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,9,30,0.46)_0%,rgba(7,9,30,0.08)_32%,rgba(7,9,30,0.12)_52%,rgba(7,9,30,0.86)_100%)] dark:bg-[linear-gradient(180deg,rgba(8,5,18,0.5)_0%,rgba(8,5,18,0.1)_32%,rgba(8,5,18,0.16)_52%,rgba(8,5,18,0.88)_100%)]"
                  />

                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-4 right-3 select-none font-display text-[96px] font-light leading-none tracking-[-0.08em] text-white/[0.16] transition-transform duration-500 group-hover:-translate-y-1.5"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div className="relative flex h-full flex-col justify-between p-5 sm:p-6">
                    <div className="flex items-start justify-between gap-3">
                      <span className="border border-white/25 bg-[#0a0824]/45 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-md">
                        {post.category}
                      </span>
                      <span className="font-display text-[10px] font-medium tabular-nums tracking-[0.24em] text-white/70">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>

                    <h3 className="relative max-w-[94%] text-balance text-[21px] font-normal leading-[1.22] tracking-[-0.025em] text-white [text-shadow:0_1px_18px_rgba(7,9,30,0.45)]">
                      {post.title}
                    </h3>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[9px] font-semibold uppercase tracking-[0.16em] text-muted dark:text-white/45">
                    <span>{formatDate(post.date)}</span>
                    <span
                      aria-hidden="true"
                      className="h-1 w-1 bg-line-strong dark:bg-white/25"
                    />
                    <span>{readingTime(post.sections)} min read</span>
                  </div>

                  <p className="mt-3 flex-1 line-clamp-3 text-[13px] leading-6 text-muted dark:text-white/55">
                    {post.excerpt}
                  </p>

                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-line pt-4 dark:border-white/10">
                    <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-foreground transition-colors group-hover:text-accent dark:text-white dark:group-hover:text-accent-bright">
                      Read article
                      <ArrowUpRight
                        className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </span>
                    {post.sample ? (
                      <span className="border border-line px-2 py-0.5 text-[8px] font-medium uppercase tracking-[0.12em] text-muted dark:border-white/15 dark:text-white/50">
                        Sample
                      </span>
                    ) : null}
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
