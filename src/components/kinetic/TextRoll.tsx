/**
 * Hover text roll. Two identical visual rows (hidden from assistive tech) roll
 * letter by letter; the real text sits in an sr-only span so it is read once.
 */
export default function TextRoll({ text, className = "" }: { text: string; className?: string }) {
  const chars = Array.from(text);
  const row = (
    <>
      {chars.map((c, i) => (
        <span key={i} className="roll-ch" style={{ ["--i" as string]: i }}>
          {c}
        </span>
      ))}
    </>
  );

  return (
    <span className={`roll ${className}`}>
      <span className="roll-row" aria-hidden>
        {row}
      </span>
      <span className="roll-row" aria-hidden>
        {row}
      </span>
      <span className="sr-only">{text}</span>
    </span>
  );
}
