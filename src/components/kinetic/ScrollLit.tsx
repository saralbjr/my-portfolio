"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "./motion";

/**
 * A statement whose words light up as it travels through the viewport.
 * Scroll stays native: we only read the element's position and set one
 * custom property (--p, 0→1); CSS maps it onto each word's opacity.
 */
export default function ScrollLit({
  text,
  as: Tag = "p",
  className = "",
  id,
}: {
  text: string;
  as?: "p" | "h2" | "h3";
  className?: string;
  id?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const words = text.split(" ");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion()) {
      el.style.setProperty("--p", "1");
      return;
    }

    let frame = 0;
    let active = false;
    const update = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // starts lighting when the top reaches 85% of the viewport, done by 35%
      const start = vh * 0.85;
      const end = vh * 0.35 - r.height * 0.5;
      const p = Math.min(1, Math.max(0, (start - r.top) / (start - end)));
      el.style.setProperty("--p", p.toFixed(3));
    };
    const onScroll = () => {
      if (active && !frame) frame = requestAnimationFrame(update);
    };

    const io = new IntersectionObserver(([entry]) => {
      active = entry.isIntersecting;
      if (active) update();
    });
    io.observe(el);
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <Tag
      ref={ref as never}
      id={id}
      className={`lit ${className}`}
      style={{ ["--n" as string]: words.length, ["--p" as string]: 0 }}
    >
      {words.map((w, i) => (
        <span key={i} className="w" style={{ ["--i" as string]: i }}>
          {w}
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </Tag>
  );
}
