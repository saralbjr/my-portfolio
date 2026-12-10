"use client";

import { useId, useState } from "react";
import Section from "@/components/Section";
import { skillCategories } from "@/data/skills";

/**
 * Expertise as a numbered index. Each row is a disclosure button; the panel
 * eases open with grid-template-rows (no height measuring), contents rise in.
 */
export default function Skills() {
  const [open, setOpen] = useState<number | null>(0);
  const base = useId();

  return (
    <Section
      id="skills"
      index="02"
      label="Skills"
      title={["Where my practice", <>is <span className="serif">focused.</span></>]}
      intro="The capabilities I use across search, AI search optimization, paid advertising, content, analytics, and marketing technology."
    >
      <ul className="border-b border-line">
        {skillCategories.map((cat, i) => {
          const isOpen = open === i;
          const btnId = `${base}-b${i}`;
          const panelId = `${base}-p${i}`;
          return (
            <li
              key={cat.category}
              data-open={isOpen}
              className="reveal border-t border-line"
              style={{ ["--i" as string]: i % 4 }}
            >
              <h3>
                <button
                  id={btnId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpen(isOpen ? null : i)}
                  data-cursor={isOpen ? "Close" : "Open"}
                  className="group flex w-full items-baseline gap-5 py-6 text-left md:gap-8 md:py-7"
                >
                  <span className="t-label w-8 shrink-0 tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span
                    className={`t-index flex-1 transition-[color,transform] duration-500 ease-[var(--ease-expo)] group-hover:translate-x-2 ${
                      isOpen ? "text-ink" : "text-ink-muted group-hover:text-ink"
                    }`}
                  >
                    {cat.category}
                  </span>
                  <span className="t-label hidden tabular-nums sm:inline">
                    {String(cat.skills.length).padStart(2, "0")} skills
                  </span>
                  <span
                    aria-hidden
                    className="relative size-4 shrink-0 self-center text-ink-muted transition-transform duration-500 ease-[var(--ease-expo)] group-hover:text-ink"
                    style={{ transform: isOpen ? "rotate(135deg)" : "none" }}
                  >
                    <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-current" />
                    <span className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-current" />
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
                  <ul className="flex flex-wrap gap-2 pb-8 pl-[3.25rem] md:pl-16">
                    {cat.skills.map((skill) => (
                      <li key={skill} className="tag">
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
