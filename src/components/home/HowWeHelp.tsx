import Image from "next/image";
import Link from "next/link";
import { serviceHref, serviceMeta } from "@/content/services/meta";
import { servicesBento as bento } from "@/content/home";
import { RevealItem, Stagger } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

/**
 * Card colours follow the reference (teal, navy, sand, sky blue, pink, blue), each deepened just enough
 * for white 12–24px text to pass WCAG AA (≥4.5:1).
 */
const colour: Record<string, string> = {
  "home-loans": "#9a6246",
  "legal-documents": "#1f7ba3",
  "emi-calculator": "#457776",
  "property-valuation": "#b84a5e",
  "resale-assistance": "#1c74b8",
  all: "#18202b",
};

/**
 * Bento layout (≥1024px, 4 columns × rows 230 / 70 / 230):
 *  [ wide  ][tall][tall]
 *  [tall][tall][ wide  ]
 */
const place = [
  { cls: "lg:col-start-1 lg:col-span-2 lg:row-start-1", wide: true },
  { cls: "lg:col-start-3 lg:row-start-1 lg:row-span-2", wide: false },
  { cls: "lg:col-start-4 lg:row-start-1 lg:row-span-2", wide: false },
  { cls: "lg:col-start-1 lg:row-start-2 lg:row-span-2", wide: false },
  { cls: "lg:col-start-2 lg:row-start-2 lg:row-span-2", wide: false },
  { cls: "lg:col-start-3 lg:col-span-2 lg:row-start-3", wide: true },
];

/** Every service that has its own page, then "All services". Each card links to its page. */
const cards = [
  ...serviceMeta.map((s) => ({ key: s.slug, title: s.title, href: serviceHref(s.slug), ...bento.cards[s.slug] })),
  { key: "all", ...bento.all },
];

export function HowWeHelp() {
  return (
    <section aria-labelledby="services-home-title" className="pb-14 pt-8 lg:pb-20 lg:pt-10">
      <div className="container-site">
        <h2 id="services-home-title" className="text-[36px] font-extrabold leading-tight tracking-[-0.02em] text-ink md:text-[44px]">
          {bento.title}
        </h2>
        <p className="mt-3 max-w-[460px] text-[16px] leading-[1.6] text-body md:text-[17px]">{bento.intro}</p>

        <Stagger className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-[230px_70px_230px] lg:gap-6">
          {cards.slice(0, place.length).map((card, i) => {
            const c = colour[card.key] ?? "#16161d";
            const { cls, wide } = place[i];
            // Solid colour behind the text, fading out to reveal the photo
            const wash = wide
              ? `linear-gradient(90deg, ${c} 0%, ${c} 40%, ${c}00 82%)`
              : `linear-gradient(180deg, ${c} 0%, ${c} 42%, ${c}00 80%)`;

            return (
              <RevealItem key={card.key} className={cn(wide && "sm:col-span-2", cls)}>
                <Link
                  href={card.href}
                  prefetch
                  className="group relative flex h-[240px] w-full flex-col overflow-hidden rounded-[10px] p-6 text-left shadow-[0_10px_30px_rgba(22,22,29,0.12)] transition-transform duration-300 ease-out-premium hover:-translate-y-1 sm:h-[260px] lg:h-full"
                  style={{ backgroundColor: c }}
                >
                  <Image
                    src={card.image}
                    alt=""
                    fill
                    sizes={wide ? "(min-width: 1024px) 600px, 100vw" : "(min-width: 1024px) 300px, (min-width: 640px) 50vw, 100vw"}
                    className={cn("object-cover transition-transform duration-700 ease-out-premium group-hover:scale-105", wide ? "object-right" : "object-bottom")}
                  />
                  <span className="absolute inset-0" style={{ background: wash }} aria-hidden="true" />
                  <span className="relative text-[12px] font-semibold uppercase tracking-[0.12em] text-white">{card.title}</span>
                  <span className="relative mt-3 max-w-[15ch] text-[22px] font-extrabold leading-[1.2] tracking-[-0.01em] text-white md:text-[24px]">{card.headline}</span>
                  <span
                    className="relative mt-auto inline-flex self-start rounded-[6px] bg-white px-4 py-2 text-[14px] font-bold shadow-[0_4px_12px_rgba(0,0,0,0.12)]"
                    style={{ color: c }}
                  >
                    {card.cta}
                    <span className="sr-only">: {card.title}</span>
                  </span>
                </Link>
              </RevealItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
