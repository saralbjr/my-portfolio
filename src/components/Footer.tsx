import Link from "next/link";
import { ThemeSegmented } from "@/components/ThemeSwitcher";
import Arrow from "@/components/kinetic/Arrow";
import TextRoll from "@/components/kinetic/TextRoll";

const SITE_LINKS = [
  { label: "About", href: "/#about" },
  { label: "Projects", href: "/#projects" },
  { label: "Writing", href: "/blog" },
  { label: "Contact", href: "/#contact" },
];

const ELSEWHERE = [
  { label: "Email", href: "mailto:saralbjr@gmail.com" },
  { label: "LinkedIn", href: "https://linkedin.com/in/saralbjr", external: true },
  { label: "CV (PDF)", href: "/Saral-Bajracharya-CV.pdf", external: true },
];

export default function Footer() {
  return (
    <footer className="relative overflow-x-clip">
      <span aria-hidden className="reveal-rule absolute inset-x-0 top-0 h-px bg-line" />
      <div className="container-x grid grid-cols-2 gap-x-6 gap-y-10 py-14 md:grid-cols-12">
        <div className="col-span-2 md:col-span-6">
          <p className="t-statement max-w-[16ch] text-ink">
            Search, content &amp; the <span className="serif">stories</span> in between.
          </p>
          <p className="t-small mt-4 max-w-xs">
            SEO &amp; digital marketing. Based in Bhaktapur, Nepal.
          </p>
        </div>

        <nav aria-label="Footer" className="md:col-span-3">
          <p className="t-label mb-4">Site</p>
          <ul className="space-y-2.5">
            {SITE_LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-[0.9375rem] text-ink-muted hover:text-ink">
                  <TextRoll text={l.label} />
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-3">
          <p className="t-label mb-4">Elsewhere</p>
          <ul className="space-y-2.5">
            {ELSEWHERE.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="inline-flex items-center gap-2 text-[0.9375rem] text-ink-muted hover:text-ink"
                >
                  <TextRoll text={l.label} />
                  <Arrow dir="ne" size="12px" />
                  {l.external && <span className="sr-only">(opens in a new tab)</span>}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Oversized wordmark — decorative; the name is already in the copyright line */}
      <div className="container-x" aria-hidden>
        <p className="reveal-lines select-none whitespace-nowrap text-[clamp(3rem,0.2rem+13.4vw,15rem)] font-medium leading-[0.8] tracking-[-0.06em] text-ink">
          <span className="line-mask">
            <span className="line">
              Bajracharya<span className="serif text-accent">.</span>
            </span>
          </span>
        </p>
      </div>

      <div className="container-x flex flex-wrap items-center justify-between gap-4 border-t border-line py-6 mt-6">
        <p className="t-label">© {new Date().getFullYear()} Saral Bajracharya</p>
        <div className="flex items-center gap-4">
          <ThemeSegmented />
          <a
            href="#main"
            aria-label="Back to top"
            data-cursor="Top"
            className="circle-btn"
            style={{ ["--size" as string]: "44px" }}
          >
            <Arrow dir="n" size="16px" />
          </a>
        </div>
      </div>
    </footer>
  );
}
