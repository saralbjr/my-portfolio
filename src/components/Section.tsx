import type { ReactNode } from "react";
import Lines from "@/components/kinetic/Lines";

interface SectionProps {
  id: string;
  index: string;
  label: string;
  /** One node, or an array of authored lines for the masked line reveal. */
  title: ReactNode | ReactNode[];
  intro?: ReactNode;
  children: ReactNode;
}

/**
 * Editorial section: a hairline that draws itself across the grid, a sticky
 * numbered label in the left rail, and a title that rises line by line.
 */
export default function Section({ id, index, label, title, intro, children }: SectionProps) {
  const titleId = `${id}-title`;
  const lines = Array.isArray(title) ? title : [title];

  return (
    <section id={id} aria-labelledby={titleId} className="relative">
      <span aria-hidden className="reveal-rule absolute inset-x-0 top-0 h-px bg-line" />
      <div className="container-x grid gap-y-6 py-20 md:grid-cols-12 md:gap-x-8 md:py-28">
        <div className="md:col-span-3">
          <p className="t-label reveal md:sticky md:top-[calc(var(--nav-height)+40px)]">
            <span className="text-ink">{index}</span>
            <span className="mx-2 text-line-strong" aria-hidden>
              /
            </span>
            {label}
          </p>
        </div>
        <div className="md:col-span-9">
          <h2 id={titleId} className="t-h2 reveal-lines max-w-[24ch]">
            <Lines lines={lines} />
          </h2>
          {intro && (
            <p className="t-lead reveal mt-6 max-w-[58ch]" style={{ ["--i" as string]: 2 }}>
              {intro}
            </p>
          )}
          <div className="mt-12 md:mt-16">{children}</div>
        </div>
      </div>
    </section>
  );
}
