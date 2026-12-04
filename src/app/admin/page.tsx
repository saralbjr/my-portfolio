"use client";

import { useState, useEffect, useRef } from "react";
import {
  Lock,
  Unlock,
  LogOut,
  Plus,
  Pencil,
  Trash2,
  ExternalLink,
  X,
  ArrowLeft,
  CheckCircle2,
  AlertTriangle,
  BookOpen,
} from "lucide-react";
import Link from "next/link";
import {
  loginAdmin,
  logoutAdmin,
  checkIsAdmin,
  getBlogPosts,
  saveBlogPost,
  deleteBlogPost,
} from "@/app/actions/blog";
import { blocksToMarkdown, BlogPost } from "@/lib/blogUtils";

type FormData = {
  title: string;
  slug: string;
  excerpt: string;
  category: string;
  readTime: string;
  date: string;
  contentMarkdown: string;
};

const EMPTY_FORM: FormData = {
  title: "",
  slug: "",
  excerpt: "",
  category: "",
  readTime: "5 min read",
  date: "",
  contentMarkdown: "",
};

const MARKDOWN_GUIDE = [
  { label: "Headings", code: "## Section title", note: "Section header within the article." },
  { label: "Lists", code: "- First item\n- Second item", note: "Rendered as a bulleted list." },
  { label: "Quotes", code: "> Quote text\n> — Author", note: "Pull quote with optional author." },
  { label: "Code", code: "```javascript\nconst x = 1;\n```", note: "Code block with a copy button." },
];

/** Closes on Escape and keeps Tab focus inside the dialog while it is open. */
function useDialog(open: boolean, onClose: () => void) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const node = ref.current;
    const focusables = () =>
      Array.from(
        node?.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], input:not([disabled]), textarea:not([disabled]), select, [tabindex]:not([tabindex="-1"])',
        ) ?? [],
      );
    const first = node?.querySelector<HTMLElement>("[data-autofocus]") ?? focusables()[0];
    first?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "Tab") {
        const items = focusables();
        if (!items.length) return;
        const firstEl = items[0];
        const lastEl = items[items.length - 1];
        if (e.shiftKey && document.activeElement === firstEl) {
          e.preventDefault();
          lastEl.focus();
        } else if (!e.shiftKey && document.activeElement === lastEl) {
          e.preventDefault();
          firstEl.focus();
        }
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
      previouslyFocused?.focus?.();
    };
  }, [open, onClose]);
  return ref;
}

function Field({
  id,
  label,
  error,
  hint,
  action,
  children,
  className = "",
}: {
  id: string;
  label: string;
  error?: string[];
  hint?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <div className="mb-2 flex items-center justify-between gap-3">
        <label htmlFor={id} className="text-sm font-medium text-ink">
          {label}
        </label>
        {action}
      </div>
      {children}
      {error?.length ? (
        <p id={`${id}-error`} className="field-error">
          {error[0]}
        </p>
      ) : hint ? (
        <p className="field-hint">{hint}</p>
      ) : null}
    </div>
  );
}

export default function AdminDashboardPage() {
  // Authentication states
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  // Data states
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [isLoadingPosts, setIsLoadingPosts] = useState(true);

  // Editor states
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [editingPostId, setEditingPostId] = useState<string | null>(null);
  const [formData, setFormData] = useState<FormData>(EMPTY_FORM);
  const [formErrors, setFormErrors] = useState<Record<string, string[]>>({});
  const [isSaving, setIsSaving] = useState(false);
  const [isSlugLocked, setIsSlugLocked] = useState(true);

  // Delete states
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  // Toast
  const [alert, setAlert] = useState<{ type: "success" | "error"; message: string } | null>(null);
  const alertTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  // Markdown guide
  const [showHelp, setShowHelp] = useState(false);

  const closeEditor = useRef(() => setIsEditorOpen(false)).current;
  const closeDelete = useRef(() => setDeleteConfirmId(null)).current;
  const editorRef = useDialog(isEditorOpen, closeEditor);
  const deleteRef = useDialog(!!deleteConfirmId, closeDelete);

  useEffect(() => {
    async function initAuth() {
      const isAuth = await checkIsAdmin();
      setIsAuthenticated(isAuth);
      if (isAuth) fetchPosts();
    }
    initAuth();
  }, []);

  async function fetchPosts() {
    setIsLoadingPosts(true);
    try {
      const allPosts = await getBlogPosts();
      setPosts(allPosts);
    } catch {
      triggerAlert("error", "Failed to load blog posts.");
    } finally {
      setIsLoadingPosts(false);
    }
  }

  function triggerAlert(type: "success" | "error", message: string) {
    setAlert({ type, message });
    clearTimeout(alertTimer.current);
    alertTimer.current = setTimeout(() => setAlert(null), 4000);
  }

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    if (!password.trim()) {
      setAuthError("Password is required.");
      return;
    }
    setIsLoggingIn(true);
    setAuthError("");
    try {
      const res = await loginAdmin(password);
      if (res.success) {
        setIsAuthenticated(true);
        triggerAlert("success", "Successfully logged in.");
        fetchPosts();
      } else {
        setAuthError(res.message);
      }
    } catch {
      setAuthError("A connection error occurred. Please try again.");
    } finally {
      setIsLoggingIn(false);
    }
  }

  async function handleLogout() {
    try {
      await logoutAdmin();
      setIsAuthenticated(false);
      setPassword("");
      setPosts([]);
      triggerAlert("success", "Logged out successfully.");
    } catch {
      triggerAlert("error", "Logout failed.");
    }
  }

  function generateSlug(text: string) {
    return text
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/[\s_]+/g, "-")
      .replace(/^-+|-+$/g, "");
  }

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const titleVal = e.target.value;
    setFormData((prev) => {
      const updated = { ...prev, title: titleVal };
      if (!editingPostId && isSlugLocked) updated.slug = generateSlug(titleVal);
      return updated;
    });
  };

  function openEditor(post: BlogPost | null = null) {
    setFormErrors({});
    setIsSlugLocked(true);
    if (post) {
      setEditingPostId(post.id);
      setFormData({
        title: post.title,
        slug: post.slug,
        excerpt: post.excerpt,
        category: post.category,
        readTime: post.readTime,
        date: post.date,
        contentMarkdown: blocksToMarkdown(post.content),
      });
    } else {
      setEditingPostId(null);
      const currentDate = new Date().toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      });
      setFormData({ ...EMPTY_FORM, date: currentDate });
    }
    setIsEditorOpen(true);
  }

  async function handleSavePost(e: React.FormEvent) {
    e.preventDefault();
    setIsSaving(true);
    setFormErrors({});
    try {
      const res = await saveBlogPost(editingPostId, formData);
      if (res.success) {
        triggerAlert("success", res.message);
        setIsEditorOpen(false);
        fetchPosts();
      } else {
        triggerAlert("error", res.message);
        if (res.errors) setFormErrors(res.errors);
      }
    } catch {
      triggerAlert("error", "Failed to save post. Please check your data.");
    } finally {
      setIsSaving(false);
    }
  }

  async function handleDeleteConfirm() {
    if (!deleteConfirmId) return;
    setIsDeleting(true);
    try {
      const res = await deleteBlogPost(deleteConfirmId);
      if (res.success) {
        triggerAlert("success", res.message);
        setDeleteConfirmId(null);
        fetchPosts();
      } else {
        triggerAlert("error", res.message);
      }
    } catch {
      triggerAlert("error", "Failed to delete post.");
    } finally {
      setIsDeleting(false);
    }
  }

  const update = (key: keyof FormData) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => setFormData((prev) => ({ ...prev, [key]: e.target.value }));

  const invalid = (key: string) =>
    formErrors[key] ? { "aria-invalid": true, "aria-describedby": `f-${key}-error` } : {};

  const deletingPost = posts.find((p) => p.id === deleteConfirmId);

  // ---------------------------------------------------------------- render

  if (isAuthenticated === null) {
    return (
      <div className="container-x flex min-h-[60vh] items-center justify-center" aria-busy="true">
        <p className="t-small inline-flex items-center gap-3">
          <span className="spinner" aria-hidden /> Checking your session…
        </p>
      </div>
    );
  }

  return (
    <div className="container-x pb-24 pt-10 md:pt-16">
      {/* Toast */}
      <div aria-live="polite" role="status" className="pointer-events-none fixed inset-x-0 top-20 z-[60] flex justify-center px-4">
        {alert && (
          <div
            className={`enter pointer-events-auto flex items-center gap-2.5 rounded-[var(--radius)] border bg-raised px-4 py-3 text-sm shadow-lg ${
              alert.type === "success" ? "border-line text-ink" : "border-danger/40 text-ink"
            }`}
            style={{ animationDuration: "260ms" }}
          >
            {alert.type === "success" ? (
              <CheckCircle2 size={16} className="text-ok" aria-hidden />
            ) : (
              <AlertTriangle size={16} className="text-danger" aria-hidden />
            )}
            {alert.message}
          </div>
        )}
      </div>

      {!isAuthenticated ? (
        /* ------------------------------------------------ Sign in */
        <div className="mx-auto max-w-sm py-8 md:py-16">
          <Link
            href="/blog"
            className="t-small group inline-flex items-center gap-1.5 transition-colors hover:text-ink"
          >
            <ArrowLeft size={15} strokeWidth={1.75} className="nudge nudge-back" aria-hidden />
            Back to blog
          </Link>

          <div className="panel enter mt-8 p-7 shadow-md md:p-8">
            <div className="grid size-10 place-items-center rounded-[var(--radius)] bg-surface text-ink">
              <Lock size={18} strokeWidth={1.75} aria-hidden />
            </div>
            <h1 className="t-h3 mt-6 text-[1.375rem]">Admin sign in</h1>
            <p className="t-small mt-1.5">Enter the admin password to manage blog posts.</p>

            <form onSubmit={handleLogin} className="mt-7 space-y-5" noValidate>
              <div>
                <label htmlFor="admin-password" className="field-label">
                  Password
                </label>
                <input
                  id="admin-password"
                  type="password"
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="input"
                  aria-invalid={authError ? true : undefined}
                  aria-describedby={authError ? "admin-password-error" : undefined}
                  autoFocus
                />
                {authError && (
                  <p id="admin-password-error" className="field-error" role="alert">
                    {authError}
                  </p>
                )}
              </div>

              <button type="submit" disabled={isLoggingIn} className="btn btn-primary w-full">
                {isLoggingIn ? (
                  <>
                    <span className="spinner" aria-hidden /> Verifying…
                  </>
                ) : (
                  <>
                    <Unlock size={15} strokeWidth={1.75} aria-hidden /> Sign in
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      ) : (
        /* ------------------------------------------------ Dashboard */
        <div>
          <header className="flex flex-col gap-6 border-b border-line pb-8 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="t-label">Admin</p>
              <h1 className="t-h1 mt-3">Blog posts</h1>
              <p className="t-small mt-2">
                {isLoadingPosts ? "Loading…" : `${posts.length} ${posts.length === 1 ? "post" : "posts"} published`}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setShowHelp((v) => !v)}
                aria-expanded={showHelp}
                aria-controls="md-guide"
                className="btn btn-ghost btn-sm"
              >
                <BookOpen size={15} strokeWidth={1.75} aria-hidden /> Markdown guide
              </button>
              <button type="button" onClick={handleLogout} className="btn btn-ghost btn-sm">
                <LogOut size={15} strokeWidth={1.75} aria-hidden /> Sign out
              </button>
              <button type="button" onClick={() => openEditor()} className="btn btn-primary btn-sm">
                <Plus size={15} strokeWidth={2} aria-hidden /> New post
              </button>
            </div>
          </header>

          {showHelp && (
            <section id="md-guide" aria-label="Markdown guide" className="enter border-b border-line py-8">
              <p className="t-small max-w-[62ch]">
                Write the post body in standard Markdown. It&apos;s converted into structured content
                blocks when you save.
              </p>
              <dl className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {MARKDOWN_GUIDE.map((g) => (
                  <div key={g.label}>
                    <dt className="t-label">{g.label}</dt>
                    <dd>
                      <pre className="mt-2 overflow-x-auto rounded-md bg-surface px-3 py-2 font-mono text-xs leading-relaxed text-ink">
                        {g.code}
                      </pre>
                      <p className="field-hint">{g.note}</p>
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          )}

          <div className="mt-2">
            {isLoadingPosts ? (
              <ul aria-busy="true" aria-label="Loading posts">
                {[0, 1, 2].map((i) => (
                  <li key={i} className="flex items-center justify-between gap-6 border-b border-line py-5">
                    <div className="w-full max-w-md space-y-2.5">
                      <div className="skeleton h-4 w-3/4" />
                      <div className="skeleton h-3 w-1/3" />
                    </div>
                    <div className="skeleton h-8 w-24" />
                  </li>
                ))}
              </ul>
            ) : posts.length === 0 ? (
              <div className="py-20 text-center">
                <p className="t-h3">No posts yet</p>
                <p className="t-small mx-auto mt-2 max-w-sm">
                  Document your growth insights, audits, or guides. Your first post will appear on
                  the blog straight away.
                </p>
                <button type="button" onClick={() => openEditor()} className="btn btn-primary btn-sm mt-6">
                  <Plus size={15} strokeWidth={2} aria-hidden /> Write your first post
                </button>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left">
                  <caption className="sr-only">Published blog posts</caption>
                  <thead>
                    <tr className="t-label border-b border-line">
                      <th scope="col" className="py-3 pr-6 font-normal">Title</th>
                      <th scope="col" className="hidden py-3 pr-6 font-normal md:table-cell">Category</th>
                      <th scope="col" className="hidden py-3 pr-6 font-normal sm:table-cell">Date</th>
                      <th scope="col" className="py-3 text-right font-normal">
                        <span className="sr-only">Actions</span>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {posts.map((post) => (
                      <tr key={post.id} className="border-b border-line transition-colors hover:bg-surface/60">
                        <td className="py-4 pr-6 align-top">
                          <p className="text-[0.9375rem] font-medium text-ink">{post.title}</p>
                          <p className="t-label mt-1">/{post.slug}</p>
                        </td>
                        <td className="hidden py-4 pr-6 align-top md:table-cell">
                          <span className="t-small">{post.category}</span>
                        </td>
                        <td className="hidden whitespace-nowrap py-4 pr-6 align-top sm:table-cell">
                          <span className="t-small">{post.date}</span>
                        </td>
                        <td className="py-3 align-top">
                          <div className="flex items-center justify-end gap-0.5">
                            <Link
                              href={`/blog/${post.slug}`}
                              target="_blank"
                              className="icon-btn"
                              aria-label={`View “${post.title}” (opens in a new tab)`}
                              title="View"
                            >
                              <ExternalLink size={15} strokeWidth={1.75} aria-hidden />
                            </Link>
                            <button
                              type="button"
                              onClick={() => openEditor(post)}
                              className="icon-btn"
                              aria-label={`Edit “${post.title}”`}
                              title="Edit"
                            >
                              <Pencil size={15} strokeWidth={1.75} aria-hidden />
                            </button>
                            <button
                              type="button"
                              onClick={() => setDeleteConfirmId(post.id)}
                              className="icon-btn hover:!bg-danger-soft hover:!text-danger"
                              aria-label={`Delete “${post.title}”`}
                              title="Delete"
                            >
                              <Trash2 size={15} strokeWidth={1.75} aria-hidden />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ------------------------------------------------ Editor drawer */}
      {isEditorOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            className="absolute inset-0 bg-[var(--overlay)] backdrop-blur-[2px]"
            style={{ animation: "rise 200ms var(--ease-out) both" }}
            onClick={closeEditor}
            aria-hidden
          />
          <div
            ref={editorRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="editor-title"
            className="relative flex h-full w-full max-w-2xl flex-col border-l border-line bg-canvas shadow-lg"
            style={{ animation: "drawer-in 320ms var(--ease-out) both" }}
          >
            <div className="flex items-center justify-between border-b border-line px-6 py-4">
              <div>
                <h2 id="editor-title" className="t-h3">
                  {editingPostId ? "Edit post" : "New post"}
                </h2>
                <p className="t-label mt-0.5">
                  {editingPostId ? "Updating an existing post" : "Draft a new entry"}
                </p>
              </div>
              <button type="button" onClick={closeEditor} className="icon-btn" aria-label="Close editor">
                <X size={18} strokeWidth={1.75} aria-hidden />
              </button>
            </div>

            <form onSubmit={handleSavePost} className="flex min-h-0 flex-1 flex-col">
              <div className="flex-1 space-y-6 overflow-y-auto px-6 py-6">
                <Field id="f-title" label="Title" error={formErrors.title}>
                  <input
                    id="f-title"
                    type="text"
                    data-autofocus
                    placeholder="e.g. GA4 Analytics: Critical Custom Tracking Metrics"
                    value={formData.title}
                    onChange={handleTitleChange}
                    required
                    className="input"
                    {...invalid("title")}
                  />
                </Field>

                <div className="grid gap-6 sm:grid-cols-2">
                  <Field
                    id="f-slug"
                    label="URL slug"
                    error={formErrors.slug}
                    hint={isSlugLocked && !editingPostId ? "Generated from the title." : undefined}
                    action={
                      <button
                        type="button"
                        onClick={() => setIsSlugLocked(!isSlugLocked)}
                        className="t-label inline-flex items-center gap-1 rounded px-1 hover:text-ink"
                        aria-pressed={!isSlugLocked}
                      >
                        {isSlugLocked ? <Lock size={11} aria-hidden /> : <Unlock size={11} aria-hidden />}
                        {isSlugLocked ? "Auto" : "Manual"}
                      </button>
                    }
                  >
                    <input
                      id="f-slug"
                      type="text"
                      placeholder="ga4-custom-tracking-metrics"
                      value={formData.slug}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, slug: generateSlug(e.target.value) }))
                      }
                      disabled={isSlugLocked}
                      required
                      className="input font-mono text-sm"
                      {...invalid("slug")}
                    />
                  </Field>

                  <Field id="f-category" label="Category" error={formErrors.category}>
                    <input
                      id="f-category"
                      type="text"
                      placeholder="e.g. Technical SEO"
                      value={formData.category}
                      onChange={update("category")}
                      required
                      className="input"
                      {...invalid("category")}
                    />
                  </Field>

                  <Field id="f-readTime" label="Read time" error={formErrors.readTime}>
                    <input
                      id="f-readTime"
                      type="text"
                      placeholder="5 min read"
                      value={formData.readTime}
                      onChange={update("readTime")}
                      required
                      className="input"
                      {...invalid("readTime")}
                    />
                  </Field>

                  <Field id="f-date" label="Publish date" error={formErrors.date}>
                    <input
                      id="f-date"
                      type="text"
                      placeholder="May 31, 2026"
                      value={formData.date}
                      onChange={update("date")}
                      required
                      className="input"
                      {...invalid("date")}
                    />
                  </Field>
                </div>

                <Field
                  id="f-excerpt"
                  label="Excerpt"
                  error={formErrors.excerpt}
                  hint="One or two sentences shown in article lists."
                >
                  <textarea
                    id="f-excerpt"
                    value={formData.excerpt}
                    onChange={update("excerpt")}
                    required
                    rows={2}
                    className="input"
                    {...invalid("excerpt")}
                  />
                </Field>

                <Field
                  id="f-contentMarkdown"
                  label="Body (Markdown)"
                  error={formErrors.contentMarkdown}
                  action={
                    <button
                      type="button"
                      onClick={() => setShowHelp(true)}
                      className="t-label rounded px-1 hover:text-ink"
                    >
                      Formatting help
                    </button>
                  }
                >
                  <textarea
                    id="f-contentMarkdown"
                    placeholder={"## Section heading\n\nWrite paragraphs naturally.\n\n- Bullet point\n- Another point\n\n> A quote\n> — Author"}
                    value={formData.contentMarkdown}
                    onChange={update("contentMarkdown")}
                    required
                    rows={16}
                    className="input font-mono text-[0.8125rem] leading-relaxed"
                    {...invalid("contentMarkdown")}
                  />
                </Field>
              </div>

              <div className="flex items-center justify-end gap-2 border-t border-line bg-canvas px-6 py-4">
                <button type="button" onClick={closeEditor} className="btn btn-ghost btn-sm">
                  Cancel
                </button>
                <button type="submit" disabled={isSaving} className="btn btn-primary btn-sm min-w-28">
                  {isSaving ? (
                    <>
                      <span className="spinner" aria-hidden /> Saving…
                    </>
                  ) : editingPostId ? (
                    "Save changes"
                  ) : (
                    "Publish post"
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ------------------------------------------------ Delete dialog */}
      {deleteConfirmId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-5">
          <div
            className="absolute inset-0 bg-[var(--overlay)] backdrop-blur-[2px]"
            onClick={closeDelete}
            aria-hidden
          />
          <div
            ref={deleteRef}
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="delete-title"
            aria-describedby="delete-desc"
            className="panel enter relative w-full max-w-sm p-6 shadow-lg"
            style={{ animationDuration: "220ms" }}
          >
            <h2 id="delete-title" className="t-h3">
              Delete this post?
            </h2>
            <p id="delete-desc" className="t-small mt-2">
              {deletingPost ? (
                <>
                  <span className="text-ink">“{deletingPost.title}”</span> will be permanently
                  removed. This can&apos;t be undone.
                </>
              ) : (
                "This post will be permanently removed. This can't be undone."
              )}
            </p>
            <div className="mt-6 flex justify-end gap-2">
              <button type="button" onClick={closeDelete} className="btn btn-ghost btn-sm" data-autofocus>
                Keep post
              </button>
              <button
                type="button"
                onClick={handleDeleteConfirm}
                disabled={isDeleting}
                className="btn btn-danger btn-sm"
              >
                {isDeleting ? (
                  <>
                    <span className="spinner" aria-hidden /> Deleting…
                  </>
                ) : (
                  "Delete post"
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
