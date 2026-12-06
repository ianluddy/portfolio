import Link from "next/link";

const looks = [
  { href: "/looks/swiss", name: "Swiss / Brutalist", note: "Off-white paper, giant black grotesk, one red accent, hard rules." },
  { href: "/looks/neo", name: "Neo-brutalism", note: "Bright flat colour blocks, thick outlines, offset shadows, playful." },
  { href: "/looks/blueprint", name: "Blueprint", note: "Technical drawing: grid paper, dimension lines, title blocks, pencil notes." },
];

export default function LooksIndex() {
  return (
    <main style={{ padding: "64px 32px", maxWidth: 720, margin: "0 auto", fontFamily: "system-ui, sans-serif", color: "#fff" }}>
      <h1 style={{ fontSize: 28, fontWeight: 600, marginBottom: 8 }}>Look &amp; feel mock-ups</h1>
      <p style={{ color: "#999", marginBottom: 40 }}>Same content and accordion behaviour, three different styles.</p>
      <ul style={{ listStyle: "none", padding: 0, display: "grid", gap: 16 }}>
        {looks.map((l) => (
          <li key={l.href}>
            <Link href={l.href} style={{ display: "block", padding: 20, border: "1px solid #333", borderRadius: 10, color: "inherit", textDecoration: "none" }}>
              <strong style={{ fontSize: 18 }}>{l.name} →</strong>
              <p style={{ color: "#aaa", margin: "6px 0 0" }}>{l.note}</p>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
