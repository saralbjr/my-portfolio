"use client";

import { useParams } from "next/navigation";
import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, Copy, Link2 } from "lucide-react";
import { getBlogPosts } from "@/app/actions/blog";
import type { BlogPost, BlogContentBlock } from "@/lib/blogUtils";

function CodeBlock({ block }: { block: BlogContentBlock }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(block.code ?? "");
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable */
    }
  };
  return (
    <figure className="overflow-hidden rounded-[var(--radius)] border border-line bg-surface">
      <figcaption className="flex items-center justify-between border-b border-line px-4 py-2">
        <span className="t-label">{block.language}</span>
        <button
          type="button"
          onClick={copy}
          className="t-label inline-flex items-center gap-1.5 rounded px-1.5 py-0.5 transition-colors hover:text-ink"
        >
          {copied ? <Check size={12} aria-hidden /> : <Copy size={12} aria-hidden />}
          {copied ? "Copied" : "Copy"}
        </button>
      </figcaption>
      <pre className="overflow-x-auto p-4 font-mono text-[0.8125rem] leading-relaxed text-ink">
        <code>{block.code}</code>
      </pre>
    </figure>
  );
}

function renderBlock(block: BlogContentBlock, index: number) {
  switch (block.type) {
    case "p":
      return <p key={index}>{block.text}</p>;
    case "h2":
      return <h2 key={index}>{block.text}</h2>;
    case "h3":
      return <h3 key={index}>{block.text}</h3>;
    case "ul":
      return (
        <ul key={index}>
          {block.items?.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      );
    case "code":
      return <CodeBlock key={index} block={block} />;
    case "quote":
      return (
        <blockquote key={index}>
          <p>{block.text}</p>
          {block.author && (
            <footer className="t-label mt-3 not-italic">— {block.author}</footer>
          )}
        </blockquote>
      );
    default:
      return null;
  }
}

export default function BlogPostDetailsPage() {
  const { slug } = useParams();
  const [scrollProgress, setScrollProgress] = useState(0);
  const [copied, setCopied] = useState(false);
  const [post, setPost] = useState<BlogPost | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    async function loadPost() {
      if (slug) {
        try {
          const allPosts = await getBlogPosts();
          const foundPost = allPosts.find((item) => item.slug === slug);
          setPost(foundPost || null);
        } catch (err) {
          console.error("Failed to load blog post", err);
        } finally {
          setIsLoaded(true);
        }
      }
    }
    loadPost();
  }, [slug]);

  // Reading progress
  useEffect(() => {
    const handleScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(total > 0 ? Math.min(1, window.scrollY / total) : 0);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [post]);

  useEffect(() => {
    if (post) document.title = `${post.title} | Saral Bajracharya`;
  }, [post]);

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable */
    }
  };

  if (!isLoaded) {
    return (
      <div className="container-x pb-24 pt-14 md:pt-20" aria-busy="true" aria-label="Loading article">
        <div className="mx-auto max-w-[680px] space-y-5">
          <div className="skeleton h-3 w-32" />
          <div className="skeleton h-10 w-full" />
          <div className="skeleton h-10 w-2/3" />
          <div className="space-y-3 pt-8">
            {[100, 96, 92, 98, 70].map((w, i) => (
              <div key={i} className="skeleton h-3.5" style={{ width: `${w}%` }} />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="container-x flex min-h-[60vh] flex-col justify-center py-24">
        <div className="mx-auto w-full max-w-[680px]">
          <p className="t-label">404 · Article</p>
          <h1 className="t-h1 mt-5">Article not found</h1>
          <p className="t-lead mt-4 max-w-[48ch]">
            The post you&apos;re looking for doesn&apos;t exist or may have been moved.
          </p>
          <Link href="/blog" className="btn btn-primary group mt-8">
            <ArrowLeft size={16} strokeWidth={1.75} className="nudge nudge-back" aria-hidden />
            Back to articles
          </Link>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Reading progress */}
      <div
        className="fixed inset-x-0 top-0 z-50 h-0.5 origin-left bg-accent"
        style={{ transform: `scaleX(${scrollProgress})` }}
        aria-hidden
      />

      <article className="container-x pb-24 pt-10 md:pb-32 md:pt-16">
        <div className="mx-auto max-w-[680px]">
          <Link
            href="/blog"
            className="t-small group inline-flex items-center gap-1.5 transition-colors hover:text-ink"
          >
            <ArrowLeft size={15} strokeWidth={1.75} className="nudge nudge-back" aria-hidden />
            All articles
          </Link>

          <header className="mt-10 md:mt-14">
            <p className="enter flex flex-wrap items-center gap-x-3 gap-y-1">
              <span className="tag">{post.category}</span>
              <span className="t-label" aria-hidden>
                ·
              </span>
              <time className="t-label">{post.date}</time>
              <span className="t-label" aria-hidden>
                ·
              </span>
              <span className="t-label">{post.readTime}</span>
            </p>
            <h1 className="t-h1 enter mt-5" style={{ ["--i" as string]: 1 }}>
              {post.title}
            </h1>
            {post.excerpt && (
              <p className="t-lead enter mt-5" style={{ ["--i" as string]: 2 }}>
                {post.excerpt}
              </p>
            )}
          </header>

          <hr className="rule my-10" />

          <div className="prose-article">{post.content.map(renderBlock)}</div>

          <footer className="mt-16 border-t border-line pt-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <p className="t-small">Written by Saral Bajracharya</p>
              <button type="button" onClick={handleShare} className="btn btn-secondary btn-sm">
                {copied ? <Check size={14} aria-hidden /> : <Link2 size={14} aria-hidden />}
                {copied ? "Link copied" : "Copy link"}
              </button>
            </div>
            <span className="sr-only" role="status" aria-live="polite">
              {copied ? "Link copied to clipboard" : ""}
            </span>

            <div className="mt-12 rounded-[var(--radius-lg)] bg-surface p-6 md:p-8">
              <p className="t-h3">Questions or thoughts on this article?</p>
              <p className="t-small mt-2 max-w-[46ch]">
                I&apos;m always happy to talk about SEO, analytics, and content.
              </p>
              <Link href="/#contact" className="group mt-5 inline-flex items-center gap-1.5 text-[0.9375rem] font-medium text-ink">
                Get in touch
                <ArrowRight size={16} strokeWidth={1.75} className="nudge nudge-x" aria-hidden />
              </Link>
            </div>
          </footer>
        </div>
      </article>
    </>
  );
}
