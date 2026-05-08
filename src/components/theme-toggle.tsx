"use client";

import { Moon, Sun } from "lucide-react";
import type { MouseEvent } from "react";

import { useTheme } from "@/components/theme-provider";
import { Button } from "@/components/ui/button";

export function ThemeToggle() {
  const { mounted, theme, toggleTheme } = useTheme();
  const isDark = mounted && theme === "dark";
  const label = isDark ? "切换为亮色模式" : "切换为暗色模式";

  function handleToggleTheme(event: MouseEvent<HTMLButtonElement>) {
    const rect = event.currentTarget.getBoundingClientRect();

    toggleTheme({
      origin: {
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
      },
    });
  }

  return (
    <Button
      aria-label={label}
      aria-pressed={isDark}
      className="relative size-11 overflow-hidden rounded-xl"
      onClick={handleToggleTheme}
      title={label}
      type="button"
      variant="outline"
    >
      <Sun className="absolute size-4 rotate-90 scale-0 text-amber-400 transition-all dark:rotate-0 dark:scale-100" />
      <Moon className="absolute size-4 rotate-0 scale-100 text-primary transition-all dark:-rotate-90 dark:scale-0" />
    </Button>
  );
}
