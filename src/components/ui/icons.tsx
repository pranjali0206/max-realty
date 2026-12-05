import type { SVGProps } from "react";
import {
  Compass,
  Car,
  Landmark,
  FileCheck2,
  Scale,
  Repeat,
  Calculator,
  ShieldCheck,
  TreePine,
  Building2,
  Layers,
  Home,
  Zap,
  Droplets,
  Waves,
  Baby,
  Flower2,
  ParkingSquare,
  ArrowUpDown,
  Route,
  Lock,
  Camera,
  Sun,
  Footprints,
  Lightbulb,
  Train,
  Leaf,
  Dumbbell,
  Store,
  Briefcase,
  PawPrint,
  Users,
  Sparkles,
  Recycle,
  BadgeCheck,
  type LucideIcon,
} from "lucide-react";
import type { AmenityKey, ProjectType } from "@/data/projects";

type P = SVGProps<SVGSVGElement> & { size?: number };

/* Brand marks (Lucide ships no brand icons). Kept simple and monochrome. */
export function WhatsAppIcon({ size = 20, ...p }: P) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true" {...p}>
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91A9.85 9.85 0 0 0 12.04 2Zm0 18.15a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.23 8.23 0 1 1 6.98 3.86Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23a7.4 7.4 0 0 1-1.38-1.72c-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.16.04-.31-.02-.43-.06-.13-.56-1.35-.77-1.85-.2-.48-.41-.42-.56-.43h-.48a.92.92 0 0 0-.67.31c-.23.25-.87.86-.87 2.09s.9 2.43 1.02 2.6c.12.16 1.76 2.69 4.27 3.77.6.26 1.06.41 1.43.53.6.19 1.14.16 1.57.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.08.14-1.18-.06-.11-.22-.17-.47-.29Z" />
    </svg>
  );
}

export function FacebookIcon({ size = 20, ...p }: P) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...p}>
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

export function InstagramIcon({ size = 20, ...p }: P) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...p}>
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <path d="M17.5 6.5h.01" />
    </svg>
  );
}

export function YouTubeIcon({ size = 20, ...p }: P) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...p}>
      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
      <path d="m10 15 5-3-5-3z" />
    </svg>
  );
}

export const serviceIcons: Record<string, LucideIcon> = {
  compass: Compass,
  car: Car,
  landmark: Landmark,
  "file-check": FileCheck2,
  scale: Scale,
  repeat: Repeat,
  calculator: Calculator,
};

export const offeringIcons: Record<ProjectType, LucideIcon> = {
  plots: Layers,
  villas: Home,
  apartments: Building2,
  commercial: Store,
};

export const amenityMeta: Record<AmenityKey, { label: string; icon: LucideIcon }> = {
  gated: { label: "Gated entry", icon: Lock },
  roads: { label: "Wide internal roads", icon: Route },
  garden: { label: "Landscaped garden", icon: TreePine },
  clubhouse: { label: "Clubhouse", icon: Building2 },
  security: { label: "24×7 security", icon: ShieldCheck },
  water: { label: "Water supply", icon: Droplets },
  power: { label: "Underground electricity", icon: Zap },
  drainage: { label: "Drainage system", icon: Waves },
  play: { label: "Kids' play area", icon: Baby },
  temple: { label: "Temple", icon: Flower2 },
  parking: { label: "Parking", icon: ParkingSquare },
  lift: { label: "Lifts", icon: ArrowUpDown },
};

/** Picks a line icon for a free-text amenity, e.g. "24×7 water and security". */
const featureRules: [RegExp, LucideIcon][] = [
  [/cctv|camera|surveillance/i, Camera],
  [/solar/i, Sun],
  [/walking|track|pathway/i, Footprints],
  [/street light|lighting/i, Lightbulb],
  [/metro/i, Train],
  [/igbc|certif/i, BadgeCheck],
  [/sport|amphithe/i, Dumbbell],
  [/temple/i, Flower2],
  [/play|children|kids/i, Baby],
  [/pet/i, PawPrint],
  [/park(ing)?|car parking/i, ParkingSquare],
  [/secur|gated/i, ShieldCheck],
  [/water|drainage/i, Droplets],
  [/power|electric|cabling|utilit/i, Zap],
  [/waste/i, Recycle],
  [/road|connectiv|access/i, Route],
  [/retail|showroom|shop|market/i, Store],
  [/office|it and ites|firms/i, Briefcase],
  [/club|atrium|terrace/i, Building2],
  [/community|families/i, Users],
  [/green|garden|landscap|forest|tree|nature|sit-out|open/i, TreePine],
  [/lift/i, ArrowUpDown],
  [/eco|biophilic|sustainab/i, Leaf],
];
export function featureIcon(text: string): LucideIcon {
  return featureRules.find(([re]) => re.test(text))?.[1] ?? Sparkles;
}
