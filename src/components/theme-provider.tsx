"use client";

import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import { THEME_COOKIE_KEY, THEME_STORAGE_KEY, type Theme } from "@/lib/theme";

type ThemeTransitionOrigin = {
  x: number;
  y: number;
};

type ThemeTransitionOptions = {
  origin?: ThemeTransitionOrigin;
};

type ThemeContextValue = {
  theme: Theme;
  mounted: boolean;
  setTheme: (theme: Theme, options?: ThemeTransitionOptions) => void;
  toggleTheme: (options?: ThemeTransitionOptions) => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

type RootViewTransition = {
  ready: Promise<void>;
};

type ViewTransitionDocument = Document & {
  startViewTransition?: (callback: () => void) => RootViewTransition;
};

function getCookieTheme(): Theme | undefined {
  const cookieTheme = document.cookie
    .split("; ")
    .find((cookie) => cookie.startsWith(`${THEME_COOKIE_KEY}=`))
    ?.split("=")[1];

  return cookieTheme === "light" || cookieTheme === "dark"
    ? cookieTheme
    : undefined;
}

function getPreferredTheme(): Theme {
  const cookieTheme = getCookieTheme();

  if (cookieTheme) {
    return cookieTheme;
  }

  const storedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);

  if (storedTheme === "light" || storedTheme === "dark") {
    return storedTheme;
  }

  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function applyTheme(theme: Theme) {
  document.documentElement.classList.toggle("dark", theme === "dark");
  document.documentElement.style.colorScheme = theme;
}

function persistTheme(theme: Theme) {
  window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  // biome-ignore lint/suspicious/noDocumentCookie: Client theme changes must update the cookie used by the server-rendered layout.
  document.cookie = `${THEME_COOKIE_KEY}=${theme}; path=/; max-age=31536000; sameSite=lax`;
}

function getRevealRadius(origin: ThemeTransitionOrigin) {
  return Math.hypot(
    Math.max(origin.x, window.innerWidth - origin.x),
    Math.max(origin.y, window.innerHeight - origin.y),
  );
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>("light");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const preferredTheme = getPreferredTheme();

    setThemeState(preferredTheme);
    applyTheme(preferredTheme);
    setMounted(true);
  }, []);

  const commitTheme = useCallback((nextTheme: Theme) => {
    setThemeState(nextTheme);
    applyTheme(nextTheme);
    persistTheme(nextTheme);
  }, []);

  const setTheme = useCallback(
    (nextTheme: Theme, options?: ThemeTransitionOptions) => {
      if (nextTheme === theme) {
        return;
      }

      const transitionOrigin = options?.origin;
      const viewTransitionDocument = document as ViewTransitionDocument;
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      if (
        !transitionOrigin ||
        !viewTransitionDocument.startViewTransition ||
        prefersReducedMotion
      ) {
        commitTheme(nextTheme);
        return;
      }

      const transition = viewTransitionDocument.startViewTransition(() => {
        commitTheme(nextTheme);
      });
      const revealRadius = getRevealRadius(transitionOrigin);

      transition.ready
        .then(() => {
          document.documentElement.animate(
            {
              clipPath: [
                `circle(0px at ${transitionOrigin.x}px ${transitionOrigin.y}px)`,
                `circle(${revealRadius}px at ${transitionOrigin.x}px ${transitionOrigin.y}px)`,
              ],
            },
            {
              duration: 680,
              easing: "cubic-bezier(0.22, 1, 0.36, 1)",
              pseudoElement: "::view-transition-new(root)",
            } as KeyframeAnimationOptions,
          );
        })
        .catch(() => undefined);
    },
    [commitTheme, theme],
  );

  const toggleTheme = useCallback(
    (options?: ThemeTransitionOptions) => {
      setTheme(theme === "dark" ? "light" : "dark", options);
    },
    [setTheme, theme],
  );

  const value = useMemo(
    () => ({
      theme,
      mounted,
      setTheme,
      toggleTheme,
    }),
    [theme, mounted, setTheme, toggleTheme],
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error("useTheme must be used within ThemeProvider");
  }

  return context;
}
