import type { CSSProperties } from "react";
import Image from "next/image";
import { CalendarDays, MapPin, ShieldCheck, type LucideIcon } from "lucide-react";
import { hero } from "@/content/hero";
import { categories } from "@/data/categories";
import { cn } from "@/lib/cn";
import { devanagariSerif, playfair } from "./hero/fonts";
import { HeroCtas } from "./hero/HeroCtas";
import { HexInfographic } from "./hero/HexInfographic";

/** CSS intro delay (see .hh-* / .hx-* in globals.css) */
const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

const trustIcons: LucideIcon[] = [ShieldCheck, MapPin, CalendarDays];

/** Twinkling sparkles around the headline (position as % of the H1 box) */
const sparkles = [
  { left: "62%", top: "-10%", size: 22, delay: 0 },
  { left: "90%", top: "8%", size: 14, delay: 900 },
  { left: "71%", top: "64%", size: 18, delay: 1700 },
  { left: "-3%", top: "58%", size: 12, delay: 2500 },
];

/**
 * Home hero. Desktop: honeycomb infographic high in the top-left; headline, Hindi quote, story, CTAs and
 * trust row centred in the right column (a hero statement, not a left-aligned paragraph). Mobile order: headline → honeycomb →
 * Hindi quote → story → CTAs → trust row (that is also the DOM order).
 * Copy: src/content/hero.ts · Categories: src/data/categories.ts
 */
export function HeroHub() {
  const { headline, about, quote, ctas, trust, image } = hero;

  return (
    <section aria-labelledby="hero-title" className={cn("hh relative isolate overflow-hidden pt-16 lg:pt-20", playfair.variable, devanagariSerif.variable)}>
      <Backdrop />

      <div className="container-site grid gap-8 pb-36 pt-8 md:pb-56 md:pt-12 lg:min-h-[calc(100svh-80px)] lg:grid-cols-[1.08fr_1fr] lg:grid-rows-[0.3fr_auto_auto_auto_auto_auto_1fr] lg:gap-x-8 lg:gap-y-0 lg:pb-[250px] lg:pt-2">
        {/* Headline (first on phones) */}
        <div className="mx-auto w-full max-w-[600px] text-center lg:col-start-2 lg:row-start-2">
          <h1 id="hero-title" className="hh-h1 relative">
            <span className="hh-mask">
              <span className="hh-line hh-intro" style={d(100)}>
                {headline.line1}
              </span>
            </span>
            <span className="hh-mask">
              <span className="hh-line hh-intro" style={d(220)}>
                {headline.line2Lead} <span className="hh-reality">{headline.accent}</span>
              </span>
            </span>
            {/* one shared gradient for the sparkles */}
            <svg className="absolute h-0 w-0" aria-hidden="true">
              <defs>
                <linearGradient id="hx-spark-grad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#ffd1d5" />
                  <stop offset="0.5" stopColor="#ff5a66" />
                  <stop offset="1" stopColor="#e51b27" />
                </linearGradient>
              </defs>
            </svg>
            {sparkles.map((s) => (
              <Sparkle key={s.left + s.top} {...s} />
            ))}
          </h1>
          <span className="hh-rule hh-intro mx-auto mt-5 block h-[3px] w-28 rounded-full" aria-hidden="true" />
        </div>

        {/* Honeycomb (second on phones, left column on desktop) */}
        {/* sits high and out towards the top-left corner */}
        <div className="relative mx-auto w-full max-w-[600px] max-md:-my-6 lg:col-start-1 lg:row-span-7 lg:row-start-1 lg:-ml-12 lg:-mt-2 lg:self-start xl:-ml-20">
          <HexInfographic categories={categories} image={image.src} imageAlt={image.alt} />
        </div>

        {/* Hindi quote */}
        <p
          lang="hi"
          className="hh-up hh-intro hh-hindi mx-auto w-full max-w-[600px] text-center text-[clamp(20px,5.5vw,26px)] font-semibold leading-[1.35] text-red-500 [text-wrap:balance] md:text-[32px] lg:col-start-2 lg:row-start-3 lg:mt-7 lg:text-[30px] xl:text-[33px]"
          style={d(560)}
        >
          <span className="mr-2 align-[-0.15em] font-[family-name:var(--font-playfair)] text-[1.4em] leading-none" aria-hidden="true">
            “
          </span>
          {quote.hindi}
          <span className="ml-2 align-[-0.15em] font-[family-name:var(--font-playfair)] text-[1.4em] leading-none" aria-hidden="true">
            ”
          </span>
        </p>

        {/* Story */}
        <p className="hh-rise hh-intro mx-auto w-full max-w-[520px] text-center text-[16px] leading-[1.7] text-body md:text-[18px] lg:col-start-2 lg:row-start-4 lg:mt-6" style={d(620)}>
          {about}
        </p>

        <div className="hh-up hh-intro mx-auto w-full max-w-[600px] lg:col-start-2 lg:row-start-5 lg:mt-8" style={d(710)}>
          <HeroCtas primary={ctas.primary} secondary={ctas.secondary} />
        </div>

        <ul
          className="hh-up hh-intro mx-auto flex w-full max-w-[600px] flex-wrap items-center justify-center gap-x-6 gap-y-3 text-[15px] font-medium text-ink md:text-[16px] lg:col-start-2 lg:row-start-6 lg:mt-8"
          style={d(790)}
        >
          {trust.map((t, i) => {
            const Icon = trustIcons[i] ?? ShieldCheck;
            return (
              <li key={t} className={cn("flex items-center gap-2.5", i > 0 && "sm:border-l sm:border-[#ddd6d6] sm:pl-6")}>
                <Icon className="h-5 w-5 shrink-0 text-red-500" strokeWidth={2} aria-hidden="true" />
                {t}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/** A 4-point sparkle that twinkles (decorative) */
function Sparkle({ left, top, size, delay }: { left: string; top: string; size: number; delay: number }) {
  return (
    <svg className="hx-spark pointer-events-none absolute" style={{ left, top, width: size, height: size, "--d": `${delay}ms` } as CSSProperties} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 0 C 13 8 16 11 24 12 C 16 13 13 16 12 24 C 11 16 8 13 0 12 C 8 11 11 8 12 0 Z" fill="url(#hx-spark-grad)" />
    </svg>
  );
}

/** Background: faint grid, pale arcs top-right, a faded skyline on the right, a red wave along the bottom. */
function Backdrop() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
      <div className="hh-grid absolute inset-0" />
      <span className="absolute -right-[18%] -top-[42%] aspect-square w-[62%] rounded-full border border-[#f2e7e7]" />
      <span className="absolute -right-[8%] -top-[30%] aspect-square w-[46%] rounded-full border border-[#f6eeee]" />
      <div className="hx-skyline absolute bottom-0 right-0 hidden h-[78%] w-[52%] md:block">
        <Image src="/projects/emerald-world-park/01.webp" alt="" fill sizes="50vw" className="object-cover object-bottom" />
      </div>

      {/* red wave along the bottom (client's image, grey background removed), stretched to the full width */}
      <div className="absolute inset-x-0 bottom-0 h-[110px] md:h-[200px] lg:h-[260px]">
        <Image src="/images/hero/hero-red-wave.webp" alt="" fill sizes="100vw" className="object-fill" />
      </div>
    </div>
  );
}
