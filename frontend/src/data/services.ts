import type { Service } from "@/types";

export const services: Service[] = [
  {
    slug: "web-design-development",
    name: "Web Design & Development",
    shortName: "Websites",
    icon: "globe",
    tagline: "Premium websites built to convert.",
    summary:
      "Custom-designed, high-performance websites that make your business look credible and turn visitors into enquiries.",
    description:
      "Your website is often the first impression of your business. We design and build custom sites around one job: helping the right visitor take the next step. That means clear positioning, intentional page structure, fast load times, and a design system that feels like your brand — not a template.",
    problems: [
      "The current site looks dated or generic and undersells the business.",
      "Visitors browse but rarely enquire, book, or buy.",
      "Pages are slow, hard to update, or break on mobile.",
      "The message is unclear within the first few seconds.",
    ],
    included: [
      "Positioning and page-structure workshop",
      "Custom UI/UX design across key breakpoints",
      "Next.js or React front-end build",
      "Content-friendly CMS or structured content setup",
      "Conversion-focused CTAs and enquiry flows",
      "Core Web Vitals, accessibility, and SEO foundations",
      "Analytics-ready event structure",
    ],
    capabilities: [
      "Marketing sites and landing pages",
      "Founder and personal brand sites",
      "Service-business and studio websites",
      "Design systems and reusable components",
      "Motion and interaction design",
      "Headless CMS integrations",
    ],
    deliverables: [
      "Approved page designs",
      "Production-ready responsive build",
      "CMS or content editing setup",
      "SEO metadata and sitemap",
      "Handover documentation",
      "Post-launch support window",
    ],
    tech: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "Headless CMS",
      "Vercel",
    ],
    timeline:
      "Most focused marketing sites ship in 2–4 weeks. Larger content structures may take longer.",
    idealFor:
      "Founders, coaches, consultants, and service businesses that need a website to win trust and generate enquiries.",
    faqs: [
      {
        question: "Do you write the content too?",
        answer:
          "We can structure and refine your existing content, and we help shape the messaging during the planning phase. Full copywriting can be scoped separately so the words match the design.",
      },
      {
        question: "Can I update the website myself?",
        answer:
          "Yes. Where a CMS is included, we set up editable content areas and walk you through publishing. For code-first builds, we document how content lives in the project.",
      },
      {
        question: "Will the website work on mobile?",
        answer:
          "Every build is designed mobile-first and tested across phones, tablets, laptops, and large displays — not just shrunk down from desktop.",
      },
    ],
    relatedProjects: [
      "theras-flagship",
      "ai-restaurant-manager",
      "aarogya-clinic",
    ],
  },
  {
    slug: "ai-chatbots-automation",
    name: "AI Chatbots & Automation",
    shortName: "AI Automation",
    icon: "bot",
    tagline: "A salesperson that never sleeps.",
    summary:
      "Custom AI agents that answer questions, qualify leads, book appointments, and hand off to your CRM automatically.",
    description:
      "Most websites wait passively for a visitor to fill in a form. We add an AI layer that starts the conversation, answers common questions in your brand voice, qualifies the enquiry, and routes the good ones to you or your calendar. The goal is simple: fewer missed opportunities and less repetitive admin.",
    problems: [
      "Enquiries arrive after hours and go cold before you reply.",
      "The same questions are answered manually every day.",
      "Leads are unqualified, so sales calls are wasted.",
      "Follow-up depends on someone remembering to do it.",
    ],
    included: [
      "AI agent script and conversation design",
      "Knowledge base built from your services and FAQs",
      "Lead qualification logic and budget/timeline questions",
      "Appointment booking integration",
      "CRM handoff (HubSpot, Notion, or your existing tools)",
      "Email and notification automation",
      "Conversation logs and a simple admin view",
    ],
    capabilities: [
      "Website AI concierge and sales agents",
      "FAQ and support assistants",
      "Lead capture and qualification flows",
      "Appointment booking automation",
      "CRM and email follow-up sequences",
      "Internal workflow automation",
    ],
    deliverables: [
      "Configured AI agent ready to embed",
      "Documented knowledge base",
      "Booking and CRM connections",
      "Test conversation scenarios",
      "Handover guide",
      "Monitoring and tuning window",
    ],
    tech: [
      "AI / LLM APIs",
      "Node.js",
      "REST APIs",
      "HubSpot",
      "Notion",
      "Cal.com",
      "Email automation",
    ],
    timeline:
      "A focused agent with one or two integrations typically takes 1–3 weeks.",
    idealFor:
      "Businesses that receive repeat questions, lose leads outside working hours, or want to automate booking and follow-up.",
    faqs: [
      {
        question: "Will the AI make things up?",
        answer:
          "We constrain the agent to an approved knowledge base and design fallbacks for anything it cannot answer. You review the scenarios before launch.",
      },
      {
        question: "Can it book calls directly?",
        answer:
          "Yes. Where a booking tool is connected, the agent can qualify the visitor and hand them to a calendar or send a booking link.",
      },
      {
        question: "Does it replace my team?",
        answer:
          "No. It handles repetitive first-line conversations and routing, then hands qualified leads to a human. Your team keeps the important conversations.",
      },
    ],
    relatedProjects: ["clinicflow", "northstar-saas-lead-engine"],
  },
  {
    slug: "ecommerce-solutions",
    name: "E-commerce Solutions",
    shortName: "E-commerce",
    icon: "shopping-bag",
    tagline: "Storefronts that turn browsers into buyers.",
    summary:
      "Fast, well-designed online stores with AI product support and checkout flows built to reduce friction.",
    description:
      "An online store is part shopfront, part operations system. We design the customer journey first — product discovery, trust signals, checkout, and post-purchase support — then build the store on a foundation that can grow with your catalogue.",
    problems: [
      "Shoppers leave because product questions go unanswered.",
      "Slow or confusing checkout causes abandoned carts.",
      "The catalogue is hard to manage as the store grows.",
      "The store feels generic and does not reflect the brand.",
    ],
    included: [
      "Store strategy and customer journey mapping",
      "Custom storefront design",
      "Product catalogue and collections",
      "Checkout-ready architecture",
      "AI product and order FAQs",
      "Cart recovery and follow-up automation",
      "Analytics and conversion tracking",
    ],
    capabilities: [
      "Custom storefronts",
      "Product catalogue design",
      "Checkout flow optimisation",
      "AI shopping assistants",
      "Cart recovery automation",
      "Order support integrations",
    ],
    deliverables: [
      "Store design and component system",
      "Responsive storefront build",
      "Product management setup",
      "Payment and delivery integration plan",
      "AI support flows",
      "Launch checklist and handover",
    ],
    tech: [
      "Next.js",
      "React",
      "Node.js",
      "MongoDB",
      "Payment APIs",
      "AI integrations",
      "Analytics",
    ],
    timeline:
      "A focused storefront typically takes 3–6 weeks depending on catalogue size and integrations.",
    idealFor:
      "Retail and product businesses that want a storefront that feels premium, loads fast, and handles customer questions.",
    faqs: [
      {
        question: "Which payment providers do you integrate?",
        answer:
          "We propose a payment stack based on your market, currency, and business requirements. Integration is confirmed during scoping rather than assumed.",
      },
      {
        question: "Can you migrate my existing store?",
        answer:
          "Yes, where the platform allows it. We plan the catalogue, order, and content migration before the build begins.",
      },
      {
        question: "Can the AI help with orders?",
        answer:
          "The agent can answer product and policy questions, and route order-specific requests to your team or support tooling.",
      },
    ],
    relatedProjects: [],
  },
  {
    slug: "seo-performance",
    name: "SEO & Performance",
    shortName: "SEO & Speed",
    icon: "gauge",
    tagline: "Get found. Load fast. Look sharp.",
    summary:
      "Technical SEO, Core Web Vitals, and clean architecture that help search engines understand and rank your site.",
    description:
      "Good design means little if nobody finds it. We clean up the technical foundations — metadata, structure, internal links, image handling, performance — so every page is easy to crawl, quick to load, and ready to compete in search.",
    problems: [
      "The site is invisible for the searches that matter.",
      "Pages load slowly, especially on mobile.",
      "Metadata and headings are inconsistent or missing.",
      "Layout shifts hurt the reading experience and Core Web Vitals.",
    ],
    included: [
      "Technical SEO audit",
      "Metadata and structured data implementation",
      "Semantic heading and internal-link review",
      "Core Web Vitals optimisation",
      "Image optimisation and lazy loading",
      "Sitemap, robots, and indexation setup",
      "GA4 and Search Console configuration",
    ],
    capabilities: [
      "Technical SEO foundations",
      "Core Web Vitals tuning",
      "Structured data",
      "Internal-linking strategy",
      "Analytics event design",
      "Search Console setup",
    ],
    deliverables: [
      "Audit findings and priorities",
      "Implemented metadata and schema",
      "Optimised images and fonts",
      "Sitemap and robots files",
      "Analytics and search setup",
      "Before/after performance report",
    ],
    tech: [
      "Next.js",
      "Lighthouse",
      "Google Search Console",
      "Google Analytics 4",
      "Schema.org",
      "Image optimisation",
    ],
    timeline:
      "A standalone SEO and performance sprint usually takes 1–2 weeks.",
    idealFor:
      "Businesses with an existing site that needs to rank better, load faster, or fix search and metadata issues.",
    faqs: [
      {
        question: "Do you guarantee page-one rankings?",
        answer:
          "No tool can honestly guarantee rankings. We improve the technical foundations, structure, and content quality that search engines reward, and we report what changes.",
      },
      {
        question: "Can you work on an existing website?",
        answer:
          "Yes. We audit the current build first and recommend fixes rather than assuming a rebuild is necessary.",
      },
      {
        question: "Is analytics included?",
        answer:
          "We set up the event plan and configuration where access is provided. Ongoing reporting can be added as a support service.",
      },
    ],
    relatedProjects: ["theras-flagship", "aarogya-clinic"],
  },
  {
    slug: "custom-web-applications",
    name: "Custom Web Applications",
    shortName: "Web Apps",
    icon: "layers",
    tagline: "Software shaped around your business.",
    summary:
      "Dashboards, portals, and internal tools tailored to how your team actually works — no square pegs in round holes.",
    description:
      "When spreadsheets and disconnected tools start limiting growth, a custom application becomes the leverage. We design the workflow, data model, and interface together, then build something your team can actually use every day.",
    problems: [
      "Operations run on spreadsheets and manual handoffs.",
      "Tools do not talk to each other.",
      "Staff spend hours copying data between systems.",
      "Existing software forces your process into the wrong shape.",
    ],
    included: [
      "Product discovery and workflow mapping",
      "UX and interface design",
      "Database and API architecture",
      "Authentication and role-based access",
      "Admin dashboards and internal tools",
      "Third-party integrations",
      "Testing and deployment",
    ],
    capabilities: [
      "Client portals",
      "Admin dashboards",
      "Workflow and operations tools",
      "Booking and scheduling systems",
      "CRM and data integrations",
      "Authentication and permissions",
    ],
    deliverables: [
      "Scoped product plan",
      "Interactive designs",
      "Production application",
      "API and database documentation",
      "Admin and user guides",
      "Deployment support",
    ],
    tech: [
      "React",
      "Next.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "REST APIs",
      "TypeScript",
    ],
    timeline:
      "Focused internal tools typically take 4–8 weeks. Larger products are scoped in phases.",
    idealFor:
      "Growing teams whose operations have outgrown spreadsheets, disconnected tools, or off-the-shelf software.",
    faqs: [
      {
        question: "Can you integrate with our current tools?",
        answer:
          "Usually, yes — if the tool has an API or a supported integration path. We confirm the specific connections during discovery.",
      },
      {
        question: "Who owns the application?",
        answer:
          "You do. Code and project assets are handed over as agreed in the proposal, with no lock-in.",
      },
      {
        question: "How do you handle changes during the build?",
        answer:
          "We work in milestones. Small refinements are handled within the agreed scope; larger changes are quoted transparently before work starts.",
      },
    ],
    relatedProjects: ["northstar-saas-lead-engine", "ai-restaurant-manager"],
  },
  {
    slug: "maintenance-support",
    name: "Maintenance & Support",
    shortName: "Support",
    icon: "life-buoy",
    tagline: "Keep the engine running.",
    summary:
      "Updates, monitoring, content changes, and improvements after launch — so your site keeps performing.",
    description:
      "A website is not a one-time deliverable. Dependencies change, content grows, and small issues appear. Our support plans keep the build secure and current, with a clear channel for fixes and improvements.",
    problems: [
      "The site was launched and then left untouched.",
      "Small bugs take weeks to get fixed.",
      "Content updates require a developer every time.",
      "Nobody is watching uptime or performance.",
    ],
    included: [
      "Regular dependency and security updates",
      "Uptime and performance monitoring",
      "Content and minor design updates",
      "Backup and recovery guidance",
      "Priority support channel",
      "Monthly improvement allowance",
    ],
    capabilities: [
      "Ongoing maintenance",
      "Content updates",
      "Security patches",
      "Performance monitoring",
      "Feature improvements",
      "Incident support",
    ],
    deliverables: [
      "Support agreement and response expectations",
      "Monthly update summary",
      "Monitoring dashboard access",
      "Change log",
      "Quarterly improvement review",
    ],
    tech: [
      "Vercel",
      "Git",
      "Uptime monitoring",
      "Analytics",
      "Backup tooling",
      "Security scanning",
    ],
    timeline:
      "Ongoing monthly plans. Support starts after the initial build handover.",
    idealFor:
      "Businesses that want a dependable technical partner after launch without hiring in-house.",
    faqs: [
      {
        question: "Can I request changes every month?",
        answer:
          "Yes. Each plan includes a reasonable monthly allowance for content and minor improvements. Larger features are quoted separately.",
      },
      {
        question: "What is the response time?",
        answer:
          "Response expectations are agreed in the support plan so both sides know what to expect. Urgent issues are prioritised.",
      },
      {
        question: "Do I have to use your support plan?",
        answer:
          "No. You can take the documented handover and manage the site yourself or with another team.",
      },
    ],
    relatedProjects: [
      "theras-flagship",
      "ai-restaurant-manager",
      "aarogya-clinic",
    ],
  },
];

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}

export const serviceOptions = services.map((service) => service.name);

export const packages = [
  {
    name: "Starter",
    positioning: "A clean launch for a business that needs to look credible and capture enquiries.",
    featured: false,
    highlights: [
      "Up to 5 core pages",
      "Custom responsive design",
      "Contact form and lead capture",
      "SEO and performance foundations",
      "Post-launch support window",
    ],
    idealFor: "New businesses, personal brands, and focused service offers.",
  },
  {
    name: "Growth",
    positioning: "A premium site with an AI conversion layer for businesses ready to scale.",
    featured: true,
    highlights: [
      "Up to 10 pages or a small content system",
      "Advanced page design and motion",
      "AI agent and lead qualification",
      "Booking or CRM integration",
      "Analytics and conversion tracking",
      "Extended support and tuning",
    ],
    idealFor: "Established service businesses, coaches, and growing teams.",
  },
  {
    name: "Custom",
    positioning: "A bespoke build for complex products, layered automation, and multi-team workflows.",
    featured: false,
    highlights: [
      "Unlimited scope shaping",
      "Custom application or storefront",
      "Deep API and CRM integrations",
      "Role-based dashboards",
      "Priority support arrangement",
    ],
    idealFor: "Web apps, e-commerce operations, and complex automation needs.",
  },
] as const;

export const packageComparison = [
  {
    feature: "Core pages",
    starter: "Up to 5",
    growth: "Up to 10",
    custom: "Scoped",
  },
  {
    feature: "Custom design",
    starter: "Yes",
    growth: "Advanced",
    custom: "Bespoke",
  },
  {
    feature: "AI chat agent",
    starter: "Optional",
    growth: "Included",
    custom: "Custom",
  },
  {
    feature: "Booking / CRM integration",
    starter: "—",
    growth: "Included",
    custom: "Deep",
  },
  {
    feature: "SEO & performance setup",
    starter: "Foundations",
    growth: "Full setup",
    custom: "Full setup",
  },
  {
    feature: "Support",
    starter: "Launch window",
    growth: "Extended",
    custom: "Priority",
  },
] as const;
