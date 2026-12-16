import { ArrowUpRight, Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { WaveArt } from "@/components/ui/WaveArt";
import { Reveal } from "@/components/ui/Reveal";
import { SectionIntro } from "@/components/ui/motion/SectionIntro";
import { ScrollTrack } from "@/components/ui/motion/ScrollTrack";
import { Stagger, StaggerItem } from "@/components/ui/motion/Stagger";
import { processSteps } from "@/data/process";

const stages = [
  {
    ...processSteps[0],
    number: "01",
    title: "Conversation",
    tag: "30-minute call",
    output: "Outcome and fit",
  },
  {
    ...processSteps[4],
    number: "02",
    title: "Design",
    tag: "One review round",
    output: "Design direction",
  },
  {
    ...processSteps[5],
    number: "03",
    title: "Build",
    tag: "Weekly updates",
    output: "Working previews",
  },
  {
    ...processSteps[7],
    number: "04",
    title: "Launch",
    tag: "Handover included",
    output: "Live, documented build",
  },
];

const assurances = [
  "Scope agreed before work starts",
  "Weekly written updates and previews",
  "Code, content, and documentation handed over",
];

const bandPositions = [
  "object-[18%_30%]",
  "object-[82%_28%]",
  "object-[40%_70%]",
  "object-[70%_62%]",
];

export function HomeProcess() {
  return (
    <section
      id="process"
      className="relative isolate overflow-hidden border-b border-line bg-background py-24 sm:py-32 dark:border-white/10 dark:bg-[#0d0910]"
    >
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <SectionIntro
              eyebrow="How we work"
              title={
                <>
                  A clear path from first conversation to{" "}
                  <span className="italic text-accent dark:text-[#c4b5fd]">
                    launch.
                  </span>
                </>
              }
              description="No endless discovery. Four visible stages, an agreed scope, and momentum you can follow from the first call."
              titleClassName="text-[34px] leading-[1.02] tracking-[-0.045em] sm:text-[48px] lg:text-[58px]"
            />
          </div>
          <Reveal delay={0.12} className="shrink-0">
            <ButtonLink
              href="/process"
              variant="secondary"
              className="dark:border-white/25 dark:text-white"
            >
              The full nine-step process
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </Reveal>
        </div>

        <ScrollTrack className="mt-12 lg:mt-16">
          <Stagger as="ol" className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {stages.map((stage, index) => (
              <StaggerItem key={stage.number} as="li" className="h-full">
                <div className="group relative flex h-full flex-col overflow-hidden border border-line bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-accent/70 hover:shadow-[0_32px_70px_-50px_rgba(10,8,56,0.5)] dark:border-white/10 dark:bg-[#120d18] dark:hover:shadow-none">
                  {/* Slim wave-art band */}
                  <div className="relative h-24 overflow-hidden">
                    <WaveArt
                      variant="card"
                      sizes="(min-width: 1024px) 300px, (min-width: 640px) 50vw, 100vw"
                      className={`${bandPositions[index % bandPositions.length]} transition-transform duration-[1500ms] ease-out group-hover:scale-[1.08]`}
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,10,34,0.18)_0%,rgba(6,10,34,0.2)_45%,rgba(6,10,34,0.6)_100%)]"
                    />
                    <span className="absolute left-4 top-4 border border-white/25 bg-white/10 px-2 py-1 text-[8px] font-semibold uppercase tracking-[0.16em] text-white/90 backdrop-blur-md">
                      {stage.tag}
                    </span>
                    <span
                      aria-hidden="true"
                      className="absolute bottom-2 right-4 font-display text-[52px] font-light leading-none tracking-[-0.06em] text-white/90"
                    >
                      {stage.number}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <div className="flex items-center gap-2.5">
                      <span className="text-[10px] font-semibold tabular-nums tracking-[0.2em] text-accent dark:text-[#c4b5fd]">
                        {stage.number}
                      </span>
                      <span
                        aria-hidden="true"
                        className="h-px flex-1 bg-line transition-colors duration-300 group-hover:bg-accent/50 dark:bg-white/10"
                      />
                    </div>

                    <h3 className="mt-4 text-[24px] font-light leading-[1.1] tracking-[-0.03em] text-foreground transition-colors group-hover:text-accent dark:text-white dark:group-hover:text-[#c4b5fd]">
                      {stage.title}
                    </h3>
                    <p className="mt-2.5 text-[13px] leading-6 text-muted dark:text-white/55">
                      {stage.description}
                    </p>

                    <p className="mt-auto border-t border-line pt-5 text-[9px] font-semibold uppercase tracking-[0.18em] text-muted dark:border-white/10 dark:text-white/45">
                      You get
                      <span className="mt-1.5 block text-[13px] font-medium normal-case tracking-normal text-foreground dark:text-white/90">
                        {stage.output}
                      </span>
                    </p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </ScrollTrack>

        <div className="mt-10 grid gap-3 border-t border-line pt-6 sm:grid-cols-3 sm:gap-6 dark:border-white/10">
          {assurances.map((item) => (
            <p
              key={item}
              className="flex items-start gap-2.5 text-[12px] leading-5 text-muted dark:text-white/55"
            >
              <Check
                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent dark:text-[#c4b5fd]"
                aria-hidden="true"
              />
              {item}
            </p>
          ))}
        </div>
      </Container>
    </section>
  );
}
