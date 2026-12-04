export type ThemePreference = "light" | "dark" | "system";
export type ResolvedTheme = "light" | "dark";

export const THEME_STORAGE_KEY = "theme";

/**
 * Runs in <head> before first paint: resolves the stored preference (or the
 * OS setting) and stamps it on <html> so the page never flashes the wrong theme.
 * Also adds the `js` class that enables scroll-reveal styles.
 */
export const themeInitScript = `(function(){try{var d=document.documentElement;d.classList.add('js');var p=localStorage.getItem('${THEME_STORAGE_KEY}');if(p!=='light'&&p!=='dark')p='system';var r=p==='system'?(window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'):p;d.setAttribute('data-theme',r);d.setAttribute('data-theme-pref',p);}catch(e){}})();`;

export function getStoredPreference(): ThemePreference {
  try {
    const value = localStorage.getItem(THEME_STORAGE_KEY);
    return value === "light" || value === "dark" ? value : "system";
  } catch {
    return "system";
  }
}

export function resolveTheme(pref: ThemePreference): ResolvedTheme {
  if (pref !== "system") return pref;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

let animTimer: ReturnType<typeof setTimeout> | undefined;

export function applyTheme(pref: ThemePreference, { animate = true } = {}) {
  const root = document.documentElement;
  const next = resolveTheme(pref);

  if (animate && root.getAttribute("data-theme") !== next) {
    root.classList.add("theme-anim");
    clearTimeout(animTimer);
    animTimer = setTimeout(() => root.classList.remove("theme-anim"), 320);
  }

  root.setAttribute("data-theme", next);
  root.setAttribute("data-theme-pref", pref);
  window.dispatchEvent(new CustomEvent("themechange", { detail: { pref, resolved: next } }));
}

type ViewTransitionDoc = Document & {
  startViewTransition?: (cb: () => void) => { ready: Promise<void> };
};

/**
 * Stores and applies a preference. When a click origin is given and the browser
 * supports View Transitions, the new theme grows out of that point as a circle;
 * otherwise (or under reduced motion) it falls back to the short colour fade.
 */
export function setThemePreference(pref: ThemePreference, origin?: { x: number; y: number }) {
  try {
    if (pref === "system") localStorage.removeItem(THEME_STORAGE_KEY);
    else localStorage.setItem(THEME_STORAGE_KEY, pref);
  } catch {
    /* storage unavailable — still apply for this session */
  }

  const doc = document as ViewTransitionDoc;
  const changes = document.documentElement.getAttribute("data-theme") !== resolveTheme(pref);
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!origin || !changes || reduce || typeof doc.startViewTransition !== "function") {
    applyTheme(pref);
    return;
  }

  const { x, y } = origin;
  const radius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y),
  );
  const transition = doc.startViewTransition(() => applyTheme(pref, { animate: false }));
  transition.ready
    .then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 700, easing: "cubic-bezier(0.76, 0, 0.24, 1)", pseudoElement: "::view-transition-new(root)" },
      );
    })
    .catch(() => {});
}
