import Image from "next/image";
import { quoteBanner as q } from "@/content/home";
import { playfair } from "@/components/home/hero/fonts";
import { cn } from "@/lib/cn";

/**
 * Full-width photo with a Max Realty quote set in the photo's blank white band.
 * Art-directed: portrait photo below 768px, landscape photo from 768px (the hidden one is lazy, so never fetched).
 * Band position (measured on the photos): mobile 26–49% of the height, desktop 18.7–49.4%.
 * Desktop: quote in the band's left part, clear of the hand. Mobile: the arm crosses the band's left side
 * down to ~39%, so the quote sits in the clear strip below it (39–49% high, up to 55% wide).
 */
export function QuoteBanner() {
  return (
    <section aria-label="A word from Max Realty" className={cn("pb-6 md:pb-8", playfair.variable)}>
      <div className="container-site">
        <figure className="relative mx-auto max-w-[1100px] overflow-hidden rounded-[14px]">
          <Image src={q.mobile.src} alt={q.alt} width={q.mobile.width} height={q.mobile.height} sizes="100vw" className="block h-auto w-full md:hidden" />
          <Image src={q.desktop.src} alt={q.alt} width={q.desktop.width} height={q.desktop.height} sizes="(min-width: 1248px) 1100px, 92vw" className="hidden h-auto w-full md:block" />

          <blockquote className="absolute left-[4%] top-[40%] w-[50%] md:top-[22%] md:w-[36%]">
            <p className="font-[family-name:var(--font-playfair)] text-[clamp(13px,3.6vw,16px)] font-semibold leading-[1.18] md:leading-[1.22] tracking-[-0.01em] text-ink md:text-[clamp(24px,3.1vw,40px)]">
              “{q.quote}”
            </p>
            <footer className="mt-1 whitespace-nowrap text-[10px] font-bold uppercase tracking-[0.08em] text-red-600 md:mt-4 md:text-[14px] md:tracking-[0.12em]">— {q.by}</footer>
          </blockquote>
        </figure>
      </div>
    </section>
  );
}
