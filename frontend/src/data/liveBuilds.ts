import type { ProjectCategory } from "@/types";

export type LiveBuild = {
  slug: string;
  name: string;
  /** Sector label used on the home-page live showcase. */
  sector: string;
  category: ProjectCategory;
  status: "Live site" | "Live demo";
  year: string;
  url: string;
  domain: string;
  image: string;
  imageAlt: string;
  summary: string;
  tags: string[];
};

/**
 * The three live builds featured in the home-page Selected work section.
 * Order here sets the showcase order:
 * 1. Restaurant OS (AI restaurant), 2. The RAS, 3. Aarogya Clinic.
 *
 * Note: Aarogya links to the deployment root because `/site/aarogya` is
 * client-routed and 404s on a hard refresh; the root opens the clinic site.
 */
export const liveBuilds: LiveBuild[] = [
  {
    slug: "restaurant-os",
    name: "Restaurant OS",
    sector: "Restaurants & Food",
    category: "Web Apps",
    status: "Live demo",
    year: "2026",
    url: "https://ai-restaurant-iota.vercel.app/",
    domain: "ai-restaurant-iota.vercel.app",
    image: "/images/industries/restaurant-os.webp",
    imageAlt:
      "Restaurant OS command centre dashboard showing live sales, orders and kitchen metrics",
    summary:
      "A restaurant command centre that brings POS, kitchen, inventory, staff, and daily reporting into one live operational view.",
    tags: ["Operations", "POS & Sales", "Live Reporting"],
  },
  {
    slug: "theras",
    name: "The RAS",
    sector: "SaaS & Tech Startups",
    category: "Websites",
    status: "Live site",
    year: "2026",
    url: "https://theras-flame.vercel.app/",
    domain: "theras-flame.vercel.app",
    image: "/images/industries/theras-website.webp",
    imageAlt:
      "The RAS website homepage, an AI-native technology studio site with bold editorial typography",
    summary:
      "The studio's own AI-native website — a conversion-led build and the standard we bring to every engagement.",
    tags: ["Next.js", "Design System", "AI-Native"],
  },
  {
    slug: "aarogya-clinic",
    name: "Aarogya Clinic",
    sector: "Healthcare & Wellness",
    category: "Websites",
    status: "Live site",
    year: "2026",
    url: "https://clinic-website-umber.vercel.app/",
    domain: "clinic-website-umber.vercel.app",
    image: "/images/industries/aarogya-clinic.webp",
    imageAlt:
      "Aarogya Multispeciality Clinic website homepage with online doctor appointment booking",
    summary:
      "A calm, accessible clinic website with online appointment booking, doctor profiles, and clear department information.",
    tags: ["Appointment Booking", "Doctor Profiles", "Patient Info"],
  },
];

export function getLiveBuild(slug: string) {
  return liveBuilds.find((build) => build.slug === slug);
}
