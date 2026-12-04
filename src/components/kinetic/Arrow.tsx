type Dir = "ne" | "e" | "w" | "n" | "s";

const PATHS: Record<Dir, string> = {
  ne: "M7 17 17 7M8.5 7H17v8.5",
  e: "M4 12h15.5M13.5 6l6 6-6 6",
  w: "M20 12H4.5M10.5 6l-6 6 6 6",
  n: "M12 20V4.5M6 10.5l6-6 6 6",
  s: "M12 4v15.5M6 13.5l6 6 6-6",
};

function Glyph({ d, stroke }: { d: string; stroke: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={stroke}
      strokeLinecap="square"
      focusable="false"
    >
      <path d={d} />
    </svg>
  );
}

/**
 * The signature arrow: two copies stacked in a clipped box. When the nearest
 * link/button (or `.arrow-host`) is hovered or focused, the first exits along
 * its direction and the twin slides in behind it.
 */
export default function Arrow({
  dir = "e",
  size = "1em",
  stroke = 1.5,
  className = "",
}: {
  dir?: Dir;
  size?: string;
  stroke?: number;
  className?: string;
}) {
  return (
    <span
      aria-hidden
      data-dir={dir}
      className={`arrow ${className}`}
      style={{ ["--arrow-size" as string]: size }}
    >
      <Glyph d={PATHS[dir]} stroke={stroke} />
      <Glyph d={PATHS[dir]} stroke={stroke} />
    </span>
  );
}
