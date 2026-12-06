export function PanelAbout() {
  return (
    <div className="min-h-[calc(100svh-210px)] md:h-full flex flex-col justify-start p-8 md:p-16 gap-6">
      <div className="space-y-4 text-sm leading-loose text-muted max-w-lg">
        <p className="text-sm leading-loose text-muted max-w-lg">
          I&apos;m a full-stack engineer from Galway who&apos;s been coding since 2008. I build across the stack, from backend systems to the interfaces people use.
        </p>

        <p className="text-sm leading-loose text-muted">
          These days I work AI-first. I use{" "}
          <a href="https://claude.ai/code" className="text-accent underline underline-offset-4 hover:text-foreground transition-colors">
            Claude Code
          </a>
          {" "}for engineering,{" "}
          <a href="https://claude.ai/design" className="text-accent underline underline-offset-4 hover:text-foreground transition-colors">
            Claude Design
          </a>
          {" "}for UI, and{" "}
          <a href="https://conductor.build" className="text-accent underline underline-offset-4 hover:text-foreground transition-colors">
            Conductor
          </a>
          {" "}to orchestrate a fleet of agents in parallel across different tasks. Directing that work frees me to go deeper on architecture and on finding the right solution to the problem. That means thinking through tradeoffs, shaping the system, and making sure what ships is solid and maintainable.
        </p>

        <p className="text-sm leading-loose text-muted">
          Outside work I&apos;m usually hanging out with the family, dialling in coffee, playing the banjo, or walking the dog.
        </p>
      </div>
    </div>
  );
}
