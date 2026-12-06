"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";

/**
 * Sun / moon switch. The knob slides to the sun in light mode and to the moon
 * in dark mode.
 * - "fixed" (default, desktop only): pinned to the foot of the left tab column.
 * - "inline": sits in normal flow — used at the end of the mobile Home tab row.
 */
export function ThemeToggle({ variant = "fixed" }: { variant?: "fixed" | "inline" }) {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- standard next-themes hydration guard
  useEffect(() => setMounted(true), []);

  const isDark = mounted && resolvedTheme === "dark";

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label="Dark mode"
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className={`group cursor-pointer ${
        variant === "fixed" ? "hidden md:block fixed z-50 left-[8px] bottom-6" : "block flex-none"
      }`}
    >
      <span className="relative flex items-center w-[56px] h-[30px] rounded-full border-2 border-foreground bg-background transition-colors group-hover:border-accent">
        {/* Track icons */}
        <Sun className="absolute left-[5px] w-4 h-4" strokeWidth={2.25} aria-hidden />
        <Moon className="absolute right-[5px] w-4 h-4" strokeWidth={2.25} aria-hidden />
        {/* Sliding knob covers the inactive side and shows the active icon in reverse */}
        <span
          className="absolute top-[1px] w-[24px] h-[24px] rounded-full bg-foreground text-background grid place-items-center transition-[left,background-color] duration-300 ease-[cubic-bezier(.4,0,.2,1)] group-hover:bg-accent"
          style={{ left: isDark ? "27px" : "1px" }}
        >
          {isDark ? (
            <Moon className="w-3.5 h-3.5" strokeWidth={2.5} aria-hidden />
          ) : (
            <Sun className="w-3.5 h-3.5" strokeWidth={2.5} aria-hidden />
          )}
        </span>
      </span>
    </button>
  );
}
