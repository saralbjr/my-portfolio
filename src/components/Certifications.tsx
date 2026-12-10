import Section from "@/components/Section";

interface CertificationItem {
  title: string;
  issuer: string;
  /** Leave empty when the year isn't on record — shown as a dash, never guessed */
  year?: string;
}

const certList: CertificationItem[] = [
  { title: "Inbound Marketing Certification", issuer: "HubSpot Academy" },
  { title: "SEO Certification", issuer: "HubSpot Academy", year: "2026" },
  { title: "Fundamentals of Digital Marketing", issuer: "Google", year: "2026" },
  { title: "Get Started Using Google Analytics", issuer: "Google", year: "2026" },
  { title: "AI Search Operating System", issuer: "Semrush" },
  { title: "AI Visibility Essentials with Semrush", issuer: "Semrush", year: "2026" },
  { title: "AI Fluency: Framework & Foundations", issuer: "Anthropic", year: "2026" },
];

export default function Certifications() {
  return (
    <Section
      id="certifications"
      index="04"
      label="Certifications"
      title="Certifications"
      intro="Credentials across inbound marketing, SEO, digital marketing, analytics, AI search visibility, and AI fluency."
    >
      <div className="reveal">
        <div className="t-label hidden grid-cols-[1fr_200px_64px] gap-6 pb-3 md:grid">
          <span>Course</span>
          <span>Issuer</span>
          <span className="text-right">Year</span>
        </div>
        <ul className="border-b border-line">
          {certList.map((cert) => (
            <li
              key={cert.title}
              className="grid grid-cols-[1fr_auto] gap-x-6 gap-y-1 border-t border-line py-4 md:grid-cols-[1fr_200px_64px] md:items-baseline"
            >
              <span className="text-[0.9375rem] text-ink">{cert.title}</span>
              <span className="t-small col-start-1 row-start-2 md:col-start-2 md:row-start-1">
                {cert.issuer}
              </span>
              <span className="t-label row-span-2 text-right md:row-span-1">{cert.year || "—"}</span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
