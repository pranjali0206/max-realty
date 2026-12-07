import Image from "next/image";
import { AccentWord } from "@/components/ui/AccentWord";
import { Stagger, RevealItem } from "@/components/ui/Reveal";
import { playfair } from "@/components/home/hero/fonts";
import { cn } from "@/lib/cn";
import { EnquireButton } from "./Enquiry";

/**
 * Closing CTA box (compact): hands fitting the last tiles into a house-shaped opening on a sunlit wall (a family's shadow inside), dark-brown text on the left, one button.
 * Default copy is the client's (2026-12-07): "Don't Just Imagine. Experience It." Pages may pass their own heading and line.
 * Phones: text on a warm panel, photo below. Desktop: the photo spreads across the whole box; only a light wash sits behind the text.
 */
export function CtaStrip({
  title = "Don't Just Imagine. ",
  accent = "Experience It.",
  sub = "Your dream property is just one visit away.",
  points = ["Free Site Visit", "Hassle-Free Scheduling"],
  button = "Book a Free Visit",
  project,
}: {
  title?: string;
  accent?: string;
  sub?: string;
  /** Short promises under the line, shown with a divider between them */
  points?: string[];
  button?: string;
  project?: string;
}) {
  // Short headings ("Walk the site with us.") sit on one line; longer ones put the accent on its own line
  // ("Don't Just Imagine." / "Experience It.").
  const oneLine = (title + accent).length <= 28;
  return (
    <section className={cn("px-4 py-16 md:px-6 lg:py-20", playfair.variable)}>
      <div className="relative isolate mx-auto flex max-w-[1200px] flex-col overflow-hidden rounded-lg bg-[#ead4bd] lg:min-h-[420px] lg:justify-center">
        <div className="relative order-2 h-[220px] sm:h-[300px] lg:absolute lg:inset-0 lg:order-none lg:h-auto">
          <Image
            src="/images/cta/cta-house-tiles.webp"
            alt="Hands fitting the last tiles into a house-shaped opening on a sunlit wall, a family's shadow celebrating inside"
            fill
            sizes="(min-width: 1248px) 1200px, 100vw"
            className="-z-10 object-cover object-[80%_40%] lg:object-[center_25%]"
          />
          <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#ead4bd] to-transparent lg:hidden" aria-hidden="true" />
        </div>
        <div
          className="absolute inset-0 -z-[5] hidden bg-[linear-gradient(90deg,rgba(234,212,189,0.5)_0%,rgba(234,212,189,0.35)_28%,rgba(234,212,189,0)_44%)] lg:block"
          aria-hidden="true"
        />

        <Stagger className="relative order-1 flex flex-col items-start px-6 pb-6 pt-10 text-left md:px-12 lg:order-none lg:max-w-[720px] lg:px-16 lg:py-14">
          <RevealItem>
            <h2 className={cn("t-h2 text-[#3b2314]", oneLine && "whitespace-nowrap max-sm:!text-[7.2vw]")}>
              {title}
              {!oneLine && <br />}
              <AccentWord color="font-[family-name:var(--font-playfair)] italic font-semibold text-[#8a4a1f]">{accent}</AccentWord>
            </h2>
          </RevealItem>
          <RevealItem>
            <p className="mt-3 text-[17px] leading-[1.6] text-[#5a3a22]">{sub}</p>
          </RevealItem>
          {points.length > 0 && (
            <RevealItem>
              <ul className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-[14px] font-semibold text-[#6b4426]">
                {points.map((p, i) => (
                  <li key={p} className="flex items-center gap-3">
                    {i > 0 && <span className="h-4 w-px bg-[#8a4a1f]/50" aria-hidden="true" />}
                    {p}
                  </li>
                ))}
              </ul>
            </RevealItem>
          )}
          <RevealItem className="mt-7">
            <EnquireButton size="lg" magnetic project={project}>
              {button}
            </EnquireButton>
          </RevealItem>
        </Stagger>
      </div>
    </section>
  );
}
