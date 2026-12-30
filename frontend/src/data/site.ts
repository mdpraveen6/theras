import type { NavItem, SocialLink } from "@/types";

const fallbackUrl = "https://www.theras.in";

export const site = {
  name: "The RAS",
  description:
    "The RAS is an AI-powered web agency building custom websites, AI chatbots, automation systems, e-commerce experiences, and full-stack web applications that convert visitors into customers.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || fallbackUrl).replace(/\/$/, ""),
  email: "rishi@theras.in",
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
  /** Web3Forms access key used by the contact form (public by design). */
  web3formsAccessKey:
    process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY ||
    "5f510f87-5809-415f-8a12-41970dfec14a",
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

export const whatsappMessage =
  "Hello The RAS Team! \n" +
  "I'm interested in starting a new project or exploring a business collaboration with your team. " +
  "I would love to discuss my requirements and learn how we can work together.\n" +
  "Looking forward to connecting with you!";

export const whatsappMessageHref = `${site.whatsappUrl}?text=${encodeURIComponent(
  whatsappMessage,
)}`;

export const bookingHref = site.bookingUrl ?? whatsappMessageHref;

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
    href: whatsappMessageHref,
    icon: "phone",
  },
];

export const emailHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
  site.email,
)}&su=${encodeURIComponent("Enquiry - The RAS")}`;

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
