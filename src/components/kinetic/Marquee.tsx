/**
 * Slow editorial ticker. Purely decorative: the items repeat content that is
 * already on the page, so the whole band is hidden from assistive tech.
 * Pauses on hover; static under reduced motion (kinetic.css).
 */
export default function Marquee({ items, duration = 70 }: { items: string[]; duration?: number }) {
  const run = (copy: number) =>
    items.map((item, i) => (
      <span key={`${copy}-${i}`} className="flex shrink-0 items-center">
        <span className={`t-index whitespace-nowrap px-6 md:px-9 ${i % 2 ? "outline-text" : ""}`}>
          {item}
        </span>
        <span className="serif text-[clamp(1.5rem,1rem+2vw,3rem)] leading-none text-accent">*</span>
      </span>
    ));

  return (
    <div
      aria-hidden
      className="marquee border-y border-line py-6 md:py-9"
      style={{ ["--marquee-dur" as string]: `${duration}s` }}
    >
      <div className="marquee-track">
        {run(0)}
        {run(1)}
      </div>
    </div>
  );
}
