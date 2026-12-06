const links = [
  { label: "Email", text: "ianluddy@gmail.com", href: "mailto:ianluddy@gmail.com" },
  { label: "GitHub", text: "github.com/ianluddy", href: "https://github.com/ianluddy" },
  { label: "LinkedIn", text: "linkedin.com/in/ianluddy", href: "https://ie.linkedin.com/in/ianluddy" },
];

export function PanelHome() {
  return (
    <div className="min-h-[calc(100svh-340px)] md:min-h-full flex flex-col px-6 pt-6 pb-10 md:px-14 md:pt-10 md:pb-14">
      <div className="label flex justify-between gap-4 pb-2.5 rule rule-b [--rule:2px]">
        <span>Software Engineer</span>
        <span className="hidden sm:inline">Since 2008</span>
        <span>Galway, Ireland</span>
      </div>

      <h1 className="font-black text-[clamp(84px,15vw,230px)] leading-[0.82] tracking-[-0.045em] mt-7 mb-10 -ml-[0.04em]">
        <span className="reveal-line" style={{ "--d": "150ms" } as React.CSSProperties}>
          <span>Ian</span>
        </span>
        <span className="reveal-line" style={{ "--d": "300ms" } as React.CSSProperties}>
          <span>
            Luddy
            <span className="dot-drop text-accent" style={{ "--d": "1000ms" } as React.CSSProperties}>.</span>
          </span>
        </span>
      </h1>

      <div className="mt-auto grid gap-8 pt-5 md:grid-cols-[5fr_7fr] md:gap-12 rule rule-t [--rule:2px] [--d:450ms]">
        <p className="rise [--d:650ms] text-[clamp(24px,2.4vw,34px)] font-medium leading-[1.1] tracking-[-0.02em] max-w-[22ch]">
          Web engineering for products used by millions — Salesforce, Fin, Intercom, Zendesk.
        </p>

        <dl>
          <div className="rise rule rule-b rule-md [--d:750ms] md:grid md:grid-cols-[110px_1fr] py-1.5 md:py-2.5">
            <dt className="sr-only md:not-sr-only label text-subtle pt-0.5">Status</dt>
            <dd className="text-sm font-medium">
              <span className="inline-block w-2 h-2 rounded-full bg-accent mr-2 align-middle" />
              Available for contract work
            </dd>
          </div>
          {links.map(({ label, text, href }, i) => (
            <div
              key={label}
              className="rise rule rule-b rule-md md:grid md:grid-cols-[110px_1fr] py-1.5 md:py-2.5"
              style={{ "--d": `${830 + i * 80}ms` } as React.CSSProperties}
            >
              <dt className="sr-only md:not-sr-only label text-subtle pt-0.5">{label}</dt>
              <dd className="text-sm font-medium">
                <a
                  href={href}
                  {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="hover:text-accent transition-colors"
                >
                  {text} <span aria-hidden>↗&#xFE0E;</span>
                </a>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
