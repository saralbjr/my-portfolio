import type { ReactNode } from "react";

/**
 * Masked line reveal. Each entry becomes a clipped line that slides up into
 * view, staggered by `--stagger-line`. Line breaks are authored, not measured,
 * so the result is deterministic and never shifts layout.
 */
export default function Lines({ lines, start = 0 }: { lines: ReactNode[]; start?: number }) {
  return (
    <>
      {lines.map((line, i) => (
        <span key={i} className="line-mask">
          <span className="line" style={{ ["--l" as string]: start + i }}>
            {line}
          </span>
        </span>
      ))}
    </>
  );
}
