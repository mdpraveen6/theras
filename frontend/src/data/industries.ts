import type { Industry } from "@/types";

/**
 * Home-page sector card imagery — all stored locally as optimised WebP.
 * Sector photography via Unsplash (free Unsplash License):
 * - E-commerce: clothing boutique (photo-1567401893414-76b7b1e5a7a5)
 * - SaaS: developers at work (photo-1551434678-e076c223a692)
 * - Healthcare: clinician with patient (photo-1631217868264-e5b90bb7e133)
 * - Real estate: modern home (photo-1600585154340-be6161a56a0c)
 * - Education: students collaborating (photo-1522202176988-66273c2fd55f)
 * - Restaurants: dining room (photo-1517248135467-4c7edcad34c4)
 * - Legal: law library (photo-1505664194779-8beaceb93744)
 * - Finance: consulting desk (photo-1454165804606-c3d57bc86b40)
 */
export const industries: Industry[] = [
  {
    slug: "ecommerce-retail",
    name: "E-commerce & Retail",
    icon: "shopping-bag",
    summary:
      "AI that answers product questions, recovers carts, and turns browsers into buyers.",
    image: "/images/industries/ecommerce-retail.webp",
    imageAlt:
      "Curated fashion boutique with seasonal collections displayed on rails and shelves",
    imagePosition: "50% 44%",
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
    image: "/images/industries/saas-startups.webp",
    imageAlt:
      "Two product team members working at their desks in a bright startup office",
    imagePosition: "50% 42%",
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
    image: "/images/industries/healthcare-wellness.webp",
    imageAlt:
      "A smiling clinician talking with a patient in a bright consultation room",
    imagePosition: "50% 35%",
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
    image: "/images/industries/real-estate.webp",
    imageAlt:
      "Contemporary timber and glass home glowing at dusk beside a mature tree",
    imagePosition: "50% 55%",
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
    image: "/images/industries/education-coaching.webp",
    imageAlt:
      "Students collaborating around laptops during a coaching session",
    imagePosition: "50% 42%",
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
    image: "/images/industries/restaurants-food.webp",
    imageAlt:
      "Moody restaurant dining room with tables set for evening service",
    imagePosition: "50% 55%",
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
    image: "/images/industries/legal-professional-services.webp",
    imageAlt:
      "Law library with rows of leather-bound legal volumes and classical busts",
    imagePosition: "50% 45%",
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
    image: "/images/industries/finance-consulting.webp",
    imageAlt:
      "Consultant reviewing financial reports and charts beside a laptop",
    imagePosition: "50% 50%",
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
