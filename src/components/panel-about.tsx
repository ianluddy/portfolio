const tools = [
  { name: "Claude Code", href: "https://claude.ai/code" },
  { name: "Claude Design", href: "https://claude.ai/design" },
  { name: "Conductor", href: "https://conductor.build" },
];

const toolLink = "underline decoration-2 underline-offset-4 decoration-accent hover:text-accent transition-colors";

export function PanelAbout() {
  return (
    <div className="min-h-[calc(100svh-340px)] md:min-h-full px-6 pt-1 pb-10 md:px-14 md:pt-10 md:pb-14">
      {/* On mobile the tab row is the heading, so only the rule shows here */}
      <div className="border-b-2 border-foreground md:pb-4 mb-8">
        <h2 className="sr-only md:not-sr-only font-black text-[clamp(56px,9vw,140px)] leading-[0.85] tracking-[-0.055em]">
          About
        </h2>
      </div>

      <div className="grid gap-8 md:grid-cols-[5fr_7fr] md:gap-12">
        <p className="text-[clamp(28px,3.2vw,48px)] font-extrabold leading-none tracking-[-0.035em]">
          Full-stack engineer.
          <br />
          <span className="text-accent">AI-first</span> by default.
        </p>

        <div className="space-y-4 text-base leading-[1.6] max-w-[58ch]">
          <p>
            I&apos;m a full-stack engineer from Galway who&apos;s been coding since 2008. I build across the stack, from backend systems to the interfaces people use.
          </p>
          <p>
            These days I work AI-first. I use{" "}
            <a href={tools[0].href} className={toolLink}>{tools[0].name}</a>
            {" "}for engineering,{" "}
            <a href={tools[1].href} className={toolLink}>{tools[1].name}</a>
            {" "}for UI, and{" "}
            <a href={tools[2].href} className={toolLink}>{tools[2].name}</a>
            {" "}to orchestrate a fleet of agents in parallel across different tasks. Directing that work frees me to go deeper on architecture and on finding the right solution to the problem. That means thinking through tradeoffs, shaping the system, and making sure what ships is solid and maintainable.
          </p>
          <p>
            Outside work I&apos;m usually hanging out with the family, dialling in coffee, playing the banjo, or walking the dog.
          </p>

          <dl className="pt-4">
            {[
              ["Based", "Galway, Ireland"],
              ["Coding since", "2008"],
              ["Toolkit", tools.map((t) => t.name).join(" / ")],
            ].map(([k, v]) => (
              <div key={k} className="grid grid-cols-[120px_1fr] border-t border-foreground py-2.5 last:border-b">
                <dt className="label text-subtle pt-0.5">{k}</dt>
                <dd className="text-sm font-medium">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  );
}
