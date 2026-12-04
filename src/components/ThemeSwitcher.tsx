"use client";

import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { Monitor, Moon, Sun, Check } from "lucide-react";
import {
  applyTheme,
  getStoredPreference,
  setThemePreference,
  type ThemePreference,
} from "@/lib/theme";

const OPTIONS: { value: ThemePreference; label: string; Icon: typeof Sun }[] = [
  { value: "light", label: "Light", Icon: Sun },
  { value: "dark", label: "Dark", Icon: Moon },
  { value: "system", label: "System", Icon: Monitor },
];

function subscribeToTheme(onChange: () => void) {
  window.addEventListener("themechange", onChange);
  return () => window.removeEventListener("themechange", onChange);
}

/** Centre of an element: the theme reveal grows from the control that changed it. */
function centerOf(el: Element | null) {
  if (!el) return undefined;
  const r = el.getBoundingClientRect();
  return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
}

const readPreference = () => getStoredPreference();
const serverPreference = (): ThemePreference => "system";

/** Current preference; also follows the OS while "system" is selected. */
function useThemePreference() {
  const pref = useSyncExternalStore(subscribeToTheme, readPreference, serverPreference);

  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const onSystemChange = () => {
      if (getStoredPreference() === "system") applyTheme("system");
    };
    media.addEventListener("change", onSystemChange);
    return () => media.removeEventListener("change", onSystemChange);
  }, []);

  return [pref, setThemePreference] as const;
}

/** Compact sun/moon button that opens a Light / Dark / System menu. */
export function ThemeMenu() {
  const [pref, setPref] = useThemePreference();
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const items = menuRef.current?.querySelectorAll<HTMLButtonElement>("[role=menuitemradio]");
    const current = Array.from(items ?? []).find((el) => el.getAttribute("aria-checked") === "true");
    (current ?? items?.[0])?.focus();

    const onPointer = (e: PointerEvent) => {
      if (
        !menuRef.current?.contains(e.target as Node) &&
        !buttonRef.current?.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("pointerdown", onPointer);
    return () => document.removeEventListener("pointerdown", onPointer);
  }, [open]);

  const onMenuKeyDown = (e: React.KeyboardEvent) => {
    const items = Array.from(
      menuRef.current?.querySelectorAll<HTMLButtonElement>("[role=menuitemradio]") ?? [],
    );
    const index = items.indexOf(document.activeElement as HTMLButtonElement);
    if (e.key === "Escape" || e.key === "Tab") {
      if (e.key === "Escape") e.preventDefault();
      setOpen(false);
      buttonRef.current?.focus();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      items[(index + 1) % items.length]?.focus();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      items[(index - 1 + items.length) % items.length]?.focus();
    } else if (e.key === "Home") {
      e.preventDefault();
      items[0]?.focus();
    } else if (e.key === "End") {
      e.preventDefault();
      items[items.length - 1]?.focus();
    }
  };

  return (
    <div className="relative">
      <button
        ref={buttonRef}
        type="button"
        className="icon-btn"
        aria-label="Change colour theme"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        onClick={() => setOpen((v) => !v)}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown" && !open) {
            e.preventDefault();
            setOpen(true);
          }
        }}
      >
        <Sun size={17} strokeWidth={1.75} className="when-light" aria-hidden />
        <Moon size={17} strokeWidth={1.75} className="when-dark" aria-hidden />
      </button>

      {open && (
        <div
          ref={menuRef}
          id={menuId}
          role="menu"
          aria-label="Colour theme"
          onKeyDown={onMenuKeyDown}
          className="enter absolute right-0 top-[calc(100%+8px)] z-50 w-40 rounded-[var(--radius)] border border-line bg-raised p-1 shadow-lg"
          style={{ animationDuration: "180ms" }}
        >
          {OPTIONS.map(({ value, label, Icon }) => {
            const active = pref === value;
            return (
              <button
                key={value}
                type="button"
                role="menuitemradio"
                aria-checked={active}
                onClick={() => {
                  setPref(value, centerOf(buttonRef.current));
                  setOpen(false);
                  buttonRef.current?.focus();
                }}
                className={`flex w-full items-center gap-2.5 rounded-md px-2.5 py-2 text-left text-sm outline-none transition-colors focus-visible:bg-surface focus-visible:outline-none hover:bg-surface ${
                  active ? "text-ink" : "text-ink-muted"
                }`}
              >
                <Icon size={15} strokeWidth={1.75} aria-hidden />
                <span className="flex-1">{label}</span>
                {active && <Check size={14} strokeWidth={2} className="text-accent" aria-hidden />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

/** Inline three-way segmented control — used in the mobile menu and footer. */
export function ThemeSegmented({ className = "" }: { className?: string }) {
  const [pref, setPref] = useThemePreference();

  return (
    <div
      role="radiogroup"
      aria-label="Colour theme"
      className={`inline-flex items-center gap-0.5 rounded-[10px] border border-line bg-surface p-0.5 ${className}`}
    >
      {OPTIONS.map(({ value, label, Icon }) => {
        const active = pref === value;
        return (
          <button
            key={value}
            type="button"
            role="radio"
            aria-checked={active}
            aria-label={label}
            title={label}
            onClick={(e) => setPref(value, centerOf(e.currentTarget))}
            className={`grid h-8 w-9 place-items-center rounded-[8px] transition-[background-color,color,box-shadow] duration-150 ${
              active
                ? "bg-raised text-ink shadow-sm"
                : "text-ink-subtle hover:text-ink"
            }`}
          >
            <Icon size={15} strokeWidth={1.75} aria-hidden />
          </button>
        );
      })}
    </div>
  );
}
