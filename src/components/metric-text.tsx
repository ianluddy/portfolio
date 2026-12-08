/**
 * Renders text with each metric — a figure plus the words that follow it,
 * e.g. "2M monthly visitors", "40,000+ cinema screens" — highlighted.
 * The phrase stops at linking words, so "2M monthly visitors across 16
 * languages" highlights "2M monthly visitors" and "16 languages".
 */

const STOP = "across|on|in|for|with|and|to|of|by|at|from";
const METRIC = new RegExp(`\\d[\\d,]*(?:\\.\\d+)?[kMB]?\\+?(?:\\s+(?!(?:${STOP})\\b)[a-z]+)*`, "g");

export function MetricText({
  text,
  className,
  metricClassName = "text-accent",
}: {
  text: string;
  className?: string;
  metricClassName?: string;
}) {
  const parts: React.ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(METRIC)) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    parts.push(
      <span key={m.index} className={metricClassName}>
        {m[0]}
      </span>,
    );
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));

  return <span className={className}>{parts}</span>;
}
