import type { Project } from "@/types";

export const projects: Project[] = [
  {
    slug: "theras-flagship",
    name: "The RAS — Flagship Website",
    category: "Websites",
    type: "In-house",
    status: "New build in development",
    year: "2026",
    visual: "agency",
    tagline: "The site you are on.",
    summary:
      "A conversion-led rebuild of our own agency website — proof of the standard we bring to client work, not a template.",
    description:
      "The previous site explained what The RAS did. This rebuild makes the AI-first positioning unmistakable: a clearer story, a stronger design system, service-specific journeys, and a structure that can grow as the studio does. It is built with the same stack and care we propose to clients.",
    challenge:
      "The studio needed a digital flagship that could communicate a genuinely differentiated offer — websites with AI built in — without relying on unverified claims or generic agency language. The existing front end also needed a scalable content architecture for services, projects, and insights.",
    approach: [
      "Rewrote the story around the core promise: websites that capture, qualify, and convert.",
      "Designed a dark-first visual identity with one consistent accent system and a light theme.",
      "Built every page on reusable data-driven components and structured content.",
      "Created clear, repeated paths to enquire, book a call, or start a conversation.",
    ],
    build: [
      "Next.js App Router with TypeScript and Tailwind CSS",
      "Reusable design system: buttons, cards, accordions, timelines, and layouts",
      "Data-backed services, portfolio, industries, and insights pages",
      "Accessible navigation, focus states, and reduced-motion support",
      "Per-page metadata, Open Graph images, sitemap, robots, and JSON-LD",
    ],
    highlights: [
      "A complete design system built from tokens",
      "Routed, SEO-ready service and insight content",
      "Accessible interactions that respect reduced motion",
      "A foundation ready for the AI and CRM layer",
    ],
    tech: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "Lucide",
      "Vercel",
    ],
    services: [
      "web-design-development",
      "seo-performance",
      "maintenance-support",
    ],
    featured: true,
  },
  {
    slug: "aurora-commerce",
    name: "Aurora — Commerce Concept",
    category: "E-commerce",
    type: "Concept",
    status: "Capability showcase",
    year: "2026",
    visual: "commerce",
    tagline: "A storefront that answers back.",
    summary:
      "A storefront concept exploring how AI product support and a calmer checkout can reduce friction for small retail brands.",
    description:
      "Aurora is a self-initiated concept, not a client project. It imagines a premium home-and-lifestyle store where shoppers can ask questions in plain language, get product guidance instantly, and move through checkout without noise. The point is to demonstrate the e-commerce experience we can design and build.",
    challenge:
      "Small stores often lose sales because product questions go unanswered and checkout feels like a chore. The concept brief was to design a storefront that feels trustworthy, explains products clearly, and keeps support within reach at every step.",
    approach: [
      "Mapped the journey from product discovery to post-purchase support.",
      "Designed a restrained, editorial storefront with strong product photography placeholders.",
      "Placed an AI shopping assistant where hesitation happens: product detail and checkout.",
      "Designed cart-recovery and follow-up touchpoints as part of the system.",
    ],
    build: [
      "Reusable product, collection, and cart components",
      "AI assistant interface for product and policy questions",
      "Checkout-ready component architecture",
      "Mobile-first layout and accessible controls",
    ],
    highlights: [
      "Demonstrates a complete storefront UI system",
      "Shows how AI support fits into commerce journeys",
      "Prioritises clarity over visual clutter",
      "Built as a concept, ready to adapt for a real catalogue",
    ],
    tech: ["Next.js", "React", "Tailwind CSS", "Node.js", "AI APIs"],
    services: ["ecommerce-solutions", "ai-chatbots-automation"],
    featured: true,
  },
  {
    slug: "clinicflow",
    name: "ClinicFlow — Booking Concept",
    category: "AI Solutions",
    type: "Concept",
    status: "Capability showcase",
    year: "2026",
    visual: "clinic",
    tagline: "A front desk that never closes.",
    summary:
      "An AI receptionist concept for clinics: answer common questions, qualify enquiries, and book appointments without a phone queue.",
    description:
      "ClinicFlow is a self-initiated concept, not a client project. It explores how a healthcare practice could use an AI agent to handle routine enquiries and protect staff time, while making it easy for patients to book the right appointment.",
    challenge:
      "Clinic teams spend much of the day repeating the same information and managing appointment requests. After hours, those enquiries wait. The concept needed to feel calm and trustworthy while automating the repetitive first line of contact.",
    approach: [
      "Designed a clear, reassuring booking journey for patients.",
      "Built a knowledge flow for services, hours, pricing, and preparation questions.",
      "Added qualification logic for appointment type and urgency.",
      "Designed a staff view for reviewing and managing bookings.",
    ],
    build: [
      "Conversational AI interface and booking flow",
      "Calendar and confirmation states",
      "Staff dashboard concept",
      "Accessible, mobile-first layout",
    ],
    highlights: [
      "Shows a practical AI receptionist experience",
      "Balances automation with human escalation",
      "Keeps the visual language calm and clinical",
      "A concept ready to adapt to a real practice",
    ],
    tech: ["Next.js", "React", "AI APIs", "Calendar APIs", "Tailwind CSS"],
    services: ["ai-chatbots-automation", "web-design-development"],
    featured: true,
  },
  {
    slug: "northstar-saas-lead-engine",
    name: "Northstar — SaaS Lead Engine",
    category: "Web Apps",
    type: "Concept",
    status: "Capability showcase",
    year: "2026",
    visual: "saas",
    tagline: "From anonymous visit to booked demo.",
    summary:
      "A SaaS marketing site and lead-qualification concept built around demo bookings, clean data, and a useful admin view.",
    description:
      "Northstar is a self-initiated concept, not a client project. It imagines a B2B SaaS product site where the marketing journey and the internal follow-up view are designed together, so sales sees the same context the visitor shared.",
    challenge:
      "SaaS teams often treat the website and CRM as separate worlds. Leads arrive with little context, and follow-up starts from scratch. This concept explores a tighter loop between the public site, qualification, and the internal pipeline.",
    approach: [
      "Mapped the demo-request journey and the data sales actually needs.",
      "Designed a focused marketing site with proof-oriented sections.",
      "Built lead qualification into the request flow.",
      "Designed an internal leads dashboard with status and notes.",
    ],
    build: [
      "Marketing site and demo-request components",
      "Lead capture and qualification interface",
      "Admin dashboard concept with filters",
      "Data model for leads, status, and activity",
    ],
    highlights: [
      "Connects the website to the sales workflow",
      "Shows a reusable admin and dashboard system",
      "Focuses on qualification context, not lead volume",
      "A concept ready to adapt to a real SaaS product",
    ],
    tech: ["Next.js", "Node.js", "MongoDB", "REST APIs", "Tailwind CSS"],
    services: ["custom-web-applications", "ai-chatbots-automation"],
    featured: false,
  },
];

export const projectCategories = [
  "All",
  "Websites",
  "AI Solutions",
  "E-commerce",
  "Web Apps",
] as const;

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function getFeaturedProjects() {
  return projects.filter((project) => project.featured).slice(0, 3);
}
