"use client";

import { useEffect, useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { PostList, PostListSkeleton } from "@/components/PostList";
import { getBlogPosts } from "@/app/actions/blog";
import type { BlogPost } from "@/lib/blogUtils";

export default function BlogListPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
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

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(blogPosts.map((post) => post.category)))],
    [blogPosts],
  );

  const filteredPosts = blogPosts.filter((post) => {
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      post.title.toLowerCase().includes(q) || post.excerpt.toLowerCase().includes(q);
    const matchesCategory = selectedCategory === "All" || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const resetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("All");
  };

  return (
    <div className="container-x pb-24 pt-14 md:pb-32 md:pt-20">
      <header className="grid gap-y-6 md:grid-cols-12 md:gap-x-8">
        <p className="t-label enter md:col-span-3">Writing</p>
        <div className="md:col-span-9">
          <h1 className="t-h1 enter max-w-[20ch]" style={{ ["--i" as string]: 1 }}>
            Marketing, search &amp; AI
          </h1>
          <p className="t-lead enter mt-5 max-w-[58ch]" style={{ ["--i" as string]: 2 }}>
            I write about digital marketing, search optimization, artificial intelligence, content
            strategy, and the changing role of technology in business operations.
          </p>
        </div>
      </header>

      <div className="mt-14 md:mt-20 md:grid md:grid-cols-12 md:gap-x-8">
        <div className="md:col-span-9 md:col-start-4">
          {isLoading ? (
            <div aria-busy="true" aria-label="Loading articles">
              <PostListSkeleton rows={4} />
            </div>
          ) : blogPosts.length === 0 ? (
            <div className="border-y border-line py-14">
              <p className="t-h3">No articles yet</p>
              <p className="t-small mt-2 max-w-[52ch]">
                New content is being written. Check back soon for insights on SEO, analytics, and
                digital growth strategy.
              </p>
            </div>
          ) : (
            <>
              {/* Search + filters */}
              <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div className="relative w-full md:max-w-xs">
                  <label htmlFor="post-search" className="sr-only">
                    Search articles
                  </label>
                  <Search
                    size={16}
                    strokeWidth={1.75}
                    className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-subtle"
                    aria-hidden
                  />
                  <input
                    id="post-search"
                    type="search"
                    placeholder="Search articles"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="input pl-10 pr-9"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      className="absolute right-2 top-1/2 grid size-7 -translate-y-1/2 place-items-center rounded-md text-ink-subtle hover:bg-surface hover:text-ink"
                      aria-label="Clear search"
                    >
                      <X size={14} aria-hidden />
                    </button>
                  )}
                </div>

                {categories.length > 2 && (
                  <div
                    role="group"
                    aria-label="Filter by category"
                    className="-mx-1 flex gap-1 overflow-x-auto px-1 pb-1 md:pb-0"
                  >
                    {categories.map((category) => {
                      const isSelected = selectedCategory === category;
                      return (
                        <button
                          key={category}
                          type="button"
                          aria-pressed={isSelected}
                          onClick={() => setSelectedCategory(category)}
                          className={`h-9 shrink-0 rounded-lg px-3 text-sm transition-colors ${
                            isSelected
                              ? "bg-ink text-canvas"
                              : "text-ink-muted hover:bg-surface hover:text-ink"
                          }`}
                        >
                          {category}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              <p className="t-label mb-3" aria-live="polite">
                {filteredPosts.length} {filteredPosts.length === 1 ? "article" : "articles"}
              </p>

              {filteredPosts.length > 0 ? (
                <PostList posts={filteredPosts} headingLevel="h2" />
              ) : (
                <div className="border-y border-line py-14">
                  <p className="text-[0.9375rem] text-ink">No articles match your search.</p>
                  <button type="button" onClick={resetFilters} className="btn btn-secondary btn-sm mt-5">
                    Reset filters
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
