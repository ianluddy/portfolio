export default function LooksLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {/* eslint-disable-next-line @next/next/no-page-custom-font */}
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Archivo+Black&family=Inter+Tight:wght@400;500;700;800;900&family=Space+Grotesk:wght@400;500;700&family=IBM+Plex+Mono:wght@400;500;600&family=Architects+Daughter&display=swap"
      />
      {/* Scroll container: the root layout locks page scroll on desktop */}
      <div style={{ position: "fixed", inset: 0, overflow: "auto" }}>{children}</div>
    </>
  );
}
