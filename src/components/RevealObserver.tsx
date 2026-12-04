"use client";

import { useEffect } from "react";

/**
 * One observer for the whole app: any element with the `reveal` class fades
 * up when it enters the viewport. New nodes (route changes, client-loaded
 * lists) are picked up automatically, so components can stay server-rendered.
 */
const REVEAL_SELECTOR =
  ":is(.reveal, .reveal-lines, .reveal-chars, .reveal-clip, .reveal-rule):not(.is-visible)";

export default function RevealObserver() {
  useEffect(() => {
    const seen = new WeakSet<Element>();

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
    );

    const scan = () => {
      document.querySelectorAll(REVEAL_SELECTOR).forEach((el) => {
        if (!seen.has(el)) {
          seen.add(el);
          io.observe(el);
        }
      });
    };

    // Start once the page has loaded and gone idle, so classes are never added
    // to client components that haven't hydrated yet (avoids hydration mismatches).
    const mo = new MutationObserver(scan);
    let idle = 0;
    const start = () => {
      const run = () => {
        scan();
        mo.observe(document.body, { childList: true, subtree: true });
      };
      if ("requestIdleCallback" in window) idle = window.requestIdleCallback(run, { timeout: 400 });
      else idle = setTimeout(run, 50) as unknown as number;
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });

    return () => {
      window.removeEventListener("load", start);
      if ("cancelIdleCallback" in window) window.cancelIdleCallback(idle);
      clearTimeout(idle);
      io.disconnect();
      mo.disconnect();
    };
  }, []);

  return null;
}
