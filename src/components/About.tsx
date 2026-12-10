import Section from "@/components/Section";
import ScrollLit from "@/components/kinetic/ScrollLit";
import { experiences } from "@/data/experience";

const LEARNINGS = [
  "Computer applications and software concepts.",
  "Databases and information systems.",
  "Web technologies and how digital platforms are built.",
];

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
        text="Good marketing starts with understanding people, communicating clearly, and using the right technology to make every effort more effective."
      />

      <div className="mt-16 grid gap-x-8 gap-y-6 md:mt-20 lg:grid-cols-9">
        <p className="t-label reveal lg:col-span-3">How I work</p>
        <div className="t-body reveal space-y-5 lg:col-span-6" style={{ ["--i" as string]: 1 }}>
          <p className="text-ink">
            I&apos;m Saral Bajracharya, a digital marketer with an academic background in computer
            applications and a professional interest in the intersection of marketing, technology,
            and artificial intelligence.
          </p>
          <p>
            Currently working at Palm Mind AI, I contribute to the company&apos;s digital marketing
            initiatives across SEO, AI search optimization, content marketing, Meta advertising,
            product positioning, and marketing automation.
          </p>
          <p>
            My work involves both strategic planning and practical execution. I research what
            audiences are searching for, develop content around their needs, support advertising
            initiatives, manage digital communication, and explore how AI can improve everyday
            marketing workflows.
          </p>
          <p>
            Working in an AI-focused technology company has also given me exposure to bringing
            technology products to market — from understanding product capabilities and defining
            messaging to testing features and communicating their business value.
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

          <div className="mt-8 grid gap-x-8 gap-y-8 sm:grid-cols-2">
            {exp.areas.map((area, i) => (
              <div key={area.title} className="reveal" style={{ ["--i" as string]: i % 2 }}>
                <p className="t-label text-ink">{area.title}</p>
                <ul className="mt-3 space-y-2">
                  {area.items.map((item) => (
                    <li key={item} className="t-small flex gap-3">
                      <span aria-hidden className="mt-[0.7em] h-px w-3 shrink-0 bg-ink-subtle" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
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
          My technical academic background helps me understand digital platforms beyond their
          marketing interfaces and work more effectively with design and development teams.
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
