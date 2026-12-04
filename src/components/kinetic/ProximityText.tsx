"use client";

import { useEffect, useRef } from "react";
import { allowsPointerMotion } from "./motion";

/**
 * Letters thicken and lift slightly as the pointer approaches. Weight is
 * simulated with a text stroke (paint only), so glyph widths never change and
 * the line never reflows: no layout shift. The visible letters are
 * aria-hidden; the word itself is exposed once via an sr-only copy.
 */
export default function ProximityText({
  text,
  radius = 260,
  className = "",
}: {
  text: string;
  radius?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root || !allowsPointerMotion()) return;
    const chars = Array.from(root.querySelectorAll<HTMLElement>(".px-ch"));

    let centres: { x: number; y: number }[] = [];
    const measure = () => {
      centres = chars.map((c) => {
        const r = c.getBoundingClientRect();
        return { x: r.left + r.width / 2 + window.scrollX, y: r.top + r.height / 2 + window.scrollY };
      });
    };

    let frame = 0;
    let px = -1e4;
    let py = -1e4;
    let visible = false;

    const paint = () => {
      frame = 0;
      chars.forEach((c, i) => {
        const d = Math.hypot(px - centres[i].x, py - centres[i].y);
        const k = Math.max(0, 1 - d / radius);
        const eased = k * k * (3 - 2 * k);
        c.style.setProperty("--k", eased.toFixed(3));
      });
    };
    const onMove = (e: PointerEvent) => {
      if (!visible) return;
      px = e.pageX;
      py = e.pageY;
      if (!frame) frame = requestAnimationFrame(paint);
    };
    const reset = () => {
      px = py = -1e4;
      if (!frame) frame = requestAnimationFrame(paint);
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) measure();
      else reset();
    });
    io.observe(root);

    // fonts and the hero entrance both move glyphs: measure after they settle
    measure();
    document.fonts?.ready.then(measure).catch(() => {});
    const settle = window.setTimeout(measure, 1600);

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("resize", measure);
    document.addEventListener("pointerleave", reset);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
      clearTimeout(settle);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", measure);
      document.removeEventListener("pointerleave", reset);
    };
  }, [radius]);

  return (
    <span ref={ref} className={`proximity ${className}`}>
      <span aria-hidden>
        {Array.from(text).map((c, i) => (
          <span key={i} className="px-ch">
            {c}
          </span>
        ))}
      </span>
      <span className="sr-only">{text}</span>
    </span>
  );
}
