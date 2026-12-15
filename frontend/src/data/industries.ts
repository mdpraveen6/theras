import type { Industry } from "@/types";

export const industries: Industry[] = [
  {
    slug: "ecommerce-retail",
    name: "E-commerce & Retail",
    icon: "shopping-bag",
    summary:
      "AI that answers product questions, recovers carts, and turns browsers into buyers.",
    challenges: [
      "Product questions go unanswered and shoppers leave.",
      "Cart abandonment is high and follow-up is manual.",
      "The storefront feels generic in a crowded market.",
    ],
    solutions: [
      "Custom storefront design with a clear buying journey",
      "AI product assistant available around the clock",
      "Cart recovery and follow-up automation",
      "Analytics that show where buyers drop off",
    ],
    services: ["ecommerce-solutions", "ai-chatbots-automation", "seo-performance"],
    tech: ["Next.js", "Node.js", "AI APIs", "Payment APIs", "Analytics"],
  },
  {
    slug: "saas-startups",
    name: "SaaS & Tech Startups",
    icon: "rocket",
    summary:
      "Demo booking, lead qualification, and onboarding flows that scale without a sales team.",
    challenges: [
      "The product story is hard to explain quickly.",
      "Demo requests arrive without qualification.",
      "The site and CRM do not share context.",
    ],
    solutions: [
      "Positioning-led marketing site",
      "AI qualification before a demo is booked",
      "CRM and calendar handoff",
      "Product-led onboarding flows",
    ],
    services: [
      "web-design-development",
      "ai-chatbots-automation",
      "custom-web-applications",
    ],
    tech: ["Next.js", "TypeScript", "Node.js", "CRM APIs", "MongoDB"],
  },
  {
    slug: "healthcare-wellness",
    name: "Healthcare & Wellness",
    icon: "heart-pulse",
    summary:
      "Automated appointment booking, patient FAQs, and reminders that protect staff time.",
    challenges: [
      "Staff repeat the same questions all day.",
      "After-hours enquiries wait until morning.",
      "Booking the right appointment type is confusing.",
    ],
    solutions: [
      "A calm, accessible patient-facing site",
      "AI receptionist for routine questions",
      "Appointment booking and reminders",
      "Clear escalation to a human when needed",
    ],
    services: ["ai-chatbots-automation", "web-design-development"],
    tech: ["Next.js", "AI APIs", "Calendar APIs", "Email automation"],
  },
  {
    slug: "real-estate",
    name: "Real Estate",
    icon: "home",
    summary:
      "AI that qualifies buyers, books viewings, and follows up before interest goes cold.",
    challenges: [
      "Enquiries arrive from many channels and get lost.",
      "Buyers are not qualified before a viewing.",
      "Follow-up depends on individual agents.",
    ],
    solutions: [
      "Property-focused website and search experience",
      "AI qualification for budget, area, and intent",
      "Viewing booking automation",
      "Nurture sequences for cold leads",
    ],
    services: ["ai-chatbots-automation", "web-design-development", "seo-performance"],
    tech: ["Next.js", "CRM APIs", "Calendar APIs", "AI APIs"],
  },
  {
    slug: "education-coaching",
    name: "Education & Coaching",
    icon: "graduation-cap",
    summary:
      "Enrollment automation, course FAQ agents, and nurture sequences that fill cohorts.",
    challenges: [
      "Prospects ask the same course questions repeatedly.",
      "Enrollment follows up manually across DMs and email.",
      "Cohorts need predictable, qualified sign-ups.",
    ],
    solutions: [
      "Course and offer-focused website",
      "AI course advisor and FAQ assistant",
      "Enrollment and call-booking flows",
      "Nurture sequences for interested prospects",
    ],
    services: ["web-design-development", "ai-chatbots-automation"],
    tech: ["Next.js", "AI APIs", "Email automation", "Analytics"],
  },
  {
    slug: "restaurants-food",
    name: "Restaurants & Food",
    icon: "utensils",
    summary:
      "Reservations, menu questions, and catering enquiries handled around the clock.",
    challenges: [
      "Phone calls interrupt service.",
      "Menu and reservation questions repeat all day.",
      "Catering leads are missed during busy periods.",
    ],
    solutions: [
      "Appetite-led website with a clear menu",
      "AI reservations and menu assistant",
      "Catering enquiry capture",
      "Local search and maps foundations",
    ],
    services: ["web-design-development", "ai-chatbots-automation", "seo-performance"],
    tech: ["Next.js", "AI APIs", "Reservation APIs", "Local SEO"],
  },
  {
    slug: "legal-professional-services",
    name: "Legal & Professional Services",
    icon: "scale",
    summary:
      "Automated intake forms, consultation booking, and client nurturing that protects billable time.",
    challenges: [
      "Intake is manual and inconsistent.",
      "Prospects are not qualified before a consultation.",
      "Follow-up falls through the cracks.",
    ],
    solutions: [
      "Credibility-first website and service pages",
      "Intake and qualification automation",
      "Consultation booking with context",
      "Client nurture and reminder flows",
    ],
    services: ["web-design-development", "ai-chatbots-automation", "custom-web-applications"],
    tech: ["Next.js", "Node.js", "CRM APIs", "AI APIs"],
  },
  {
    slug: "finance-consulting",
    name: "Finance & Consulting",
    icon: "landmark",
    summary:
      "Lead qualification, document collection, and smart follow-ups that turn visitors into consultations.",
    challenges: [
      "High-value enquiries need careful qualification.",
      "Document collection is slow and fragmented.",
      "The firm's expertise is hard to communicate online.",
    ],
    solutions: [
      "Authority-building website and insights",
      "Qualified consultation requests",
      "Secure document-collection workflows",
      "Follow-up automation with human oversight",
    ],
    services: ["web-design-development", "ai-chatbots-automation", "custom-web-applications"],
    tech: ["Next.js", "Node.js", "MongoDB", "Secure APIs", "AI APIs"],
  },
];

export function getIndustry(slug: string) {
  return industries.find((industry) => industry.slug === slug);
}
