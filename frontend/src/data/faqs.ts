import type { FAQ } from "@/types";

export const faqs: FAQ[] = [
  {
    question: "What does The RAS actually build?",
    answer:
      "The RAS designs and builds AI-powered websites, lead-capture and automation systems, e-commerce experiences, custom web applications, and the support layer that keeps them running. Every project is custom-built; we do not resell page-builder templates.",
  },
  {
    question: "How much does a project cost?",
    answer:
      "Every project is quoted from scope, so we do not publish made-up fixed prices. After a short discovery call we share a clear proposal covering deliverables, timeline, and cost. We offer Starter, Growth, and fully custom engagements depending on what you need.",
  },
  {
    question: "How long does development take?",
    answer:
      "Focused marketing websites typically ship in 2–4 weeks. E-commerce builds usually take 3–6 weeks, and custom applications are scoped in phases from 4–8 weeks depending on complexity. You get a real timeline in your proposal.",
  },
  {
    question: "What technologies do you use?",
    answer:
      "Our core stack is Next.js, React, TypeScript, Tailwind CSS, Node.js, Express.js, MongoDB, and REST APIs, with AI integrations where they solve a real problem. The stack is chosen to fit the project, not for its own sake.",
  },
  {
    question: "Do you work with clients outside India?",
    answer:
      "Yes. The RAS is based in Mumbai, India, and works with clients worldwide. Communication is async-friendly, with calls scheduled to overlap with your time zone.",
  },
  {
    question: "What happens after launch?",
    answer:
      "You receive the production build, documentation, and a handover walkthrough. We offer optional maintenance and support plans for updates, content changes, monitoring, and improvements after launch.",
  },
  {
    question: "Who owns the website and source code?",
    answer:
      "You do. Code, content, and project accounts are handed over as agreed in your proposal. The RAS does not use lock-in contracts, and the specific intellectual-property terms are confirmed before work begins.",
  },
  {
    question: "Can you add AI to my existing website?",
    answer:
      "Often, yes. We assess your current stack, content, and integrations first. If a safe, useful AI layer can be added without a rebuild, we propose that before suggesting a full replacement.",
  },
];

export const homepageFaqs = faqs.slice(0, 6);
