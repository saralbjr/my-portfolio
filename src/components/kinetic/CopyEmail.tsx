"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";

/**
 * Copies the address to the clipboard with a short confirmation that rolls in
 * and out. Announced politely to screen readers. Falls back to opening the
 * mail client if the Clipboard API is unavailable or refused.
 */
export default function CopyEmail({ email, className = "" }: { email: string; className?: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <>
    <button
      type="button"
      onClick={copy}
      aria-label={`Copy email address (${email})`}
      data-cursor={copied ? "Copied" : "Copy"}
      className={`group inline-flex items-center gap-3 rounded-full border border-line-strong px-4 py-2.5 text-sm text-ink transition-colors duration-300 hover:border-ink ${className}`}
    >
      <span className="relative grid size-4 place-items-center overflow-hidden" aria-hidden>
        <Copy
          size={15}
          strokeWidth={1.75}
          className={`absolute transition-transform duration-500 ease-[var(--ease-expo)] ${
            copied ? "-translate-y-6" : "translate-y-0"
          }`}
        />
        <Check
          size={15}
          strokeWidth={2}
          className={`absolute text-accent transition-transform duration-500 ease-[var(--ease-expo)] ${
            copied ? "translate-y-0" : "translate-y-6"
          }`}
        />
      </span>
      <span className="relative block h-[1.25em] overflow-hidden">
        <span
          className={`block transition-transform duration-500 ease-[var(--ease-expo)] ${
            copied ? "-translate-y-1/2" : "translate-y-0"
          }`}
        >
          <span className="block h-[1.25em] leading-[1.25em]">Copy email address</span>
          <span className="block h-[1.25em] leading-[1.25em]">
            Copied to clipboard
          </span>
        </span>
      </span>
    </button>
    <span role="status" className="sr-only">
      {copied ? "Email address copied to clipboard" : ""}
    </span>
    </>
  );
}
