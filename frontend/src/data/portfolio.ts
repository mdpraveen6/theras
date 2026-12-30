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
    image: "/images/industries/theras-website.webp",
    imageAlt:
      "The RAS website homepage, an AI-native technology studio site with bold editorial typography",
    liveUrl: "https://theras-flame.vercel.app/",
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
    slug: "ai-restaurant-manager",
    name: "AI Restaurant Manager",
    category: "Web Apps",
    type: "Concept",
    status: "Live demo",
    year: "2026",
    visual: "restaurant",
    image: "/images/industries/restaurant-os.webp",
    imageAlt:
      "Restaurant OS command centre dashboard showing live sales, orders and kitchen metrics",
    liveUrl: "https://ai-restaurant-iota.vercel.app/",
    tagline: "Run the whole shift from one screen.",
    summary:
      "A restaurant command centre that brings POS, kitchen, inventory, staff, and daily reporting into one live operational view.",
    description:
      "AI Restaurant Manager is a self-initiated live demo, not a client project. It brings the daily operating picture of a restaurant — sales, orders, kitchen flow, stock, staffing, and reporting — into one command centre, so owners and managers can act on what is happening during service instead of piecing it together afterwards.",
    challenge:
      "Restaurant teams often work across separate systems for billing, kitchen tickets, stock, and staff updates. During a busy service, that fragmentation makes it hard to see what is selling, what is delayed, and what needs attention before the next shift.",
    approach: [
      "Mapped the operating rhythm of a restaurant from order intake through kitchen and end-of-day review.",
      "Designed one command centre around live sales, active orders, and kitchen status.",
      "Brought inventory, staffing, and daily reporting into the same operational view.",
      "Kept the interface calm and scannable for use during a live service.",
    ],
    build: [
      "Live operations dashboard for sales, orders, and kitchen metrics",
      "Menu, inventory, and staff management views",
      "Daily reporting and performance summaries",
      "Responsive interface built for fast scanning on the floor",
    ],
    highlights: [
      "Shows how an AI-assisted operations layer can sit over everyday restaurant tools",
      "Turns separate restaurant data into one live operational picture",
      "Prioritises clarity during busy service over dashboard clutter",
      "Available to open now as a working live demo",
    ],
    tech: ["Next.js", "React", "Tailwind CSS", "Node.js", "AI APIs"],
    services: [
      "custom-web-applications",
      "ai-chatbots-automation",
      "web-design-development",
    ],
    featured: true,
  },
  {
    slug: "aarogya-clinic",
    name: "Aarogya Clinic",
    category: "Websites",
    type: "In-house",
    status: "Live site",
    year: "2026",
    visual: "clinic",
    image: "/images/industries/aarogya-clinic.webp",
    imageAlt:
      "Aarogya Multispeciality Clinic website homepage with online doctor appointment booking",
    liveUrl: "https://clinic-website-umber.vercel.app/",
    tagline: "A calmer front door to care.",
    summary:
      "A calm, accessible clinic website with online appointment booking, doctor profiles, and clear department information.",
    description:
      "Aarogya Clinic is a live multispeciality clinic website built around a patient's first visit. It makes departments, doctors, and appointment options easy to understand on any device, giving the practice a clear and trustworthy front door online.",
    challenge:
      "Patients usually arrive at a clinic website with practical questions: which department should I choose, who will I see, and how do I book? The site needed to answer those quickly while keeping the tone calm and accessible.",
    approach: [
      "Organised departments, doctors, and patient information around the questions people ask before booking.",
      "Designed a clear appointment path with a small number of focused steps.",
      "Made doctor profiles and department details easy to scan on mobile.",
      "Kept the visual language calm and clinical without feeling cold.",
    ],
    build: [
      "Online appointment booking flow",
      "Doctor profiles and department information",
      "Clear patient information and contact paths",
      "Accessible, mobile-first layout",
    ],
    highlights: [
      "A live clinic website with booking built in",
      "Clear department and doctor information at a glance",
      "Calm, accessible interface for patients on any device",
      "A practical foundation for AI reception and reminders",
    ],
    tech: ["Next.js", "React", "Tailwind CSS", "TypeScript"],
    services: ["web-design-development", "seo-performance"],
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
    featured: false,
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
  "Web Apps",
] as const;

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function getFeaturedProjects() {
  return projects.filter((project) => project.featured).slice(0, 3);
}
