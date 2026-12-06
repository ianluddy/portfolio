"use client";

import { useState, type ReactNode } from "react";
import { panels } from "./data";

/**
 * Shared horizontal-accordion behaviour for the mock-ups, mirroring the live site:
 * one panel open on desktop, the rest collapsed to vertical tabs. On mobile the
 * panels stack and the tab row toggles each one.
 *
 * Each look styles the `.look-*` classes under its own root class.
 */
export function LookShell({
  className,
  tabWidth = 64,
  renderTab,
  renderPanel,
  overlay,
}: {
  className: string;
  tabWidth?: number;
  renderTab: (index: number, label: string, active: boolean) => ReactNode;
  renderPanel: (index: number, label: string) => ReactNode;
  overlay?: ReactNode;
}) {
  const [active, setActive] = useState(0);
  const collapsedTotal = (panels.length - 1) * tabWidth;

  return (
    <div className={`look-root ${className}`} style={{ ["--tab-w" as string]: `${tabWidth}px` }}>
      <div className="look-row">
        {panels.map((label, i) => {
          const isActive = active === i;
          return (
            <section
              key={label}
              className={`look-panel look-panel-${i} ${isActive ? "is-active" : ""}`}
              style={{ ["--open-w" as string]: `calc(100vw - ${collapsedTotal}px)` }}
              onClick={() => !isActive && setActive(i)}
            >
              <button
                type="button"
                className="look-tab"
                aria-expanded={isActive}
                onClick={(e) => { e.stopPropagation(); setActive(i); }}
              >
                {renderTab(i, label, isActive)}
              </button>
              <div className="look-content" aria-hidden={!isActive}>
                {renderPanel(i, label)}
              </div>
            </section>
          );
        })}
      </div>
      {overlay}
      <style>{shellCss}</style>
    </div>
  );
}

const shellCss = `
.look-root { min-height: 100vh; width: 100%; }
.look-row { display: flex; flex-direction: column; }
.look-tab { all: unset; box-sizing: border-box; cursor: pointer; display: flex; width: 100%; }
.look-content { display: none; }
.look-panel.is-active .look-content { display: block; }

@media (min-width: 768px) {
  .look-root { height: 100vh; overflow: hidden; }
  .look-row { flex-direction: row; height: 100%; }
  .look-panel {
    position: relative; flex: none; height: 100%; overflow: hidden;
    width: var(--tab-w); cursor: pointer;
    transition: width .39s cubic-bezier(.4,0,.2,1), background-color .2s ease;
  }
  .look-panel.is-active { width: var(--open-w); cursor: default; }
  .look-tab {
    position: absolute; top: 0; left: 0; bottom: 0; width: var(--tab-w);
    flex-direction: column; align-items: center; z-index: 2;
  }
  .look-content {
    display: block; position: absolute; top: 0; bottom: 0; left: var(--tab-w);
    width: calc(var(--open-w) - var(--tab-w)); overflow-y: auto;
    opacity: 0; transform: translateX(-12px); pointer-events: none;
    transition: opacity .09s ease, transform .09s ease;
  }
  .look-panel.is-active .look-content {
    opacity: 1; transform: none; pointer-events: auto;
    transition: opacity .24s ease .21s, transform .24s ease .21s;
  }
  .vert { writing-mode: vertical-rl; transform: rotate(180deg); }
}
`;
