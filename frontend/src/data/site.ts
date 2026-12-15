import type { NavItem, SocialLink } from "@/types";

const fallbackUrl = "https://www.theras.in";

export const site = {
  name: "The RAS",
  description:
    "The RAS is an AI-powered web agency building custom websites, AI chatbots, automation systems, e-commerce experiences, and full-stack web applications that convert visitors into customers.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || fallbackUrl).replace(/\/$/, ""),
  email: "therasagency@gmail.com",
  phoneDisplay: "+91 96961 54450",
  phoneE164: "+919696154450",
  whatsappUrl: "https://wa.me/919696154450",
  location: "Mumbai, India",
  availability: "Working with clients worldwide",
  typicalDelivery: "2–4 weeks",
  foundedYear: 2025,
  founder: {
    name: "Rishi Mishra",
    role: "Founder",
    linkedin: "https://www.linkedin.com/in/rishi-mishra-b983b2373/",
  },
  /**
   * Set NEXT_PUBLIC_BOOKING_URL or update this value to a Calendly / Cal.com
   * link. While null, "Book a call" points to WhatsApp so no dead widget ships.
   */
  bookingUrl: process.env.NEXT_PUBLIC_BOOKING_URL || null,
  /** Flip to true once the backend contact endpoint is connected. */
  formDeliveryEnabled:
    process.env.NEXT_PUBLIC_CONTACT_FORM_ENABLED === "true",
} as const;

export const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "About", href: "/about" },
  { label: "Insights", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export const footerCompanyLinks: NavItem[] = [
  { label: "About", href: "/about" },
  { label: "Our process", href: "/process" },
  { label: "Industries", href: "/industries" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Insights", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export const socialLinks: SocialLink[] = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/rishi-mishra-b983b2373/",
    icon: "briefcase",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/theras.ai",
    icon: "sparkles",
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/@therasagency",
    icon: "message-square",
  },
  {
    label: "WhatsApp",
    href: "https://wa.me/919696154450",
    icon: "phone",
  },
];

export const bookingHref = site.bookingUrl ?? site.whatsappUrl;

export const whatsappMessageHref = `${site.whatsappUrl}?text=${encodeURIComponent(
  "Hi The RAS — I’d like to talk about a project.",
)}`;

export const legalLinks: NavItem[] = [
  { label: "Privacy policy", href: "/privacy-policy" },
  { label: "Terms & conditions", href: "/terms" },
];

export const capabilityHighlights = [
  {
    value: "24/7",
    label: "AI coverage",
    detail: "Your site keeps answering, qualifying, and booking around the clock.",
  },
  {
    value: "2–4 wks",
    label: "Typical delivery",
    detail: "Focused marketing builds, scoped tightly and shipped in weeks.",
  },
  {
    value: "100%",
    label: "Custom code",
    detail: "No page-builder templates. Every build is designed for your business.",
  },
  {
    value: "1:1",
    label: "Founder-led",
    detail: "Work directly with the person designing and building your product.",
  },
];

export const techStack = [
  "Next.js",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "Node.js",
  "Express.js",
  "MongoDB",
  "REST APIs",
  "AI integrations",
  "Framer Motion",
  "Vercel",
  "Git",
];
