"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

const WIDTH = 320;
const OFFSET = 28;
const EASE = 0.18; // fraction of the remaining distance covered each frame

/**
 * Screenshot that trails the cursor while a project row is hovered.
 * Desktop with a fine pointer only; rendered into <body> so transformed
 * ancestors can't capture its fixed positioning.
 */
export function ProjectPreview({ src, alt }: { src: string | null; alt: string }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [shown, setShown] = useState<string | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine) and (min-width: 768px)");
    const update = () => setEnabled(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Keep the last image mounted while fading out so it doesn't blank instantly.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- mirrors the prop, holding the last image during fade-out
    if (src) setShown(src);
  }, [src]);

  // Follow the mouse with a little lag.
  useEffect(() => {
    if (!enabled) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const target = { x: -9999, y: -9999 };
    const pos = { x: -9999, y: -9999 };
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      const box = boxRef.current;
      const h = box?.offsetHeight ?? 200;
      // Flip to the left of the cursor near the right edge; clamp vertically.
      const x = e.clientX + OFFSET + WIDTH > window.innerWidth ? e.clientX - OFFSET - WIDTH : e.clientX + OFFSET;
      const y = Math.min(Math.max(e.clientY - h / 2, 12), window.innerHeight - h - 12);
      target.x = x;
      target.y = y;
      if (pos.x === -9999 || reduce) {
        pos.x = x;
        pos.y = y;
      }
    };
    const loop = () => {
      pos.x += (target.x - pos.x) * (reduce ? 1 : EASE);
      pos.y += (target.y - pos.y) * (reduce ? 1 : EASE);
      if (boxRef.current) boxRef.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("mousemove", onMove);
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, [enabled]);

  if (!enabled || !shown) return null;

  const visible = Boolean(src);

  return createPortal(
    <div
      ref={boxRef}
      aria-hidden
      className="fixed top-0 left-0 z-40 pointer-events-none will-change-transform"
      style={{ width: WIDTH }}
    >
      <div
        className="border-2 border-foreground bg-background overflow-hidden transition-[clip-path,opacity] duration-300 ease-[cubic-bezier(.2,.8,.2,1)]"
        style={{
          clipPath: visible ? "inset(0 0 0 0)" : "inset(0 0 100% 0)",
          opacity: visible ? 1 : 0,
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- small decorative preview, already optimised webp */}
        <img src={shown} alt={alt} className="block w-full h-auto" />
      </div>
    </div>,
    document.body,
  );
}
