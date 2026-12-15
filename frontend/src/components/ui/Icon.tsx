import type { LucideIcon } from "lucide-react";
import {
  ArrowUpRight,
  Bot,
  Briefcase,
  CalendarCheck,
  ChartLine,
  Check,
  Clock,
  Code2,
  Gauge,
  Globe,
  GraduationCap,
  Handshake,
  HeartPulse,
  Home,
  Landmark,
  Layers,
  LifeBuoy,
  Mail,
  MapPin,
  MessageSquare,
  Palette,
  Phone,
  Plug,
  Quote,
  Rocket,
  Scale,
  Search,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Target,
  TestTube,
  Utensils,
  Users,
  Workflow,
  Wrench,
  Zap,
} from "lucide-react";
import type { IconName } from "@/types";
import { cn } from "@/lib/utils";

const iconMap: Record<IconName, LucideIcon> = {
  globe: Globe,
  bot: Bot,
  "shopping-bag": ShoppingBag,
  gauge: Gauge,
  layers: Layers,
  "life-buoy": LifeBuoy,
  sparkles: Sparkles,
  zap: Zap,
  "message-square": MessageSquare,
  search: Search,
  "code-2": Code2,
  plug: Plug,
  "shield-check": ShieldCheck,
  "chart-line": ChartLine,
  "calendar-check": CalendarCheck,
  users: Users,
  briefcase: Briefcase,
  "heart-pulse": HeartPulse,
  home: Home,
  utensils: Utensils,
  scale: Scale,
  landmark: Landmark,
  "graduation-cap": GraduationCap,
  "arrow-up-right": ArrowUpRight,
  check: Check,
  quote: Quote,
  mail: Mail,
  phone: Phone,
  "map-pin": MapPin,
  clock: Clock,
  workflow: Workflow,
  target: Target,
  handshake: Handshake,
  rocket: Rocket,
  palette: Palette,
  "test-tube": TestTube,
  wrench: Wrench,
};

type IconProps = {
  name: IconName;
  className?: string;
  strokeWidth?: number;
};

export function Icon({ name, className, strokeWidth = 1.8 }: IconProps) {
  const Component = iconMap[name];
  return (
    <Component
      aria-hidden="true"
      className={cn("h-5 w-5", className)}
      strokeWidth={strokeWidth}
    />
  );
}
