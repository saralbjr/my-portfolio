import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { BlogPost } from "@/lib/blogUtils";

/** Ruled list of articles. The whole row is clickable via the title's stretched link. */
export function PostList({
  posts,
  headingLevel = "h3",
}: {
  posts: BlogPost[];
  headingLevel?: "h2" | "h3";
}) {
  const Heading = headingLevel;
  return (
    <ul className="border-b border-line">
      {posts.map((post, i) => (
        <li key={post.id} className="reveal" style={{ ["--i" as string]: Math.min(i, 4) }}>
          <article className="group relative grid gap-y-2 border-t border-line py-6 transition-colors md:grid-cols-[150px_1fr_auto] md:gap-x-8 md:py-7">
            <p className="t-label md:pt-1">{post.date}</p>
            <div>
              <Heading className="t-h3">
                <Link
                  href={post.link}
                  className="rounded-sm transition-colors after:absolute after:inset-0 after:content-[''] group-hover:text-accent"
                >
                  {post.title}
                </Link>
              </Heading>
              <p className="t-small mt-2 line-clamp-2 max-w-[62ch]">{post.excerpt}</p>
            </div>
            <div className="flex items-start gap-4 md:pt-1">
              <p className="t-label">
                {post.category} · {post.readTime}
              </p>
              <ArrowUpRight
                size={16}
                strokeWidth={1.75}
                aria-hidden
                className="nudge nudge-xy hidden text-ink-subtle group-hover:text-accent md:block"
              />
            </div>
          </article>
        </li>
      ))}
    </ul>
  );
}

export function PostListSkeleton({ rows = 3 }: { rows?: number }) {
  return (
    <ul className="border-b border-line" aria-hidden>
      {Array.from({ length: rows }).map((_, i) => (
        <li
          key={i}
          className="grid gap-y-3 border-t border-line py-7 md:grid-cols-[150px_1fr_auto] md:gap-x-8"
        >
          <div className="skeleton h-3 w-24" />
          <div className="space-y-3">
            <div className="skeleton h-4 w-3/4" />
            <div className="skeleton h-3 w-full max-w-md" />
          </div>
          <div className="skeleton h-3 w-28" />
        </li>
      ))}
    </ul>
  );
}
