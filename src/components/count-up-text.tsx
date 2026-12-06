"use client";

import { useEffect, useMemo, useRef, useState } from "react";

/**
 * Renders text with every figure in it ("2M", "600k", "40,000+", "16")
 * counting up from zero the first time the text scrolls into view.
 * The final text is identical to the input; screen readers always get it.
 */

const NUMBER = /\d[\d,]*(?:\.\d+)?/g;
const DURATION_MS = 1300;

type Part = { text: string } | { value: number; decimals: number; commas: boolean };

function parse(text: string): Part[] {
  const parts: Part[] = [];
  let last = 0;
  for (const m of text.matchAll(NUMBER)) {
    const raw = m[0];
    if (m.index! > last) parts.push({ text: text.slice(last, m.index) });
    parts.push({
      value: parseFloat(raw.replace(/,/g, "")),
      decimals: raw.includes(".") ? raw.split(".")[1].length : 0,
      commas: raw.includes(","),
    });
    last = m.index! + raw.length;
  }
  if (last < text.length) parts.push({ text: text.slice(last) });
  return parts;
}

function format(value: number, target: number, decimals: number, commas: boolean, done: boolean) {
  // Small targets (e.g. the 2 in "2M") show a decimal while ticking so the
  // count is visible, then settle on the exact original figure.
  const d = done ? decimals : target < 10 && decimals === 0 ? 1 : decimals;
  const fixed = value.toFixed(d);
  if (!commas) return fixed;
  const [int, frac] = fixed.split(".");
  return Number(int).toLocaleString("en-US") + (frac ? `.${frac}` : "");
}

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

export function CountUpText({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const parts = useMemo(() => parse(text), [text]);
  const hasNumbers = parts.some((p) => "value" in p);
  // 1 = finished (also the server render and the reduced-motion state)
  const [progress, setProgress] = useState(1);

  useEffect(() => {
    const el = ref.current;
    if (!el || !hasNumbers) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    // Server render shows the final figures; reset to zero once JS is running.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setProgress(0);

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / DURATION_MS);
          setProgress(easeOutCubic(t));
          if (t < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [hasNumbers]);

  const done = progress >= 1;

  return (
    <span ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {parts.map((p, i) =>
          "text" in p ? (
            <span key={i}>{p.text}</span>
          ) : (
            <span key={i} className="tabular-nums">
              {format(p.value * progress, p.value, p.decimals, p.commas, done)}
            </span>
          ),
        )}
      </span>
    </span>
  );
}
