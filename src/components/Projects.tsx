"use client";

import { useId, useState } from "react";
import Section from "@/components/Section";
import Arrow from "@/components/kinetic/Arrow";
import { projects } from "@/data/projects";

/**
 * Editorial work index. Each row opens in place into a short case study built
 * only from the project's own data: Context → Challenge → Approach → Outcome.
 * Everything stays in the DOM (crawlable); closed panels are inert.
 */
export default function Projects() {
  const [open, setOpen] = useState<number | null>(null);
  const base = useId();

  return (
    <Section
      id="projects"
      index="03"
      label="Projects"
      title={["Projects &", <span key="p" className="serif">contributions</span>]}
      intro="Real contributions from my work at Palm Mind AI — across marketing technology, paid advertising, SEO, product marketing, and digital operations."
    >
      <ol className="border-b border-line">
        {projects.map((project, i) => {
          const isOpen = open === i;
          const btnId = `${base}-b${i}`;
          const panelId = `${base}-p${i}`;
          const steps = [
            { term: "Context", body: project.description },
            { term: "Challenge", body: project.challenges },
            { term: "Outcome", body: project.results },
          ].filter((s): s is { term: string; body: string } => Boolean(s.body));

          return (
            <li
              key={project.id}
              data-open={isOpen}
              className="reveal border-t border-line"
              style={{ ["--i" as string]: i }}
            >
              <article aria-labelledby={btnId}>
                <h3>
                  <button
                    id={btnId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? null : i)}
                    data-cursor={isOpen ? "Close" : "Read case"}
                    className="circle-host group grid w-full grid-cols-[2rem_1fr_auto] items-center gap-x-4 py-8 text-left md:grid-cols-[4rem_1fr_14rem_auto] md:gap-x-8 md:py-10"
                  >
                    <span className="t-label self-start pt-[0.6em] tabular-nums">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="min-w-0">
                      <span
                        className={`t-index block transition-transform duration-700 ease-[var(--ease-expo)] group-hover:translate-x-3 ${
                          isOpen ? "text-ink" : ""
                        }`}
                      >
                        {project.title}
                      </span>
                      <span className="t-small mt-2 block md:hidden">{project.niche}</span>
                    </span>
                    <span className="t-small hidden md:block">{project.niche}</span>
                    <span
                      className={`circle-btn transition-transform duration-500 ease-[var(--ease-expo)] ${
                        isOpen ? "rotate-180" : ""
                      }`}
                      style={{ ["--size" as string]: "clamp(44px, 5vw, 64px)" }}
                    >
                      <Arrow dir="s" size="18px" />
                    </span>
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={btnId}
                  className="acc-panel"
                  inert={!isOpen}
                >
                  <div>
                    <div className="grid gap-y-10 pb-12 md:grid-cols-[4rem_1fr] md:gap-x-8 md:pb-16">
                      <div className="hidden md:block" />
                      <div className="grid gap-x-10 gap-y-10 lg:grid-cols-2">
                        <dl className="space-y-8">
                          {steps.map((s, k) => (
                            <div key={s.term} className="grid grid-cols-[2.5rem_1fr] gap-x-3">
                              <dt className="t-label pt-1">
                                {String(k + 1).padStart(2, "0")}
                              </dt>
                              <dd>
                                <p className="t-label text-ink">{s.term}</p>
                                <p className="t-body mt-2">{s.body}</p>
                              </dd>
                            </div>
                          ))}
                        </dl>

                        <div className="space-y-8 lg:border-l lg:border-line lg:pl-10">
                          <div>
                            <p className="t-label">My contributions</p>
                            <ul className="mt-3 space-y-2">
                              {project.strategies.map((s) => (
                                <li key={s} className="t-body flex gap-3 text-ink">
                                  <Arrow dir="e" size="14px" className="mt-[0.4em] text-accent" />
                                  {s}
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div>
                            <p className="t-label">{project.metricsLabel ?? "Focus areas"}</p>
                            <ul className="mt-3 flex flex-wrap gap-2">
                              {project.metrics.map((m) => (
                                <li key={m} className="tag">
                                  {m}
                                </li>
                              ))}
                            </ul>
                          </div>
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              data-cursor="Visit"
                              className="group inline-flex items-center gap-3 text-[0.9375rem] font-medium text-ink"
                            >
                              <span className="uline">Visit live site</span>
                              <Arrow dir="ne" size="15px" />
                              <span className="sr-only">(opens in a new tab)</span>
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
