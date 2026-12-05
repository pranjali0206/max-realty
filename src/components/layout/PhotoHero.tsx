import Image from "next/image";
import { Breadcrumb, type Crumb } from "./PageHeader";
import { cn } from "@/lib/cn";

/** Deep navy that matches the "rent vs own" photo's own background, so contained photos blend in. */
const NAVY = "#051838";

export type HeroStat = { value: string; label: string };

/**
 * Full-width photo hero (projects list + project pages): navy on the left fading into the photo on the right,
 * a small tag, a big white headline, a short paragraph, square buttons, then a bracketed stats strip.
 * `fit="contain"` keeps a picture whole (e.g. one with text baked in) and feathers its left edge into the navy.
 */
export function PhotoHero({
  crumbs,
  tag,
  title,
  accent,
  intro,
  image,
  actions,
  stats,
}: {
  crumbs: Crumb[];
  tag: string;
  title: string;
  accent?: string;
  intro: string;
  image: { src: string; alt: string; fit?: "cover" | "contain"; position?: string; /** width/height, for fit="contain" */ aspect?: string };
  actions?: React.ReactNode;
  stats?: HeroStat[];
}) {
  const contain = image.fit === "contain";
  return (
    <section className="relative isolate pt-16 lg:pt-20" aria-labelledby="page-title">
      <div className="relative overflow-hidden lg:min-h-[640px]" style={{ backgroundColor: NAVY }}>
        {/* photo: top band on phones, right two-thirds on desktop */}
        <div
          style={contain ? ({ "--ar": image.aspect ?? "1" } as React.CSSProperties) : undefined}
          className={cn(
            "absolute inset-x-0 top-0 h-[300px] sm:h-[380px] lg:inset-y-0 lg:left-auto lg:h-auto",
            // contained photos: the box matches the picture's own aspect so the left-edge fade lands on the photo
            contain ? "[mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)] lg:aspect-[var(--ar)] lg:w-auto lg:max-w-[60%] lg:[mask-image:linear-gradient(90deg,transparent,#000_24%)]" : "lg:w-[68%]",
          )}
        >
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(min-width: 1024px) 68vw, 100vw"
            loading="eager"
            fetchPriority="high"
            className={contain ? "object-contain lg:object-right" : "object-cover"}
            style={image.position ? { objectPosition: image.position } : undefined}
          />
        </div>
        {/* navy wash: from the bottom on phones, from the left on desktop */}
        {!contain && (
          <div
            className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,24,56,0.15)_0px,rgba(5,24,56,0.55)_190px,#051838_300px)] sm:bg-[linear-gradient(180deg,rgba(5,24,56,0.15)_0px,rgba(5,24,56,0.55)_250px,#051838_380px)] lg:bg-[linear-gradient(90deg,#051838_0%,#051838_30%,rgba(5,24,56,0.86)_44%,rgba(5,24,56,0.35)_64%,rgba(5,24,56,0)_82%)]"
            aria-hidden="true"
          />
        )}

        <div className="container-site relative flex flex-col pb-14 pt-[280px] sm:pt-[360px] lg:min-h-[640px] lg:justify-center lg:py-20">
          <Breadcrumb items={crumbs} tone="dark" />
          <p className="mt-6 inline-flex self-start border-l-[3px] border-red-500 bg-white/10 px-4 py-2 text-[13px] font-semibold text-white md:text-[14px] lg:mt-10">
            {tag}
          </p>
          <h1
            id="page-title"
            className="mt-5 max-w-[640px] text-[clamp(36px,9vw,48px)] font-extrabold leading-[1.06] tracking-[-0.025em] text-white [text-wrap:balance] md:text-[clamp(48px,5.2vw,72px)]"
          >
            {title}
            {accent && <span className="text-[#ff6b72]"> {accent}</span>}
          </h1>
          <p className="mt-5 max-w-[540px] text-[16px] leading-[1.65] text-white/85 md:text-[18px]">{intro}</p>
          {actions && <div className="mt-8 flex flex-wrap gap-3">{actions}</div>}
        </div>
      </div>

      {stats && stats.length > 0 && (
        <div className="border-b border-n-150 bg-n-50">
          <ul className="container-site grid grid-cols-2 gap-y-8 py-8 md:grid-cols-4 md:py-10">
            {stats.map((s) => (
              <li key={s.label} className="flex flex-col items-center text-center">
                <span className="t-num whitespace-nowrap text-[clamp(22px,5.6vw,30px)] font-extrabold leading-none tracking-[-0.02em] text-red-600 md:text-[clamp(28px,2.8vw,40px)]">
                  <span className="font-light text-red-500" aria-hidden="true">
                    [{" "}
                  </span>
                  {s.value}
                  <span className="font-light text-red-500" aria-hidden="true">
                    {" "}]
                  </span>
                </span>
                <span className="mt-2 text-[14px] text-muted md:text-[15px]">{s.label}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}

/** Square hero buttons: filled red + outlined white. */
export const heroBtn = {
  primary:
    "inline-flex min-h-12 items-center justify-center gap-2 bg-red-600 px-6 text-[15px] font-bold text-white transition-colors hover:bg-red-700 focus-visible:outline-white md:min-h-14 md:px-7 md:text-[16px]",
  ghost:
    "inline-flex min-h-12 items-center justify-center gap-2 border border-white/80 px-6 text-[15px] font-bold text-white transition-colors hover:bg-white hover:text-[#051838] focus-visible:outline-white md:min-h-14 md:px-7 md:text-[16px]",
};
