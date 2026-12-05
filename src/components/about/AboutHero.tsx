import Image from "next/image";
import { Breadcrumb } from "@/components/layout/PageHeader";
import { devanagariSerif, playfair } from "@/components/home/hero/fonts";
import { cn } from "@/lib/cn";

/**
 * "Our Story" hero. The family-on-the-balcony photo sits on the left; its sky side fades into a background
 * painted from the photo's own sky (blue-grey → lavender → cream → gold), so the text reads as written on
 * the sky. On phones the photo comes first and fades into the same warm sky below it.
 */
const SKY = "linear-gradient(180deg,#71859f 0%,#94a1b6 20%,#bdb6bc 36%,#d9c6bb 52%,#ecd0b4 68%,#f8d6a6 84%,#f6c97e 100%)";

export function AboutHero() {
  return (
    <section aria-labelledby="page-title" className={cn("relative isolate overflow-hidden pt-16 lg:pt-20", playfair.variable, devanagariSerif.variable)}>
      <div className="relative lg:min-h-[max(660px,calc(100svh-80px))]" style={{ background: SKY }}>
        {/* photo: top block on phones, left half on desktop; the sky side feathers into the background */}
        <div className="relative h-[440px] [mask-image:linear-gradient(180deg,#000_62%,transparent)] sm:h-[560px] lg:absolute lg:inset-y-0 lg:left-0 lg:h-auto lg:w-[54%] lg:[mask-image:linear-gradient(90deg,#000_52%,transparent_98%)]">
          <Image
            src="/images/about/our-story-family-sunset.webp"
            alt="A smiling family of four on the balcony of their new home at sunset."
            fill
            sizes="(min-width: 1024px) 54vw, 100vw"
            loading="eager"
            fetchPriority="high"
            className="object-cover object-[30%_62%]"
          />
        </div>

        {/* soft warm glow behind the text so it always reads, whatever the sky colour */}
        <div
          className="pointer-events-none absolute inset-y-0 right-0 hidden w-[60%] bg-[radial-gradient(ellipse_at_60%_48%,rgba(255,244,232,0.55),rgba(255,244,232,0)_62%)] lg:block"
          aria-hidden="true"
        />

        <div className="container-site relative grid pb-16 lg:min-h-[inherit] lg:grid-cols-2 lg:items-center lg:py-20">
          <div className="-mt-24 sm:-mt-28 lg:col-start-2 lg:mt-0 lg:pl-6 xl:pl-10">
            <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Our Story" }]} tone="sky" />

            <p className="mt-6 flex items-center gap-3 text-[12px] font-bold uppercase tracking-[0.18em] text-[#7a1018] md:text-[13px]">
              <span className="h-px w-8 bg-[#7a1018]" aria-hidden="true" />
              Our story · Since 2014
            </p>

            {/* the headline steps in and out, line by line */}
            <h1
              id="page-title"
              className="mt-4 font-[family-name:var(--font-playfair)] text-[clamp(38px,10.5vw,50px)] font-semibold leading-[1.04] tracking-[-0.015em] text-[#14203a] md:text-[clamp(50px,4.6vw,66px)]"
            >
              <span className="block">For twelve years,</span>
              <span className="block pl-[1.6em]">we&apos;ve helped</span>
              <span className="block pl-[0.6em]">Indore families</span>
              <em className="block pl-[2.2em] font-semibold text-[#9f1420]">come home.</em>
            </h1>

            <figure className="mt-7 max-w-[500px] pl-[6%] md:pl-[10%]">
              <blockquote>
                <p lang="hi" className="font-[family-name:var(--font-deva-serif)] text-[21px] font-semibold leading-[1.45] text-[#7a1018] md:text-[25px]">
                  “घर ईंटों से नहीं, अपनों के सपनों से बनता है।”
                </p>
                <p className="mt-1.5 text-[14px] italic text-[#3a3f52] md:text-[15px]">A home isn&apos;t built from bricks. It&apos;s built from the dreams of the people you love.</p>
              </blockquote>
            </figure>

            <p className="mt-6 max-w-[500px] text-[16px] leading-[1.7] text-[#2b3145] md:text-[17px]">
              We&apos;re an Indore brokerage, and we only sell new projects from developers we trust: plots, villas, apartments and commercial spaces. We&apos;ve
              stayed small on purpose, so every family gets our full attention, from the first visit to the registry.
            </p>

            {/* what we've done, in three figures; set a step in */}
            <dl className="mt-7 flex max-w-[500px] gap-6 pl-[4%] sm:gap-9 md:pl-[8%]">
              {[
                { n: "12+", l: "years in Indore" },
                { n: "100+", l: "deals closed" },
                { n: "4", l: "growth corridors" },
              ].map((s, i) => (
                <div key={s.l} className={cn("border-t border-[#14203a]/25 pt-2.5", i === 1 && "translate-y-3")}>
                  <dt className="sr-only">{s.l}</dt>
                  <dd className="font-[family-name:var(--font-playfair)] text-[30px] font-semibold leading-none text-[#14203a] md:text-[36px]">{s.n}</dd>
                  <dd className="mt-1.5 text-[12px] font-semibold uppercase tracking-[0.12em] text-[#4a3a3c]" aria-hidden="true">
                    {s.l}
                  </dd>
                </div>
              ))}
            </dl>

            <figure className="ml-[10%] mt-10 border-l-[3px] border-[#c8141f] pl-5 md:ml-[16%]">
              <blockquote className="font-[family-name:var(--font-playfair)] text-[22px] italic leading-[1.35] text-[#14203a] md:text-[26px]">
                “Right property. Right price. Right advice.”
              </blockquote>
              <figcaption className="mt-2 text-[13px] font-semibold uppercase tracking-[0.14em] text-[#4a3a3c]">Our promise to you, since 2014</figcaption>
            </figure>
          </div>
        </div>

        {/* melt the bottom of the sky into the page */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-b from-transparent to-n-50" aria-hidden="true" />
      </div>
    </section>
  );
}
