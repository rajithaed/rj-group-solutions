import {
  BrainCircuit,
  Cloud,
  Code2,
  Compass,
  Database,
  UsersRound,
  type LucideIcon,
} from "lucide-react";
import type { ServiceSlug } from "@/lib/service-offerings";

const icons: Record<ServiceSlug, LucideIcon> = {
  "it-consultancy": Compass,
  "product-development": Code2,
  cloud: Cloud,
  data: Database,
  ai: BrainCircuit,
  "staff-augmentation": UsersRound,
};

export function ServiceIcon({ slug, className }: { slug: ServiceSlug; className?: string }) {
  const Icon = icons[slug];
  return <Icon aria-hidden="true" className={className} strokeWidth={1.6} />;
}
