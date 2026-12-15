import type { ProcessStep } from "@/types";

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Initial consultation",
    description:
      "A short, focused conversation about your business, goals, and what is not working today. We listen before proposing anything.",
    customerProvides:
      "Your goals, current website (if any), audience, and any constraints.",
    companyDelivers:
      "A clear view of what a good outcome looks like and whether we are the right fit.",
    communication: "30-minute call or WhatsApp conversation.",
  },
  {
    number: "02",
    title: "Requirement analysis",
    description:
      "We map the pages, features, integrations, content, and decision-makers involved so nothing important is assumed.",
    customerProvides:
      "Access to existing content, brand assets, tools, and examples you like.",
    companyDelivers:
      "A requirements summary and a list of open questions.",
    communication: "Shared document plus a follow-up call.",
  },
  {
    number: "03",
    title: "Project planning",
    description:
      "Scope is broken into milestones with realistic timelines and clear ownership on both sides.",
    customerProvides:
      "Availability for reviews and a single point of contact.",
    companyDelivers:
      "Project plan, milestone dates, and review schedule.",
    communication: "Written plan shared before work starts.",
  },
  {
    number: "04",
    title: "Scope and proposal",
    description:
      "You receive a transparent proposal covering deliverables, timeline, and cost — no hidden extras or vague retainers.",
    customerProvides:
      "Sign-off on scope and any adjustments.",
    companyDelivers:
      "A proposal you can compare and question before committing.",
    communication: "Proposal document and a walkthrough if needed.",
  },
  {
    number: "05",
    title: "Design",
    description:
      "We design the structure and visual system around your goals, then refine it with your feedback before development.",
    customerProvides:
      "Feedback at agreed review points; content and brand inputs.",
    companyDelivers:
      "Page designs and a reusable component direction.",
    communication: "Annotated design previews with one review round.",
  },
  {
    number: "06",
    title: "Development",
    description:
      "The site is built in milestones on a production-like environment, with performance and accessibility treated as requirements, not clean-up tasks.",
    customerProvides:
      "Timely content and integration access.",
    companyDelivers:
      "Working builds for review, with progress updates each week.",
    communication: "Weekly written updates and preview links.",
  },
  {
    number: "07",
    title: "Quality testing",
    description:
      "We test the build across devices and browsers, check forms and integrations, and run accessibility and performance passes.",
    customerProvides:
      "Feedback on the preview and sign-off on content.",
    companyDelivers:
      "A tested build with known issues resolved or documented.",
    communication: "Test checklist and a review link.",
  },
  {
    number: "08",
    title: "Deployment",
    description:
      "The site goes live with the right environment variables, domain, analytics, and backup settings in place.",
    customerProvides:
      "Domain and account access, final approvals.",
    companyDelivers:
      "A live, monitored deployment and a launch summary.",
    communication: "Launch checklist and confirmation.",
  },
  {
    number: "09",
    title: "Maintenance and support",
    description:
      "After launch, we stay available for fixes, updates, and improvements — or hand over cleanly so your team can manage it.",
    customerProvides:
      "A support contact and priorities.",
    companyDelivers:
      "Optional care plan, documentation, and a clear support channel.",
    communication: "Agreed response expectations and monthly summaries.",
  },
];

export const homeProcessSteps = processSteps.slice(0, 4);
