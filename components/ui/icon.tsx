import {
  AlertTriangle,
  BadgeCheck,
  Briefcase,
  Building2,
  ClipboardCheck,
  Compass,
  Construction,
  Eye,
  Fan,
  FileCheck2,
  FileText,
  Flag,
  GraduationCap,
  Handshake,
  HardHat,
  Headset,
  Heart,
  Landmark,
  MapPin,
  MessageCircle,
  Phone,
  Plane,
  Receipt,
  Scale,
  Search,
  Shield,
  ShieldCheck,
  Stethoscope,
  Target,
  Truck,
  UserCheck,
  Users,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";
import type { IconKey } from "@/content/_schema";

/** The single icon set (Lucide). Content refers to icons by key. */
const ICONS: Record<IconKey, LucideIcon> = {
  "hard-hat": HardHat,
  construction: Construction,
  truck: Truck,
  wrench: Wrench,
  zap: Zap,
  fan: Fan,
  "file-check": FileCheck2,
  users: Users,
  shield: Shield,
  "shield-check": ShieldCheck,
  "badge-check": BadgeCheck,
  "clipboard-check": ClipboardCheck,
  stethoscope: Stethoscope,
  plane: Plane,
  message: MessageCircle,
  phone: Phone,
  "map-pin": MapPin,
  search: Search,
  handshake: Handshake,
  "user-check": UserCheck,
  "file-text": FileText,
  landmark: Landmark,
  scale: Scale,
  heart: Heart,
  target: Target,
  compass: Compass,
  receipt: Receipt,
  alert: AlertTriangle,
  eye: Eye,
  flag: Flag,
  briefcase: Briefcase,
  graduation: GraduationCap,
  building: Building2,
  headset: Headset,
};

export function Icon({
  name,
  className = "size-5",
  strokeWidth = 1.75,
}: {
  name: IconKey | string;
  className?: string;
  strokeWidth?: number;
}) {
  const Cmp = ICONS[name as IconKey] ?? BadgeCheck;
  return <Cmp className={className} strokeWidth={strokeWidth} aria-hidden="true" focusable="false" />;
}

/** A soft square tile holding an icon. */
export function IconTile({ name, size = "md" }: { name: IconKey | string; size?: "sm" | "md" | "lg" }) {
  const box = size === "sm" ? "size-9 rounded-lg" : size === "lg" ? "size-14 rounded-2xl" : "size-11 rounded-xl";
  const icon = size === "lg" ? "size-7" : size === "sm" ? "size-[18px]" : "size-[22px]";
  return (
    <span className={`inline-flex shrink-0 items-center justify-center bg-primary-soft text-primary ${box}`}>
      <Icon name={name} className={icon} />
    </span>
  );
}
