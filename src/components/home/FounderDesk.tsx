import { Quote, User } from "lucide-react";
import { site } from "@/data/site";
import { Reveal, Stagger, RevealItem } from "@/components/ui/Reveal";
import { Backdrop } from "@/components/layout/Backdrop";

export function FounderDesk() {
  return (
    <section className="section-y relative isolate overflow-hidden">
      <Backdrop glows="left" />
      <div className="container-site grid items-center gap-12 lg:grid-cols-12 lg:gap-6">
        <Reveal className="lg:col-span-5">
          <figure className="relative mx-auto max-w-[440px] lg:mx-0">
            <div className="relative aspect-[4/5] overflow-hidden rounded-lg border border-n-150 bg-gradient-to-b from-red-50 to-n-50 shadow-card">
              <div className="bg-grid absolute inset-0 opacity-60" aria-hidden="true" />
              <div className="absolute inset-0 grid place-items-center text-center">
                <div>
                  <span className="mx-auto grid h-24 w-24 place-items-center rounded-full border border-pinkline bg-white text-red-500">
                    <User className="h-10 w-10" strokeWidth={1.5} />
                  </span>
                  <p className="mt-4 text-sm font-semibold text-muted">[FOUNDER PHOTO]</p>
                </div>
              </div>
            </div>
            <figcaption className="absolute -bottom-6 left-6 right-6 rounded-md border border-n-150 bg-white px-6 py-4 shadow-card">
              <p className="text-[17px] font-bold">{site.founder}</p>
              <p className="text-sm text-muted">Founder, Max Realty · since {site.founded}</p>
            </figcaption>
          </figure>
        </Reveal>

        <Stagger className="lg:col-span-6 lg:col-start-7">
          <RevealItem>
            <p className="t-eyebrow text-muted">
              <span className="mr-2 inline-block h-1.5 w-1.5 -translate-y-px rounded-full bg-red-500 align-middle" />
              From the founder
            </p>
          </RevealItem>
          <RevealItem>
            <Quote className="mt-8 h-10 w-10 text-red-500" strokeWidth={1.5} aria-hidden="true" />
            <blockquote className="mt-4 text-[26px] font-bold leading-[1.35] tracking-[-0.02em] text-ink md:text-[30px]">
              [FOUNDER MESSAGE: 3–4 lines in Prashant&apos;s voice on why Max Realty started in 2014, what &ldquo;verified&rdquo; means to the team, and the promise to every family who buys through us.]
            </blockquote>
          </RevealItem>
          <RevealItem>
            <div className="mt-8 flex items-center gap-4">
              <span className="h-px w-12 bg-red-500" aria-hidden="true" />
              <p className="font-script text-[28px] text-ink">{site.founder}</p>
            </div>
            <p lang="hi" className="hindi mt-4">
              {site.hindiLine}
            </p>
          </RevealItem>
        </Stagger>
      </div>
    </section>
  );
}
