import { ScrambleParagraph } from "@/components/scramble-paragraph";

export function PanelAbout() {
  return (
    <div className="min-h-[calc(100svh-210px)] md:h-full flex flex-col justify-start p-8 md:p-16 gap-6">
      <div className="space-y-4 text-sm leading-loose text-muted max-w-lg">
        <ScrambleParagraph
          text="I'm a full-stack engineer from Galway who's been coding since 2008. I build across the stack, from backend systems to the interfaces people use."
          delay={200}
          duration={1500}
          className="text-sm leading-loose text-muted max-w-lg"
        >
          I'm a full-stack engineer from Galway who's been coding since 2008. I build across the stack, from backend systems to the interfaces people use.
        </ScrambleParagraph>

        <ScrambleParagraph
          text="These days I work AI-first. I use Claude Code for engineering, Claude Design for UI, and Conductor to orchestrate a fleet of agents in parallel across different tasks. Directing that work frees me to go deeper on architecture and on finding the right solution to the problem. That means thinking through tradeoffs, shaping the system, and making sure what ships is solid and maintainable."
          delay={500}
          duration={1750}
          className="text-sm leading-loose text-muted"
        >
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
        </ScrambleParagraph>

        <ScrambleParagraph
          text="Outside work I'm usually hanging out with the family, dialling in coffee, playing the banjo, or walking the dog."
          delay={1100}
          duration={1100}
          className="text-sm leading-loose text-muted"
        >
          Outside work I'm usually hanging out with the family, dialling in coffee, playing the banjo, or walking the dog.
        </ScrambleParagraph>
      </div>
    </div>
  );
}
