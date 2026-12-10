"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Arrow from "@/components/kinetic/Arrow";
import Scramble from "@/components/kinetic/Scramble";
import TextRoll from "@/components/kinetic/TextRoll";
import { ThemeMenu, ThemeSegmented } from "@/components/ThemeSwitcher";

type NavItem = { label: string; href: string; section?: string };

const NAV: NavItem[] = [
  { label: "About", href: "/#about", section: "about" },
  { label: "Skills", href: "/#skills", section: "skills" },
  { label: "Projects", href: "/#projects", section: "projects" },
  { label: "Certifications", href: "/#certifications", section: "certifications" },
  { label: "Writing", href: "/blog", section: "blog" },
];

const OBSERVED = ["home", "about", "skills", "projects", "certifications", "blog", "contact"];

const SECTION_LABELS: Record<string, string> = {
  home: "00 / Index",
  about: "01 / About",
  skills: "02 / Skills",
  projects: "03 / Projects",
  certifications: "04 / Certifications",
  blog: "05 / Writing",
  contact: "06 / Contact",
};

function useActiveSection(enabled: boolean) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    if (!enabled) return;
    const visible = new Map<string, number>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) visible.set(e.target.id, e.isIntersecting ? e.intersectionRatio : 0);
        // Pick the first section (in document order) that is currently in the band
        const current = OBSERVED.find((id) => (visible.get(id) ?? 0) > 0) ?? null;
        setActive(current);
      },
      { rootMargin: "-35% 0px -60% 0px", threshold: [0, 0.01] },
    );
    OBSERVED.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [enabled]);

  return enabled ? active : null;
}

export default function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const activeSection = useActiveSection(isHome);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu whenever the route changes (adjusting state during render)
  const [menuPath, setMenuPath] = useState(pathname);
  if (menuPath !== pathname) {
    setMenuPath(pathname);
    setMenuOpen(false);
  }

  // Escape closes the menu; page scroll is locked while it's open
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  // Hash links track the section in view on the homepage; route links track the URL
  const isRoute = (item: NavItem) => !item.href.startsWith("/#");
  const isActive = (item: NavItem) =>
    (isHome && !!item.section && activeSection === item.section) ||
    (isRoute(item) && pathname.startsWith(item.href));

  return (
    <header
      className={`sticky top-0 z-40 transition-[background-color,border-color,backdrop-filter] duration-300 ${
        menuOpen
          ? // no backdrop-filter here: it would become the containing block of the fixed menu
            "border-b border-line bg-canvas"
          : scrolled
            ? "border-b border-line bg-canvas/85 backdrop-blur-md supports-[backdrop-filter]:bg-canvas/75"
            : "border-b border-transparent bg-canvas"
      }`}
    >
      <nav aria-label="Primary" className="container-x flex h-[var(--nav-height)] items-center gap-6">
        {/* Wordmark */}
        <Link
          href="/"
          className="group mr-auto flex items-baseline gap-2 rounded-sm"
          aria-label="Saral Bajracharya — home"
        >
          <span className="text-[0.9375rem] font-medium tracking-[-0.015em] text-ink">
            Saral Bajracharya
          </span>
          <Scramble
            className="t-label hidden w-[20ch] sm:inline"
            text={(isHome && activeSection && SECTION_LABELS[activeSection]) || "Digital Marketing"}
          />
        </Link>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 lg:flex">
          {NAV.map((item) => {
            const active = isActive(item);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? (isHome ? "location" : "page") : undefined}
                  className={`relative block rounded-md px-3 py-2 text-sm transition-colors duration-150 ${
                    active ? "text-ink" : "text-ink-muted hover:text-ink"
                  }`}
                >
                  <TextRoll text={item.label} />
                  <span
                    aria-hidden
                    className={`absolute inset-x-3 -bottom-px h-px origin-left bg-ink transition-transform duration-300 ease-[var(--ease-out)] ${
                      active ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-1.5">
          <div className="hidden lg:block">
            <ThemeMenu />
          </div>
          <Link href="/#contact" className="btn btn-primary btn-sm btn-sweep hidden sm:inline-flex">
            <TextRoll text="Get in touch" />
          </Link>

          {/* Mobile toggle */}
          <button
            type="button"
            className="icon-btn lg:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span className="relative block h-3 w-[18px]" aria-hidden>
              <span
                className={`absolute left-0 h-[1.5px] w-full bg-current transition-transform duration-300 ease-[var(--ease-out)] ${
                  menuOpen ? "top-[5px] rotate-45" : "top-0"
                }`}
              />
              <span
                className={`absolute left-0 h-[1.5px] w-full bg-current transition-transform duration-300 ease-[var(--ease-out)] ${
                  menuOpen ? "top-[5px] -rotate-45" : "top-[10px]"
                }`}
              />
            </span>
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        hidden={!menuOpen}
        className="fixed inset-x-0 bottom-0 top-[var(--nav-height)] z-40 overflow-y-auto bg-canvas lg:hidden"
      >
        <div className="container-x flex min-h-full flex-col pb-10 pt-4">
          <ul className="flex flex-col">
            {[{ label: "Home", href: "/" }, ...NAV, { label: "Contact", href: "/#contact" }].map(
              (item, i) => (
                <li
                  key={item.href}
                  className="enter border-b border-line"
                  style={{ ["--i" as string]: i }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="group flex items-center justify-between py-4 text-[clamp(1.75rem,6vw,2.5rem)] font-medium tracking-[-0.022em] text-ink"
                  >
                    <span className="flex items-baseline gap-4">
                      <span aria-hidden className="t-label w-6 tabular-nums">{String(i).padStart(2, "0")}</span>
                      {item.label}
                    </span>
                    <Arrow dir="ne" size="20px" className="text-ink-subtle" />
                  </Link>
                </li>
              ),
            )}
          </ul>

          <div className="mt-auto flex items-center justify-between pt-10">
            <span className="t-label">Appearance</span>
            <ThemeSegmented />
          </div>
        </div>
      </div>
    </header>
  );
}
