import Image from "next/image";
import { ArrowUpRight, Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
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

/**
 * Stage imagery via Unsplash (free Unsplash License):
 * - Conversation: photo-1573497620053-ea5300f94f21
 * - Design: photo-1586717791821-3f44a563fa4c
 * - Build: photo-1498050108023-c5249f4df085
 * - Launch: photo-1457364887197-9150188c107b
 */
const stageImages = [
  {
    src: "/images/process/conversation.webp",
    alt: "Two people in conversation across a table during a discovery call",
    position: "50% 38%",
  },
  {
    src: "/images/process/design.webp",
    alt: "Designer sketching interface wireframes on a tablet",
    position: "50% 55%",
  },
  {
    src: "/images/process/build.webp",
    alt: "Laptop showing code on a bright studio desk",
    position: "50% 52%",
  },
  {
    src: "/images/process/launch.webp",
    alt: "Rocket arcing into the evening sky at launch",
    position: "55% 55%",
  },
];

const assurances = [
  "Scope agreed before work starts",
  "Weekly written updates and previews",
  "Code, content, and documentation handed over",
];

export function HomeProcess() {
  return (
    <section
      id="process"
      className="relative isolate overflow-hidden border-b border-line bg-background py-24 sm:py-32 dark:border-line dark:bg-background"
    >
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.24em] text-accent dark:text-accent-bright">
              <span
                className="h-px w-6 bg-accent dark:bg-accent-bright"
                aria-hidden="true"
              />
              How we work
            </p>
            <h2 className="mt-5 text-[34px] font-light leading-[1.02] tracking-[-0.045em] text-foreground sm:text-[48px] lg:text-[58px] dark:text-white">
              A clear path from first conversation to{" "}
              <span className="italic text-accent">
                launch.
              </span>
            </h2>
            <p className="mt-5 max-w-xl text-[15px] leading-7 text-muted sm:text-base dark:text-white/60">
              No endless discovery. Four visible stages, an agreed scope, and
              momentum you can follow from the first call.
            </p>
          </div>
          <ButtonLink
            href="/process"
            variant="secondary"
            className="shrink-0 dark:border-white/25 dark:text-white"
          >
            The full nine-step process
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </ButtonLink>
        </div>

        <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {stages.map((stage, index) => {
            const image = stageImages[index] ?? stageImages[0];

            return (
              <li
                key={stage.number}
                className="group relative flex flex-col overflow-hidden border border-line bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-accent/70 hover:shadow-[0_32px_70px_-50px_rgba(10,8,56,0.5)] dark:border-line dark:bg-surface dark:hover:shadow-none"
              >
                {/* Stage image */}
                <div className="relative h-36 overflow-hidden bg-[#0b1026] sm:h-40">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(min-width: 1024px) 300px, (min-width: 640px) 50vw, 100vw"
                    style={{ objectPosition: image.position }}
                    className="object-cover transition-transform duration-[1500ms] ease-out group-hover:scale-[1.08]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,10,34,0.46)_0%,rgba(6,10,34,0.08)_34%,transparent_52%,rgba(6,10,34,0.2)_70%,rgba(6,10,34,0.68)_100%)]"
                  />
                  <span className="absolute left-4 top-3.5 border border-white/25 bg-[#0a0824]/60 px-2 py-1 text-[8px] font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-md">
                    {stage.tag}
                  </span>
                  <span
                    aria-hidden="true"
                    className="absolute bottom-2 right-4 font-display text-[46px] font-light leading-none tracking-[-0.06em] text-white/95 [text-shadow:0_2px_18px_rgba(6,10,34,0.55)] sm:text-[50px]"
                  >
                    {stage.number}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <div className="flex items-center gap-2.5">
                    <span className="text-[10px] font-semibold tabular-nums tracking-[0.2em] text-accent dark:text-accent-bright">
                      {stage.number}
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-px flex-1 bg-line transition-colors duration-300 group-hover:bg-accent/50 dark:bg-white/10"
                    />
                  </div>

                  <h3 className="mt-4 text-[24px] font-light leading-[1.1] tracking-[-0.03em] text-foreground transition-colors group-hover:text-accent dark:text-white dark:group-hover:text-accent-bright">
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
              </li>
            );
          })}
        </ol>

        <div className="mt-10 grid gap-3 border-t border-line pt-6 sm:grid-cols-3 sm:gap-6 dark:border-white/10">
          {assurances.map((item) => (
            <p
              key={item}
              className="flex items-start gap-2.5 text-[12px] leading-5 text-muted dark:text-white/55"
            >
              <Check
                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent dark:text-accent-bright"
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
