import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BlogCover } from "@/components/blog/BlogCover";
import type { BlogPost } from "@/types";
import { formatDate, readingTime } from "@/lib/utils";

export function BlogCard({ post }: { post: BlogPost }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group card-hover flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface/60 p-2.5"
    >
      <BlogCover
        category={post.category}
        title={post.title}
        image={post.image}
        imageAlt={post.imageAlt}
        compact
      />

      <div className="flex flex-1 flex-col p-4">
        <div className="flex flex-wrap items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
          <span>{formatDate(post.date)}</span>
          <span className="h-1 w-1 rounded-full bg-muted/40" aria-hidden="true" />
          <span>{readingTime(post.sections)} min read</span>
          {post.sample ? (
            <span className="ml-auto rounded-full border border-line px-2 py-0.5 text-[9px] text-muted">
              Sample
            </span>
          ) : null}
        </div>

        <h3 className="mt-3 text-lg font-semibold leading-snug tracking-tight text-foreground">
          {post.title}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-6 text-muted">
          {post.excerpt}
        </p>

        <span className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-medium text-accent-text">
          Read article
          <ArrowUpRight
            className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </span>
      </div>
    </Link>
  );
}
