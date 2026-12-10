import Section from "@/components/Section";
import ScrollLit from "@/components/kinetic/ScrollLit";
import { experiences } from "@/data/experience";

export default function About() {
  return (
    <Section
      id="about"
      index="01"
      label="About"
      title={[
        "Marketing is more than visibility.",
        <>
          It&apos;s about making the right <span className="serif">connections.</span>
        </>,
      ]}
    >
      {/* Philosophy: lights up word by word as it scrolls through the viewport */}
      <ScrollLit
        className="t-statement max-w-[26ch] text-ink"
        text="Good marketing starts with understanding people, speaking clearly, and using the right technology."
      />

      <div className="mt-16 grid gap-x-8 gap-y-6 md:mt-20 lg:grid-cols-9">
        <p className="t-label reveal lg:col-span-3">How I work</p>
        <div className="t-body reveal space-y-5 lg:col-span-6" style={{ ["--i" as string]: 1 }}>
          <p className="text-ink">
            I&apos;m a digital marketer with a computer applications background, working where
            marketing, technology, and AI meet.
          </p>
          <p>
            I research what people search for, create content around it, support ad campaigns, and
            use AI to make marketing work faster and smarter.
          </p>
        </div>
      </div>

      {/* Experience — same structure as the education block below */}
      {experiences.map((exp) => (
        <div
          key={exp.id}
          id="experience"
          className="relative mt-16 scroll-mt-28 pt-8 md:mt-20"
        >
          <span aria-hidden className="reveal-rule absolute inset-x-0 top-0 h-px bg-line" />
          <div className="reveal flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
            <p className="t-label">Experience</p>
            <p className="t-label">{exp.dateRange}</p>
          </div>

          <h3 className="t-h3 reveal mt-5">
            {exp.title} · {exp.company}
          </h3>
          <p className="t-small reveal mt-1">{exp.location}</p>

          <p className="t-body reveal mt-6 max-w-[62ch]">{exp.description}</p>

          <ul className="reveal mt-6 flex max-w-[62ch] flex-wrap gap-x-5 gap-y-2.5">
            {exp.areas.map((area) => (
              <li key={area.title} className="tag">
                {area.title}
              </li>
            ))}
          </ul>
        </div>
      ))}

      {/* Education — kept under its own anchor for existing links */}
      <div id="education" className="relative mt-16 scroll-mt-28 pt-8 md:mt-20">
        <span aria-hidden className="reveal-rule absolute inset-x-0 top-0 h-px bg-line" />
        <div className="reveal flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
          <p className="t-label">Education</p>
          <p className="t-label">2021 – 2025</p>
        </div>

        <h3 className="t-h3 reveal mt-5">Bachelor of Computer Application (BCA)</h3>
        <p className="t-small reveal mt-1">
          Tribhuvan University · Bhaktapur Multiple Campus, Bhaktapur
        </p>

        <p className="t-body reveal mt-6 max-w-[62ch]">
          A technical foundation that helps me understand how digital platforms work — and work
          well with design and development teams.
        </p>
      </div>
    </Section>
  );
}
