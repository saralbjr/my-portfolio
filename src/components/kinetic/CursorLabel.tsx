"use client";

import { useEffect, useRef } from "react";
import { allowsPointerMotion } from "./motion";

/**
 * Context label that trails the pointer over elements marked `data-cursor`
 * ("Open", "Read", "Copy" …). The native cursor is never hidden; this only
 * adds a hint beside it. Mounted once in the layout; fine pointers only.
 */
export default function CursorLabel() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !allowsPointerMotion()) return;

    let x = -100;
    let y = -100;
    let cx = x;
    let cy = y;
    let frame = 0;
    let running = false;

    const tick = () => {
      cx += (x - cx) * 0.2;
      cy += (y - cy) * 0.2;
      el.style.transform = `translate3d(${cx + 18}px, ${cy + 18}px, 0)`;
      if (Math.abs(x - cx) > 0.1 || Math.abs(y - cy) > 0.1) {
        frame = requestAnimationFrame(tick);
      } else {
        running = false;
      }
    };
    const kick = () => {
      if (!running) {
        running = true;
        frame = requestAnimationFrame(tick);
      }
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x = e.clientX;
      y = e.clientY;
      const target = (e.target as Element | null)?.closest?.<HTMLElement>("[data-cursor]");
      const label = target?.dataset.cursor;
      if (label) {
        if (el.textContent !== label) el.textContent = label;
        if (!el.classList.contains("is-on")) {
          // appear at the pointer, not sliding in from the last spot
          cx = x;
          cy = y;
          el.classList.add("is-on");
        }
      } else {
        el.classList.remove("is-on");
      }
      kick();
    };
    const hide = () => el.classList.remove("is-on");

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", hide);
    window.addEventListener("scroll", hide, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", hide);
      window.removeEventListener("scroll", hide);
    };
  }, []);

  return <div ref={ref} aria-hidden className="cursor-label" />;
}
