import type { CorridorId } from "./site";
import { videoPoster, videoSrc } from "@/lib/video";

/**
 * Project data, imported from the current maxrealty.in (WordPress/Houzez listings + project
 * landing pages) on 2026-12-02. Images live in /public/projects/<slug>/, videos in /public/videos/.
 * Fields listed in `verify` were missing or contradictory on the old site: confirm before launch.
 */

export type ProjectType = "plots" | "villas" | "apartments" | "commercial";
export type ProjectStatus = "new-launch" | "under-development" | "ready-to-move";

export interface Price {
  /** Rupees. null = not confirmed yet, shown as ₹[PRICE] / ₹[RATE] */
  value: number | null;
  /** "total" = starting total price, "per-sqft" = rate per sq ft. Never show a price without it. */
  unit: "total" | "per-sqft";
}

export type AmenityKey =
  | "gated"
  | "roads"
  | "garden"
  | "clubhouse"
  | "security"
  | "water"
  | "power"
  | "drainage"
  | "play"
  | "temple"
  | "parking"
  | "lift";

export interface ProjectVideo {
  src: string;
  poster: string;
}

export interface Project {
  name: string;
  slug: string;
  /** Primary type (tab, card, filters) */
  type: ProjectType;
  /** Other types the project also offers (e.g. plots + villas). Shown under those tabs too. */
  alsoTypes?: ProjectType[];
  developer: string;
  /** Short locality shown on cards and under the title */
  area: string;
  /** Full address for the location section */
  address?: string;
  geo?: { lat: number; lng: number };
  corridor: CorridorId;
  sizeRange: string;
  price: Price;
  status: ProjectStatus;
  reraNo: string;
  /** Amenities exactly as listed by the developer */
  features: string[];
  /** "Why choose" points */
  highlights?: string[];
  /** Extra key facts from the project overview, e.g. { label: "Spread", value: "~30 acres" } */
  facts?: { label: string; value: string }[];
  /** Real project photos/renders. Empty = styled placeholder. */
  images: string[];
  /** Project reels (mp4 + poster) */
  videos?: ProjectVideo[];
  /** YouTube id or URL */
  youtube?: string;
  featured?: boolean;
  /** ISO date, used for "Newest" sort */
  listedOn: string;
  configuration?: string;
  possession?: string;
  facing?: string;
  about?: string[];
  units?: { type: string; size: string; price: Price }[];
  nearby?: { place: string; distance: string }[];
  /** Fields still to confirm with the client. Remove a key once confirmed. */
  verify?: ("type" | "status" | "developer" | "price" | "size")[];
}

const P = (unit: Price["unit"], value: number | null = null): Price => ({ value, unit });
const img = (slug: string, n: number) => Array.from({ length: n }, (_, i) => `/projects/${slug}/${String(i + 1).padStart(2, "0")}.webp`);
const vid = (group: string, n: number): ProjectVideo[] =>
  Array.from({ length: n }, (_, i) => ({ src: videoSrc(`${group}-${i + 1}`), poster: videoPoster(`${group}-${i + 1}`) }));

export const projects: Project[] = [
  {
    name: "Satvik Green",
    slug: "satvik-green",
    type: "plots",
    developer: "Ruchi Realty",
    area: "Raukhedi, Mangliya Junction",
    address: "Manglaya Sadak, Rahu Khedi, Indore, Madhya Pradesh",
    geo: { lat: 22.83421, lng: 75.9413148 },
    corridor: "ujjain-road",
    sizeRange: "765–5,000 sq ft",
    price: P("per-sqft", 3700),
    status: "under-development",
    reraNo: "[RERA NO.]",
    configuration: "Residential plots, integrated township",
    about: [
      "Satvik Green is a thoughtfully planned residential plotting project designed for peaceful living and long-term value creation. The project emphasises open spaces, organised layouts and a calm residential environment, making it ideal for families and investors looking for a secure land investment in Indore.",
      "Located in a fast-developing residential corridor, Satvik Green offers the flexibility to build custom homes while enjoying the benefits of planned infrastructure. It is developed for both families and investors looking for a vibrant, connected address.",
    ],
    highlights: [
      "Premium plotted development in a growth corridor",
      "Well-planned layout with demarcated plots",
      "Ideal for self-construction and long-term holding",
      "Peaceful surroundings with strong connectivity",
      "High appreciation potential",
    ],
    features: [
      "Wide internal roads",
      "Green open spaces and landscaping",
      "Integrated neighbourhood design with ample green zones",
      "Recreational spaces and community facilities",
      "Connectivity across Indore's key transit routes",
    ],
    facts: [{ label: "Project type", value: "Residential community (integrated township)" }],
    units: [{ type: "Residential plot", size: "765–5,000 sq ft", price: P("per-sqft", 3700) }],
    // Night aerial (01) moved last so the cover is a daytime render
    images: [...img("satvik-green", 5).slice(1), img("satvik-green", 1)[0]],
    videos: vid("satvik-green", 4),
    featured: true,
    listedOn: "2026-10-01",
  },
  {
    name: "Spring Valley",
    slug: "spring-valley",
    type: "apartments",
    developer: "Universal Developers",
    area: "Jakhya, Ujjain Road",
    address: "Ujjain–Indore Road, beside Oriental University, Jakhya, Indore 453555",
    geo: { lat: 22.8056737, lng: 75.8528059 },
    corridor: "ujjain-road",
    sizeRange: "506–1,180 sq ft",
    price: P("per-sqft", 4500),
    status: "ready-to-move",
    reraNo: "[RERA NO.]",
    configuration: "Apartments, about 200 units across 3 towers",
    about: [
      "Spring Valley is a modern residential project designed for today's urban lifestyle. Located in one of Indore's fastest-growing residential corridors, it offers well-planned homes that combine affordability, comfort and strong connectivity.",
      "With smart layouts, essential amenities and a peaceful environment, Spring Valley suits first-time homebuyers, working professionals and investors looking for reliable long-term value.",
    ],
    highlights: [
      "Located in a high-growth residential corridor of Indore",
      "Affordable pricing for end-users and investors",
      "Smart apartment layouts with optimal space use",
      "Peaceful surroundings with urban connectivity",
      "Ideal for young families and professionals",
    ],
    features: [
      "Landscaped greenery and play areas",
      "24×7 water and security",
      "Pucca internal roads",
      "Dedicated car parking",
      "Children's play area",
      "Street lighting",
      "Water supply & drainage system",
      "Pet-friendly environment",
      "Open community spaces",
    ],
    facts: [{ label: "Total units", value: "About 200 units across 3 towers" }],
    units: [{ type: "Apartment", size: "506–1,180 sq ft", price: P("per-sqft", 4500) }],
    images: img("spring-valley", 3),
    featured: true,
    listedOn: "2026-06-10",
  },
  {
    name: "Micromitti Cybercity",
    slug: "micromitti-cybercity",
    type: "commercial",
    developer: "Micro Mitti",
    area: "Super Corridor, Scheme 166",
    address: "Tigaria Badshah, Scheme 166, Super Corridor, Indore, Madhya Pradesh",
    corridor: "ujjain-road",
    sizeRange: "[SIZE RANGE]",
    price: P("total"),
    status: "under-development",
    reraNo: "[RERA NO.]",
    configuration: "High-rise for IT and ITES firms",
    about: [
      "Cybercity is a visionary ecosystem by Micro Mitti, rising at the heart of Indore's tech hub. Strategically located in Scheme 166 along the Super Corridor, it is conceived as a dynamic high-rise dedicated exclusively to IT and ITES firms.",
      "Its biophilic design steps back as it rises to create stepped terraces, while its amenities offer strong incentives to the firms that call it home.",
    ],
    features: ["Biophilic design with stepped terraces", "Dedicated to IT and ITES firms"],
    images: img("micromitti-cybercity", 4),
    listedOn: "2026-09-12",
    verify: ["status", "size", "price"],
  },
  {
    name: "NRK FutureX",
    slug: "nrk-futurex",
    type: "commercial",
    developer: "NRK Group",
    area: "Scheme 139, MR10 Road",
    address: "Scheme No. 139, MR10 Road, Indore",
    corridor: "mr10",
    sizeRange: "From 1,100 sq ft",
    price: P("per-sqft", 30000),
    status: "new-launch",
    reraNo: "[RERA NO.]",
    configuration: "Office spaces & retail showrooms, 19 storeys",
    about: [
      "NRK FutureX is a new-launch commercial hub on MR10 Road, Indore, offering ultra-modern office spaces and premium retail showrooms.",
      "Developed by NRK Group, the 19-storey landmark blends business with lifestyle, with a futuristic glass façade and connectivity right alongside the metro line.",
    ],
    features: ["Office spaces", "Retail showrooms", "Glass façade", "Next to the metro line"],
    facts: [{ label: "Height", value: "19 storeys" }],
    images: img("nrk-futurex", 3),
    featured: true,
    listedOn: "2026-08-02",
  },
  {
    name: "Aditya Gateway",
    slug: "aditya-gateway",
    type: "commercial",
    developer: "[DEVELOPER]",
    area: "Near MR10 Bridge, Sukhliya",
    address: "Near MR10 Bridge, Sukhliya, Indore, Madhya Pradesh",
    corridor: "mr10",
    sizeRange: "2,662 sq ft",
    price: P("total"),
    status: "under-development",
    reraNo: "[RERA NO.]",
    configuration: "Office spaces & retail showrooms",
    about: [
      "Aditya Gateway is a landmark of modern commercial excellence on Indore's busy MR10 Road. Designed for businesses that value prestige and accessibility, it blends high-end office spaces with vibrant retail showrooms in the city's fast-growing business corridor.",
    ],
    features: ["High-end office spaces", "Retail showrooms", "MR10 Road frontage"],
    images: img("aditya-gateway", 4),
    listedOn: "2025-12-01",
    verify: ["status", "developer", "price"],
  },
  {
    name: "Emerald World Park",
    slug: "emerald-world-park",
    type: "commercial",
    developer: "[DEVELOPER]",
    area: "Ring Road, Chitra Nagar",
    address: "125, Ring Road, behind Velocity, RamKrishna Bagh, Chitra Nagar, Indore, Madhya Pradesh",
    corridor: "mr10",
    sizeRange: "[SIZE RANGE]",
    price: P("per-sqft", 10500),
    status: "under-development",
    reraNo: "[RERA NO.]",
    configuration: "High-street retail + 95 offices across 8 floors",
    about: [
      "Emerald World Park, on Ring Road with metro access just 300 metres away, is a premium commercial and retail destination designed for modern professionals. The IGBC-certified project blends work and wellness through thoughtful planning and sustainable design.",
      "It features a 20,000 sq ft central atrium with walking tracks, sports zones and an amphitheatre. With high-street retail at ground level and 95 contemporary office spaces across 8 floors, it is set to become one of Indore's most iconic business campuses.",
    ],
    features: ["IGBC certified", "20,000 sq ft central atrium", "Walking tracks", "Sports zones", "Amphitheatre", "Metro station 300 m away"],
    facts: [
      { label: "Offices", value: "95 offices across 8 floors" },
      { label: "Certification", value: "IGBC certified" },
    ],
    images: img("emerald-world-park", 4),
    listedOn: "2026-07-20",
    verify: ["status", "developer", "size"],
  },
  {
    name: "Kanadia Top Colony",
    slug: "kanadia-top-colony",
    type: "villas",
    developer: "[DEVELOPER]",
    area: "Kanadia Road",
    address: "Kanadia Road, Indore, Madhya Pradesh",
    corridor: "kanadia",
    sizeRange: "From 1,100 sq ft built-up",
    price: P("total", 55_00_000),
    status: "ready-to-move",
    reraNo: "[RERA NO.]",
    configuration: "2 BHK / 3 BHK independent duplex",
    possession: "Ready to move, limited units",
    about: [
      "Kanadia Top Colony is a planned residential villa project in the fast-developing Kanadia Road area of Indore. It offers contemporary duplex homes with elegant architecture, spacious layouts, landscaped surroundings and sustainable features like rooftop solar.",
      "With good connectivity to schools, hospitals, shopping and major city roads, it combines peaceful living with urban convenience. Every home is designed for natural light, functional interiors and a premium lifestyle.",
    ],
    highlights: [
      "Modern contemporary duplex elevation",
      "Premium construction quality",
      "Spacious independent homes",
      "Rooftop solar panel provision",
      "Ready social infrastructure nearby",
      "Ideal for both self-use and investment",
    ],
    features: [
      "Landscaped green gardens",
      "Wide internal roads",
      "Gated community",
      "Dedicated private parking",
      "CCTV surveillance",
      "Street lighting",
      "Children's play area",
      "Walking pathways",
      "Solar-assisted power backup",
    ],
    units: [{ type: "2/3 BHK duplex", size: "From 1,100 sq ft", price: P("total", 55_00_000) }],
    images: img("kanadia-top-colony", 3),
    videos: vid("kanadia-top-colony", 2),
    featured: true,
    listedOn: "2026-11-20",
  },
  {
    name: "Shubh Labh Homes",
    slug: "shubh-labh-homes",
    type: "villas",
    alsoTypes: ["plots"],
    developer: "Shubh Labh Parivar",
    area: "Kanadia Road, near DMart",
    address: "Kanadia Main Road, near DMart, Gokul Nagar, Indore 452016",
    geo: { lat: 22.7245189, lng: 75.9205257 },
    corridor: "kanadia",
    sizeRange: "Plots 1,320–2,100 sq ft · Homes ~3,000 sq ft",
    price: P("total", 2_35_00_000),
    status: "under-development",
    reraNo: "[RERA NO.]",
    configuration: "4 BHK bungalows and residential plots",
    possession: "Bungalows near possession",
    about: [
      "Shubh Labh Homes is a planned residential development for families seeking well-connected, comfortable living in Indore. It focuses on practical layouts, essential amenities and a peaceful neighbourhood, suiting end-users as well as long-term investors.",
      "The project offers 4 BHK luxury bungalows of about 3,000 sq ft, and RERA-approved residential plots with building permission. Daily conveniences, schools, healthcare and major roads are close by.",
    ],
    highlights: [
      "Located in a fast-developing residential pocket of Indore",
      "Ideal for families looking for independent living",
      "Plots are RERA approved with building permission",
      "Well-planned layouts with essential infrastructure",
      "Suitable for both end-users and long-term investors",
    ],
    features: [
      "Landscaped greenery and play areas",
      "24×7 water and security",
      "Radha Krishna Temple",
      "Dedicated car parking",
      "Children's play area",
      "Water supply & drainage system",
      "Open community spaces",
    ],
    units: [
      { type: "4 BHK bungalow", size: "~3,000 sq ft", price: P("total", 2_35_00_000) },
      { type: "Residential plot", size: "1,320–2,100 sq ft", price: P("per-sqft", 14000) },
    ],
    images: img("shubh-labh-homes", 8),
    videos: vid("shubh-labh-homes", 2),
    listedOn: "2026-03-08",
    verify: ["price"],
  },
  {
    name: "Aravali Parisar",
    slug: "aravali-parisar",
    type: "apartments",
    developer: "[DEVELOPER]",
    area: "Bicholi, before Bypass",
    address: "Aravali Parisar, Bicholi, before Bypass, Indore",
    geo: { lat: 22.7189348, lng: 75.923879 },
    corridor: "kanadia",
    sizeRange: "1,250 sq ft",
    price: P("total", 40_00_000),
    status: "ready-to-move",
    reraNo: "[RERA NO.]",
    configuration: "2 BHK & 3 BHK apartments",
    about: [
      "Aravali Parisar is a residential community in the fast-developing Bicholi area, before the Bypass in Indore. Built for modern urban families, it balances comfort, connectivity and affordability with well-planned 2 & 3 BHK homes.",
      "Designed for smart use of space, quality construction and everyday convenience, it suits both end-users and investors looking for value-driven homes in a prime location.",
    ],
    highlights: [
      "Strategic location near the Bypass",
      "Affordable pricing with appreciation potential",
      "Well-designed homes with optimal space planning",
      "Peaceful residential environment",
      "Close to schools, hospitals and daily essentials",
    ],
    features: [
      "Spacious, well-ventilated 2 & 3 BHK homes",
      "Secure gated community",
      "Landscaped surroundings and green open spaces",
      "Dedicated parking",
      "Reliable water supply and power backup",
      "Schools, markets & healthcare nearby",
    ],
    units: [{ type: "2 / 3 BHK apartment", size: "1,250 sq ft", price: P("total", 40_00_000) }],
    images: img("aravali-parisar", 1),
    videos: vid("aravali-parisar", 1),
    listedOn: "2025-10-04",
    verify: ["status", "developer", "price"],
  },
  {
    name: "NRK Palmfield",
    slug: "nrk-palmfield",
    type: "plots",
    developer: "NRK Group",
    area: "RE3, Bicholi",
    address: "NRK Palmfields, Kanadia, Indore, Madhya Pradesh",
    geo: { lat: 22.7115575, lng: 75.9601432 },
    corridor: "kanadia",
    sizeRange: "4,000 sq ft",
    price: P("per-sqft", 5000),
    status: "under-development",
    reraNo: "[RERA NO.]",
    configuration: "Residential plots",
    about: [
      "NRK Palmfield is a large-scale residential plotted development by NRK Group, focused on affordability, scale and future growth. It suits both end-users and investors looking to enter a high-potential location at a competitive price.",
      "NRK developments are planned in Indore's expansion zones for long-term appreciation and usability.",
    ],
    highlights: [
      "Large-scale plotted development",
      "Competitive entry-level pricing",
      "Strong future infrastructure potential",
      "Suitable for investment and residential use",
      "Growing demand in surrounding areas",
    ],
    features: [
      "Wide internal roads",
      "Well-demarcated plotting layout",
      "Power and water infrastructure planning",
      "Open areas and green buffers",
      "Easy access to arterial roads",
      "Pet-friendly environment",
      "Open community spaces",
    ],
    units: [{ type: "Residential plot", size: "4,000 sq ft", price: P("per-sqft", 5000) }],
    images: img("nrk-palmfield", 1),
    featured: true,
    listedOn: "2026-10-20",
  },
  {
    name: "Ruchi Lifescapes",
    slug: "ruchi-lifescapes",
    type: "villas",
    alsoTypes: ["plots"],
    developer: "Ruchi Realty",
    area: "Jhalariya, behind Shishukunj School",
    address: "Behind Shishukunj School, Jhalariya, Indore 452016",
    geo: { lat: 22.7491722, lng: 75.9613352 },
    corridor: "bypass",
    sizeRange: "1,400–10,000 sq ft",
    price: P("per-sqft", 5000),
    status: "under-development",
    reraNo: "[RERA NO.]",
    configuration: "Villas, row houses and plots",
    possession: "Select units available",
    about: [
      "Ruchi Lifescapes is a premium residential township offering thoughtfully designed villas and row houses, along with residential plots. It is created for families seeking space, privacy and long-term lifestyle value.",
      "Located in a fast-developing residential zone of Indore, it blends modern architecture with green surroundings, wide internal roads, quality construction and a peaceful community environment.",
    ],
    highlights: [
      "Premium villas in a well-planned township",
      "Low-density development for more privacy",
      "Wide internal roads and organised infrastructure",
      "Ideal for families looking for independent living",
      "Strong appreciation potential",
    ],
    features: [
      "Landscaped internal roads",
      "Gated community with security",
      "Dedicated parking",
      "Green open spaces and sit-out areas",
      "Underground utilities and drainage",
      "Open community spaces",
    ],
    units: [
      { type: "Villa / row house", size: "1,800–4,000 sq ft", price: P("total") },
      { type: "Residential plot", size: "1,400–10,000 sq ft", price: P("per-sqft", 5000) },
    ],
    images: img("ruchi-lifescapes", 3),
    videos: vid("ruchi-lifescapes", 4),
    youtube: "d6_EFdEGx4E",
    featured: true,
    listedOn: "2026-05-14",
    verify: ["developer", "price"],
  },
  {
    name: "Madhuvan by Micro Mitti",
    slug: "madhuvan",
    type: "plots",
    alsoTypes: ["villas"],
    developer: "Micro Mitti",
    area: "Balyakheda, RE3 Ring Road",
    address: "Balyakheda, RE3 Ring Road, near AB Bypass, Indore, Madhya Pradesh",
    geo: { lat: 22.7906432, lng: 75.9661353 },
    corridor: "bypass",
    sizeRange: "Plots ~1,250 sq ft",
    price: P("per-sqft", 8000),
    status: "under-development",
    reraNo: "[RERA NO.]",
    configuration: "Luxury plots and villas, forest-concept township",
    about: [
      "Madhuvan by Micro Mitti is a forest-concept luxury township for those who value nature, space and sustainable living. Inspired by eco-friendly principles, it blends modern infrastructure with lush green surroundings, away from city congestion.",
      "Planned for low density and long-term livability across about 30 acres, with green corridors, landscaped central plazas and community-oriented planning. Typical plots are about 1,250 sq ft, designed to feel like about 2,400 sq ft.",
    ],
    highlights: [
      "Forest-inspired township with abundant greenery",
      "Low-density planning for privacy and ventilation",
      "Eco-friendly, sustainable development",
      "Premium plotted development with modern infrastructure",
      "Ideal for custom-built luxury homes",
    ],
    features: [
      "Forest-centric layout with green buffer zones",
      "Award-winning township planning and clubhouse",
      "Landscaped courtyards and recreation spaces",
      "Underground utility cabling",
      "Modern waste management",
      "24×7 power & water",
      "CCTV monitoring and security",
    ],
    facts: [
      { label: "Spread", value: "About 30 acres" },
      { label: "Families", value: "About 450 planned" },
    ],
    units: [
      { type: "Residential plot", size: "~1,250 sq ft", price: P("per-sqft", 8000) },
      { type: "Luxury villa", size: "[SIZE]", price: P("total") },
    ],
    images: img("madhuvan", 9),
    videos: vid("madhuvan", 3),
    featured: true,
    listedOn: "2026-11-02",
    verify: ["status", "price"],
  },
  {
    name: "Oscar Palace",
    slug: "oscar-palace",
    type: "apartments",
    developer: "Ruchi Realty",
    area: "RE3, Jhalariya",
    address: "RE3 Jhalariya, behind Ruchi Lifescapes, Hingoniya, Indore",
    geo: { lat: 22.7498287, lng: 75.9724953 },
    corridor: "bypass",
    sizeRange: "[SIZE RANGE]",
    price: P("per-sqft", 8500),
    status: "under-development",
    reraNo: "[RERA NO.]",
    configuration: "2 BHK & 3 BHK apartments",
    about: [
      "Oscar Palace by Ruchi Realty is a premium residential development at RE3 Jhalariya, behind Ruchi Lifescapes in Indore. It combines modern architecture with a peaceful residential environment, ideal for families seeking comfort and convenience.",
      "With a focus on quality construction and smart living spaces, Oscar Palace balances luxury and function, with good connectivity to AB Road and the Bypass.",
    ],
    highlights: [
      "Prime location in fast-growing Jhalariya",
      "Developed by the trusted Ruchi Realty brand",
      "Peaceful surroundings in a premium neighbourhood",
      "Smartly designed layouts for modern living",
      "Good investment potential",
    ],
    features: [
      "Gated community with security",
      "Landscaped gardens and green areas",
      "Dedicated parking",
      "24×7 water supply and power backup",
      "Close to schools, hospitals and malls",
    ],
    images: img("oscar-palace", 2),
    listedOn: "2026-02-10",
    verify: ["type", "status", "price", "size"],
  },
  {
    name: "Oscar Sanctuary",
    slug: "oscar-sanctuary",
    type: "plots",
    developer: "Ruchi Realty (Oscar Group)",
    area: "Ralamandal, AB Bypass Road",
    address: "Ralamandal, AB Bypass Road, Indore, Madhya Pradesh",
    geo: { lat: 22.6249455, lng: 75.9364264 },
    corridor: "bypass",
    sizeRange: "1,000–3,400 sq ft",
    price: P("per-sqft", 3600),
    status: "under-development",
    reraNo: "[RERA NO.]",
    configuration: "Residential plots, lifestyle community",
    about: [
      "Oscar Sanctuary is a premium plotted project for buyers who want peaceful living with long-term investment value. Planned around open spaces, organised layouts and future-ready infrastructure, it is ideal for building a custom home in a serene yet connected location.",
      "Set in one of Indore's emerging residential belts near Ralamandal, it balances nature, accessibility and modern living.",
    ],
    highlights: [
      "Premium plotted development in a growth corridor",
      "Well-demarcated plots with a planned layout",
      "Ideal for custom home construction",
      "Strong appreciation potential",
      "Suitable for families and long-term investors",
    ],
    features: ["Lush green surroundings", "Community-focused plot layouts", "Open spaces", "Easy connectivity to Indore's commercial hubs"],
    units: [{ type: "Residential plot", size: "1,000–3,400 sq ft", price: P("per-sqft", 3600) }],
    images: img("oscar-sanctuary", 6),
    videos: vid("oscar-sanctuary", 2),
    featured: true,
    listedOn: "2026-04-18",
  },
];

export function hasType(p: Project, t: ProjectType) {
  return p.type === t || !!p.alsoTypes?.includes(t);
}

export const typeLabels: Record<ProjectType, string> = {
  plots: "Plots",
  villas: "Villas",
  apartments: "Apartments",
  commercial: "Commercial",
};

export const statusLabels: Record<ProjectStatus, string> = {
  "new-launch": "New launch",
  "under-development": "Under development",
  "ready-to-move": "Ready to move",
};

export const budgetOptions = [
  { id: "u50", label: "Under ₹50 L", min: 0, max: 50_00_000 },
  { id: "50-1", label: "₹50 L – ₹1 Cr", min: 50_00_000, max: 1_00_00_000 },
  { id: "1-2", label: "₹1 Cr – ₹2 Cr", min: 1_00_00_000, max: 2_00_00_000 },
  { id: "2p", label: "Above ₹2 Cr", min: 2_00_00_000, max: Infinity },
] as const;

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function similarProjects(p: Project, n = 3) {
  const sameCorridor = projects.filter((x) => x.slug !== p.slug && x.corridor === p.corridor);
  const sameType = projects.filter((x) => x.slug !== p.slug && hasType(x, p.type) && x.corridor !== p.corridor);
  return [...sameCorridor, ...sameType].slice(0, n);
}
