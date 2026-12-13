"use client";

import { useEffect, useRef, useState } from "react";
import { PanelHome } from "./panel-home";
import { PanelAbout } from "./panel-about";
import { PanelProjects } from "./panel-projects";
import { PanelExperience } from "./panel-experience";
import { ThemeToggle } from "./theme-toggle";

const COLLAPSED_PX = 72;
const DESKTOP_ANIM_MS = 390;
const MOBILE_ANIM_MS = 270;

const panels = [
  { id: "01", label: "Home", Content: PanelHome },
  { id: "02", label: "About", Content: PanelAbout },
  { id: "03", label: "Experience", Content: PanelExperience },
  { id: "04", label: "Projects", Content: PanelProjects },
];


export function HorizontalAccordion() {
  const [activeIndex, setActiveIndex] = useState(0);
  // Bumped each time a panel opens; used as a key so the panel remounts and
  // its entrance animations (rules, rows, counters) replay.
  const [openCounts, setOpenCounts] = useState<number[]>(() => panels.map(() => 0));

  function activate(i: number) {
    if (i === activeIndex) return;
    setActiveIndex(i);
    setOpenCounts((prev) => prev.map((n, j) => (j === i ? n + 1 : n)));
  }
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [visitedPanels, setVisitedPanels] = useState<Set<number>>(new Set([0]));
  const panelScrollRefs = useRef<(HTMLDivElement | null)[]>([]);

  function markVisited(i: number) {
    setVisitedPanels(prev => {
      if (prev.has(i)) return prev;
      const next = new Set(prev);
      next.add(i);
      return next;
    });
  }

  // Reset desktop panel scroll to top after the width animation completes
  useEffect(() => {
    const ref = panelScrollRefs.current[activeIndex];
    if (!ref) return;
    const timer = setTimeout(() => {
      ref.scrollTo({ top: 0, behavior: "smooth" });
    }, DESKTOP_ANIM_MS);
    return () => clearTimeout(timer);
  }, [activeIndex]);

  function openPanel(i: number) {
    activate(i);
    markVisited(i);
    // Wait one frame so React commits the DOM update and scroll anchoring
    // has run, then hard-reset to the top before the animation plays.
    requestAnimationFrame(() => {
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    });
  }

  return (
    <>
      {/* ── Desktop: horizontal accordion ── */}
      <div className="hidden md:flex h-screen w-screen overflow-hidden bg-background text-foreground">
        {panels.map(({ id, label, Content }, i) => {
          const isActive = activeIndex === i;
          const collapsedTotal = (panels.length - 1) * COLLAPSED_PX;

          return (
            <div
              key={id}
              className="relative h-full flex-none overflow-hidden border-r-2 border-foreground last:border-r-0"
              style={{
                width: isActive
                  ? `calc(100vw - ${collapsedTotal}px)`
                  : `${COLLAPSED_PX}px`,
                transition: "width 0.39s cubic-bezier(0.4, 0, 0.2, 1), background-color 0.2s ease",
                cursor: isActive ? "default" : "pointer",
                backgroundColor: !isActive && hoveredIndex === i
                  ? "var(--foreground)"
                  : "transparent",
              }}
              onClick={() => { if (!isActive) { activate(i); markVisited(i); } }}
              onMouseEnter={() => !isActive && setHoveredIndex(i)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {/* Collapsed tab */}
              <div
                className="absolute top-0 left-0 flex flex-col items-center pt-6 gap-6 z-10 select-none"
                style={{
                  width: COLLAPSED_PX,
                  transition: "color 0.2s ease",
                  color: !isActive && hoveredIndex === i ? "var(--background)" : "var(--foreground)",
                }}
              >
                <span
                  className="text-[28px] font-black leading-none tracking-[-0.04em]"
                  style={{ color: isActive ? "var(--accent)" : undefined }}
                >
                  {id}
                </span>
                <span
                  className="label text-[13px]"
                  style={{
                    writingMode: "vertical-rl",
                    transform: "rotate(180deg)",
                  }}
                >
                  {label}
                </span>
              </div>

              {/* Panel content */}
              <div
                ref={(el) => { panelScrollRefs.current[i] = el; }}
                className="absolute top-0 h-full overflow-y-auto"
                style={{
                  left: COLLAPSED_PX,
                  width: `calc(100vw - ${collapsedTotal + COLLAPSED_PX}px)`,
                  opacity: isActive ? 1 : 0,
                  transform: isActive ? "translateX(0)" : "translateX(-12px)",
                  transition: isActive
                    ? "opacity 0.24s ease 0.21s, transform 0.24s ease 0.21s"
                    : "opacity 0.09s ease, transform 0.09s ease",
                  pointerEvents: isActive ? "auto" : "none",
                }}
              >
                {visitedPanels.has(i) && (
                  label === "Projects"
                    ? <PanelProjects key={openCounts[i]} isActive={isActive} />
                    : <Content key={openCounts[i]} />
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* ── Mobile: vertical accordion ── */}
      <div className="flex md:hidden flex-col w-screen min-h-dvh bg-background text-foreground">
        {panels.map(({ id, label, Content }, i) => {
          const isActive = activeIndex === i;

          return (
            <div
              key={id}
              className="flex flex-col border-b-2 border-foreground last:border-b-0"
              style={{
                flexGrow: isActive ? 1 : 0,
                transition: "flex-grow 0.27s cubic-bezier(0.4, 0, 0.2, 1)",
              }}
            >
              <div className="flex items-center">
              <button
                className={`flex-1 min-w-0 flex items-center gap-3 pl-6 ${i === 0 ? "pr-4" : "pr-6"} py-5 text-left cursor-pointer active:bg-foreground active:text-background`}
                onClick={() => openPanel(i)}
              >
                <span
                  className="w-8 text-sm font-black leading-none tabular-nums flex-none"
                  style={{ color: isActive ? "var(--accent)" : "var(--subtle)" }}
                >
                  {id}
                </span>
                <span className="text-[40px] font-black leading-none tracking-[-0.045em] flex-1">
                  {label}
                </span>
                {!isActive && (
                  <span className="text-2xl font-medium leading-none flex-none">+</span>
                )}
              </button>
                {i === 0 && (
                  <div className="pr-6">
                    <ThemeToggle variant="inline" />
                  </div>
                )}
              </div>

              <div
                style={{
                  display: "grid",
                  flexGrow: 1,
                  gridTemplateRows: isActive ? "1fr" : "0fr",
                  transition: "grid-template-rows 0.27s cubic-bezier(0.4, 0, 0.2, 1)",
                }}
              >
                <div className="overflow-hidden">
                  {visitedPanels.has(i) && (
                    label === "Projects"
                      ? <PanelProjects key={openCounts[i]} isActive={isActive} />
                      : <Content key={openCounts[i]} />
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
