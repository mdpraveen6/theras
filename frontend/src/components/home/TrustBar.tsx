import { Container } from "@/components/ui/Container";
import { Stagger, StaggerItem } from "@/components/ui/motion/Stagger";
import { cn } from "@/lib/utils";

const facts = [
  {
    label: "Focus",
    value: "AI-native digital systems",
  },
  {
    label: "Model",
    value: "Founder-led, direct access",
  },
  {
    label: "Delivery",
    value: "Focused builds in 2–4 weeks",
  },
  {
    label: "Based in",
    value: "Mumbai · working worldwide",
  },
];

const cellBorder = [
  "",
  "sm:border-l sm:border-line lg:border-l lg:border-line",
  "border-t border-line sm:border-t sm:border-line lg:border-l lg:border-line lg:border-t-0",
  "border-t border-line sm:border-l sm:border-line sm:border-t sm:border-line lg:border-l lg:border-line lg:border-t-0",
];

const cellPad = [
  "",
  "sm:pl-6 lg:pl-8",
  "lg:pl-8",
  "sm:pl-6 lg:pl-8",
];

export function TrustBar() {
  return (
    <section
      aria-label="The RAS at a glance"
      className="relative border-b border-line bg-background dark:border-white/10"
    >
      <Container>
        <Stagger stagger={0.08} className="grid sm:grid-cols-2 lg:grid-cols-4">
          {facts.map((fact, index) => (
            <StaggerItem
              key={fact.label}
              className={cn(
                "group relative py-7 sm:py-8 lg:py-9",
                cellBorder[index],
                cellPad[index],
              )}
            >
              <p className="flex items-center justify-between gap-3 text-[9px] font-semibold uppercase tracking-[0.24em] text-muted">
                <span className="flex items-center gap-2.5">
                  <span
                    className="h-1 w-1 bg-accent transition-transform duration-300 group-hover:rotate-45"
                    aria-hidden="true"
                  />
                  {fact.label}
                </span>
                <span className="tabular-nums tracking-[0.14em] text-muted/65">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </p>
              <p className="mt-3 max-w-[15rem] text-[20px] font-light leading-[1.2] tracking-[-0.025em] text-foreground transition-colors duration-300 group-hover:text-accent sm:text-[22px]">
                {fact.value}
              </p>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}
