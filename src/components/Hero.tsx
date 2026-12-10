import Link from "next/link";
import Arrow from "@/components/kinetic/Arrow";
import Lines from "@/components/kinetic/Lines";
import ProximityText from "@/components/kinetic/ProximityText";
import TextRoll from "@/components/kinetic/TextRoll";

const FACTS = [
  { term: "Based in", value: "Bhaktapur, Nepal" },
  { term: "Currently", value: "Digital Marketing, Palm Mind AI" },
  { term: "Focus", value: "SEO, AEO & GEO" },
  { term: "Channels", value: "Search, Meta, LinkedIn" },
];

const d = (ms: number) => ({ ["--delay" as string]: `${ms}ms` });

/**
 * Choreographed entrance (CSS only, runs once on load via `.hero-in`):
 * meta → name, line by line → statement → lead → actions → facts.
 */
export default function Hero() {
  return (
    <section id="home" aria-labelledby="hero-title" className="hero-in overflow-x-clip">
      <div className="container-x pt-10 md:pt-14">
        {/* Meta row */}
        <div className="fade-in flex items-center justify-between gap-4" style={d(0)}>
          <p className="t-label">
            SEO &amp; AI Search | Meta Ads | Content Strategy | Marketing Automation
          </p>
          <p className="t-label hidden shrink-0 whitespace-nowrap sm:block" aria-hidden>
            27.67° N — 85.43° E
          </p>
        </div>

        {/* The name is the headline; the statement completes the sentence */}
        <h1 id="hero-title" className="mt-8 md:mt-12">
          <span className="t-mega block" style={d(120)}>
            <Lines
              lines={[
                <ProximityText key="a" text="Saral" />,
                <ProximityText key="b" text="Bajracharya" />,
              ]}
            />
          </span>
          <span className="sr-only"> — </span>

          <span className="mt-10 block md:mt-14 md:max-w-[58%]">
            <span className="t-statement block" style={d(520)}>
              <Lines
                lines={[
                  "Digital marketing",
                  <>
                    meets <span className="serif text-accent">technology.</span>
                  </>,
                ]}
              />
            </span>
          </span>
        </h1>

        <div className="mt-10 grid gap-y-10 md:grid-cols-12 md:gap-x-8">
          <div className="md:col-span-7">
            <p className="t-lead fade-in max-w-[46ch]" style={d(820)}>
              I work across digital marketing, search visibility, paid advertising, content strategy,
              and AI-powered marketing technology — connecting marketing strategy with practical
              execution. I research what audiences search for, create SEO and AI search-ready
              content, support Meta ad campaigns, manage social channels, and help position
              AI-powered products.
            </p>

            <div className="fade-in mt-10 flex flex-wrap items-center gap-3" style={d(940)}>
              <Link href="#projects" className="btn btn-primary btn-sweep">
                <TextRoll text="View projects" />
                <Arrow dir="s" size="15px" />
              </Link>
              <a
                href="/Saral-Bajracharya-CV.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary btn-sweep"
              >
                <TextRoll text="View CV" />
                <Arrow dir="ne" size="15px" />
                <span className="sr-only">(PDF, opens in a new tab)</span>
              </a>
            </div>
          </div>

        </div>
      </div>

      <div className="container-x mt-16 md:mt-24">
        <div className="fade-in flex items-end justify-between pb-6" style={d(1150)}>
          <a href="#about" className="t-label group flex items-center gap-4 hover:text-ink">
            <span className="scroll-cue" aria-hidden />
            <span className="uline">Scroll to explore</span>
          </a>
          <p className="t-label hidden md:block">Portfolio — {new Date().getFullYear()}</p>
        </div>
        <dl
          className="fade-in grid grid-cols-2 border-t border-line md:grid-cols-4"
          style={d(1200)}
        >
          {FACTS.map((f, i) => (
            <div
              key={f.term}
              className={`py-5 pr-4 md:py-6 ${i > 0 ? "md:border-l md:border-line md:pl-6" : ""} ${
                i % 2 === 1 ? "border-l border-line pl-4 md:pl-6" : ""
              } ${i >= 2 ? "border-t border-line md:border-t-0" : ""}`}
            >
              <dt className="t-label">{f.term}</dt>
              <dd className="mt-1.5 text-[0.9375rem] text-ink">{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
