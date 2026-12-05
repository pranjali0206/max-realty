import Image from "next/image";
import type { ProjectType } from "@/data/projects";
import { cn } from "@/lib/cn";

const palettes = [
  ["#FFE3E4", "#FFF6F6", "#F9C2C5"],
  ["#F3F2F4", "#FAF8F8", "#E4E4EA"],
  ["#FFF4F4", "#FFFFFF", "#F38C91"],
  ["#EEEEF2", "#FFF6F6", "#F9C2C5"],
];

function hash(s: string) {
  let h = 0;
  for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return h;
}

/**
 * Real project photo when `src` is given; otherwise a calm illustrated placeholder
 * (clearly labelled) so layouts can be reviewed before renders arrive.
 */
export function ProjectImage({
  src,
  alt,
  type,
  seed,
  className,
  sizes = "(min-width: 1024px) 384px, (min-width: 640px) 50vw, 100vw",
  priority,
  label = true,
}: {
  src?: string;
  alt: string;
  type: ProjectType;
  seed: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  label?: boolean;
}) {
  if (src) {
    return (
      <div className={cn("relative overflow-hidden bg-n-100", className)}>
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover transition-transform duration-700 ease-out-premium group-hover:scale-[1.04]" />
      </div>
    );
  }
  const h = hash(seed);
  const [a, b, c] = palettes[h % palettes.length];
  const sunX = 60 + (h % 220);
  return (
    <div role="img" aria-label={`${alt} (placeholder until project photos are added)`} className={cn("relative overflow-hidden", className)} style={{ background: `linear-gradient(180deg, ${b} 0%, ${a} 100%)` }}>
      <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 h-full w-full transition-transform duration-700 ease-out-premium group-hover:scale-[1.04]" aria-hidden="true">
        <circle cx={sunX} cy="78" r="30" fill={c} opacity="0.55" />
        <path d="M0 210 Q 100 180 200 200 T 400 190 V300 H0Z" fill="#fff" opacity="0.7" />
        {type === "plots" && <Plots />}
        {type === "villas" && <Villas />}
        {type === "apartments" && <Towers />}
        {type === "commercial" && <Commercial />}
        <path d="M0 262 H400 V300 H0Z" fill="#FAF8F8" />
      </svg>
      {label && (
        <span className="absolute bottom-3 right-3 rounded-full bg-white/80 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-muted backdrop-blur">
          Photo coming soon
        </span>
      )}
    </div>
  );
}

const stroke = { stroke: "#16161D", strokeOpacity: 0.18, strokeWidth: 1.5, fill: "none" } as const;

function Tree({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <line x1="0" y1="0" x2="0" y2="-14" stroke="#A3151D" strokeOpacity="0.35" strokeWidth="2" />
      <circle cx="0" cy="-22" r="11" fill="#1E8E4E" opacity="0.22" />
    </g>
  );
}

function Plots() {
  return (
    <g>
      <path d="M40 262 L120 205 H300 L370 262Z" fill="#fff" />
      {[0, 1, 2, 3].map((i) => (
        <line key={`v${i}`} x1={120 + i * 60} y1="205" x2={70 + i * 90} y2="262" {...stroke} />
      ))}
      <line x1="95" y1="228" x2="335" y2="228" {...stroke} />
      <path d="M196 205 L180 262" stroke="#EC1824" strokeOpacity="0.4" strokeWidth="2" strokeDasharray="4 6" />
      <Tree x={60} y={250} />
      <Tree x={350} y={252} s={1.2} />
      <Tree x={318} y={212} s={0.8} />
      <Tree x={108} y={214} s={0.8} />
    </g>
  );
}

function House({ x, s = 1 }: { x: number; s?: number }) {
  return (
    <g transform={`translate(${x} 262) scale(${s})`}>
      <path d="M0 0 V-44 L30 -68 L60 -44 V0Z" fill="#fff" stroke="#16161D" strokeOpacity="0.16" strokeWidth="1.5" />
      <path d="M-6 -40 L30 -72 L66 -40" fill="none" stroke="#EC1824" strokeOpacity="0.55" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="22" y="-24" width="16" height="24" fill="#F3F2F4" />
      <rect x="8" y="-38" width="10" height="10" fill="#F3F2F4" />
      <rect x="42" y="-38" width="10" height="10" fill="#F3F2F4" />
    </g>
  );
}

function Villas() {
  return (
    <g>
      <House x={50} s={0.85} />
      <House x={150} s={1.1} />
      <House x={270} s={0.95} />
      <Tree x={130} y={262} />
      <Tree x={250} y={262} s={1.1} />
      <Tree x={370} y={262} s={0.9} />
    </g>
  );
}

function Towers() {
  const t = [
    { x: 90, w: 60, h: 150 },
    { x: 165, w: 70, h: 190 },
    { x: 250, w: 60, h: 130 },
  ];
  return (
    <g>
      {t.map((b, i) => (
        <g key={i}>
          <rect x={b.x} y={262 - b.h} width={b.w} height={b.h} fill="#fff" stroke="#16161D" strokeOpacity="0.16" strokeWidth="1.5" />
          {Array.from({ length: Math.floor(b.h / 22) }, (_, r) => (
            <g key={r}>
              <rect x={b.x + 10} y={262 - b.h + 12 + r * 22} width={b.w / 2 - 15} height="10" fill="#F3F2F4" />
              <rect x={b.x + b.w / 2 + 5} y={262 - b.h + 12 + r * 22} width={b.w / 2 - 15} height="10" fill={r % 3 === 1 ? "#FFE3E4" : "#F3F2F4"} />
            </g>
          ))}
        </g>
      ))}
      <Tree x={70} y={262} />
      <Tree x={330} y={262} s={1.2} />
    </g>
  );
}

function Commercial() {
  return (
    <g>
      <rect x="70" y="150" width="260" height="112" fill="#fff" stroke="#16161D" strokeOpacity="0.16" strokeWidth="1.5" />
      <rect x="70" y="150" width="260" height="14" fill="#EC1824" opacity="0.5" />
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x={84 + i * 50} y="180" width="36" height="34" fill="#F3F2F4" />
      ))}
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={`s${i}`} x={84 + i * 50} y="224" width="36" height="38" fill={i === 2 ? "#FFE3E4" : "#EEEEF2"} />
      ))}
      <Tree x={50} y={262} />
      <Tree x={355} y={262} />
    </g>
  );
}
