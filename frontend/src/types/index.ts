export type IconName =
  | "globe"
  | "bot"
  | "shopping-bag"
  | "gauge"
  | "layers"
  | "life-buoy"
  | "sparkles"
  | "zap"
  | "message-square"
  | "search"
  | "code-2"
  | "plug"
  | "shield-check"
  | "chart-line"
  | "calendar-check"
  | "users"
  | "briefcase"
  | "heart-pulse"
  | "home"
  | "utensils"
  | "scale"
  | "landmark"
  | "graduation-cap"
  | "arrow-up-right"
  | "check"
  | "quote"
  | "mail"
  | "phone"
  | "map-pin"
  | "clock"
  | "workflow"
  | "target"
  | "handshake"
  | "rocket"
  | "palette"
  | "test-tube"
  | "wrench";

export type FAQ = {
  question: string;
  answer: string;
};

export type Service = {
  slug: string;
  name: string;
  shortName: string;
  icon: IconName;
  tagline: string;
  summary: string;
  description: string;
  problems: string[];
  included: string[];
  capabilities: string[];
  deliverables: string[];
  tech: string[];
  timeline: string;
  idealFor: string;
  faqs: FAQ[];
  relatedProjects: string[];
};

export type ProjectCategory =
  | "Websites"
  | "AI Solutions"
  | "E-commerce"
  | "Web Apps";

export type ProjectVisual =
  | "agency"
  | "commerce"
  | "clinic"
  | "saas"
  | "restaurant";

export type Project = {
  slug: string;
  name: string;
  category: ProjectCategory;
  type: "In-house" | "Concept";
  status: string;
  year: string;
  visual: ProjectVisual;
  /** Optional real screenshot; falls back to the drawn visual when omitted. */
  image?: string;
  imageAlt?: string;
  /** Live deployment, when the project is available to open right now. */
  liveUrl?: string;
  tagline: string;
  summary: string;
  description: string;
  challenge: string;
  approach: string[];
  build: string[];
  highlights: string[];
  tech: string[];
  services: string[];
  featured: boolean;
};

export type Industry = {
  slug: string;
  name: string;
  icon: IconName;
  summary: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  challenges: string[];
  solutions: string[];
  services: string[];
  tech: string[];
};

export type ProcessStep = {
  number: string;
  title: string;
  description: string;
  customerProvides: string;
  companyDelivers: string;
  communication: string;
};

export type BlogSection = {
  id: string;
  heading: string;
  body: (string | string[])[];
};

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  author: string;
  sample: boolean;
  featured: boolean;
  image: string;
  imageAlt: string;
  sections: BlogSection[];
};

export type NavItem = {
  label: string;
  href: string;
};

export type SocialLink = {
  label: string;
  href: string;
  icon: IconName;
};
