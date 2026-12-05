import { Quote, Star } from "lucide-react";
import { testimonials } from "@/data/site";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { HScroll } from "@/components/ui/HScroll";

/** Placeholders only. Replace with real, permitted reviews (do not invent). */
export function Testimonials() {
  return (
    <section className="section-y bg-n-50">
      <div className="container-site">
        <SectionHeader eyebrow="Client stories" title="Families who {accent}" accent="bought right." intro="Real words from Max Realty clients, shared with their permission." />
      </div>
      <HScroll label="Client testimonials" className="mt-12">
        {testimonials.map((t) => (
          <figure key={t.id} className="flex w-[86%] shrink-0 snap-start flex-col rounded-lg border border-n-150 bg-white p-8 shadow-card sm:w-[400px]">
            <div className="flex items-center justify-between">
              <div className="flex gap-1" role="img" aria-label="Rating: [X] out of 5">
                {Array.from({ length: 5 }, (_, i) => (
                  <Star key={i} className="h-5 w-5 text-red-500" fill="currentColor" strokeWidth={0} />
                ))}
              </div>
              <Quote className="h-6 w-6 text-red-200" strokeWidth={1.8} aria-hidden="true" />
            </div>
            <blockquote className="mt-6 flex-1 text-[17px] leading-relaxed text-ink">{t.quote}</blockquote>
            <figcaption className="mt-8 flex items-center gap-4 border-t border-n-150 pt-6">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-red-50 text-[15px] font-bold text-red-700" aria-hidden="true">
                CN
              </span>
              <span>
                <span className="block font-bold">{t.name}</span>
                <span className="block text-sm text-muted">Bought at {t.project}</span>
              </span>
            </figcaption>
          </figure>
        ))}
      </HScroll>
    </section>
  );
}
