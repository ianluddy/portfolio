"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";

/**
 * Light / dark switch. Desktop: pinned to the bottom of the left tab column.
 * Mobile: a square button fixed to the bottom-right corner.
 */
export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- standard next-themes hydration guard
  useEffect(() => setMounted(true), []);

  const isDark = mounted && resolvedTheme === "dark";
  const next = isDark ? "light" : "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(next)}
      aria-label={`Switch to ${next} mode`}
      title={`Switch to ${next} mode`}
      className="fixed z-50 bottom-5 right-5 md:right-auto md:left-0 md:bottom-6 md:w-[72px] flex items-center justify-center gap-2 cursor-pointer group"
    >
      <span className="relative block w-10 h-10 md:w-9 md:h-9 border-2 border-foreground bg-background overflow-hidden transition-colors group-hover:border-accent">
        {/* Half-filled square: the filled half swaps sides with the mode */}
        <span
          className="absolute inset-y-0 w-1/2 bg-foreground transition-[left] duration-300 ease-[cubic-bezier(.4,0,.2,1)] group-hover:bg-accent"
          style={{ left: isDark ? "50%" : "0%" }}
        />
      </span>
    </button>
  );
}
