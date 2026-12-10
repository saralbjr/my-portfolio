"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Section from "@/components/Section";
import { PostList, PostListSkeleton } from "@/components/PostList";
import { getBlogPosts } from "@/app/actions/blog";
import type { BlogPost } from "@/lib/blogUtils";

const HOME_LIMIT = 3;

export default function Blog() {
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadPosts() {
      try {
        const posts = await getBlogPosts();
        setBlogPosts(posts);
      } catch (err) {
        console.error("Failed to load blog posts", err);
      } finally {
        setIsLoading(false);
      }
    }
    loadPosts();
  }, []);

  return (
    <Section
      id="blog"
      index="05"
      label="Writing"
      title={["Exploring the intersection of", "marketing, search, and AI."]}
      intro="Writing on SEO in AI-powered search, AEO and GEO, how AI is changing marketing workflows, the shift to automation, content strategy, and the role of AI in modern business."
    >
      <div aria-live="polite" aria-busy={isLoading}>
        {isLoading ? (
          <PostListSkeleton />
        ) : blogPosts.length === 0 ? (
          <div className="border-y border-line py-10">
            <p className="text-[0.9375rem] text-ink">First articles are on the way.</p>
            <p className="t-small mt-1.5 max-w-[52ch]">
              New articles on SEO, analytics, and growth strategy are being written.
            </p>
          </div>
        ) : (
          <PostList posts={blogPosts.slice(0, HOME_LIMIT)} />
        )}
      </div>

      <Link
        href="/blog"
        className="group mt-8 inline-flex items-center gap-1.5 text-[0.9375rem] font-medium text-ink"
      >
        {blogPosts.length > HOME_LIMIT ? `All ${blogPosts.length} articles` : "Visit the blog"}
        <ArrowRight size={16} strokeWidth={1.75} className="nudge nudge-x" aria-hidden />
      </Link>
    </Section>
  );
}
