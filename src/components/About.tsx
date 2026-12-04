import Section from "@/components/Section";
import ScrollLit from "@/components/kinetic/ScrollLit";

const LEARNINGS = [
  "Practical communication, teamwork, and structured problem-solving through academic projects.",
  "Fundamental understanding of digital tools, web platforms, and online communication workflows.",
  "Data structure analysis, database systems, and baseline software interface principles.",
];

export default function About() {
  return (
    <Section
      id="about"
      index="01"
      label="About"
      title={[
        "Curious about how people search —",
        <>
          and what makes them <span className="serif">stay.</span>
        </>,
      ]}
    >
      {/* Philosophy: lights up word by word as it scrolls through the viewport */}
      <ScrollLit
        className="t-statement max-w-[26ch] text-ink"
        text="Good marketing is mostly listening: to what people type, what they skip, and what makes them come back."
      />

      <div className="mt-16 grid gap-x-8 gap-y-6 md:mt-20 lg:grid-cols-9">
        <p className="t-label reveal lg:col-span-3">How I work</p>
        <div className="t-body reveal space-y-5 lg:col-span-6" style={{ ["--i" as string]: 1 }}>
          <p className="text-ink">
            I&apos;m a creative, motivated digital marketer with a real passion for the channels
            brands use to talk to people online.
          </p>
          <p>
            I love exploring search engine optimization, developing content, planning social media
            feeds, and building cohesive online brands. Being comfortable with the technical side —
            websites, analytics, and tools — lets me take ideas from plan to published.
          </p>
          <p>
            I&apos;m eager to apply positive customer interactions, caption writing, and
            post-scheduling skills to grow organic audiences — and to keep learning in fast-paced
            workplaces.
          </p>
        </div>
      </div>

      {/* Education — kept under its own anchor for existing links */}
      <div id="education" className="relative mt-16 scroll-mt-28 pt-8 md:mt-20">
        <span aria-hidden className="reveal-rule absolute inset-x-0 top-0 h-px bg-line" />
        <div className="reveal flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
          <p className="t-label">Education</p>
          <p className="t-label">2021 – 2025</p>
        </div>

        <h3 className="t-h3 reveal mt-5">Bachelor of Computer Application (BCA)</h3>
        <p className="t-small reveal mt-1">Bhaktapur Multiple Campus · Bhaktapur, Nepal</p>

        <p className="t-body reveal mt-6 max-w-[62ch]">
          A structured academic foundation in computing theory, relational databases, web
          methodologies, and collaborative projects — the technical grounding behind my approach to
          digital marketing and web assets.
        </p>

        <ul className="reveal mt-6 max-w-[62ch] space-y-3">
          {LEARNINGS.map((item) => (
            <li key={item} className="t-small flex gap-3">
              <span aria-hidden className="mt-[0.7em] h-px w-3 shrink-0 bg-ink-subtle" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
