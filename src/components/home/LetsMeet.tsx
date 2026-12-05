import { MapPin, Phone } from "lucide-react";
import { LeadForm, F, type FieldDef } from "@/components/forms/LeadForm";
import { WhatsAppIcon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";
import { letsMeet as lm } from "@/content/home";
import { site, telLink, waLink } from "@/data/site";
import { PendulumTalk } from "./PendulumTalk";

const lookingFor: FieldDef = {
  name: "lookingFor",
  kind: "chips",
  label: "I'm looking for",
  options: lm.form.lookingFor,
  span: 2,
};

/**
 * Closing section: the "Let's talk" pendulum (PendulumTalk), then the consultation form with contact links.
 * Palette: deep wine #7D1426, crimson #B3263A, blush #FFF3F2 (theme reds, not the exact brand red).
 */
export function LetsMeet() {
  return (
    <>
      <PendulumTalk />
      <section
        id="contact"
        aria-labelledby="lets-meet-title"
        className="relative isolate overflow-hidden bg-[linear-gradient(180deg,#ffffff_0%,#fff3f2_100%)] py-16 md:py-24"
      >
        <div className="container-site">
          {/* Heading + contact (left), form (right) */}
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <Reveal className="lg:col-span-5">
              <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#b3263a]">
                {lm.form.eyebrow}
              </p>
              <h2
                id="lets-meet-title"
                className="mt-3 text-[32px] font-extrabold leading-[1.1] tracking-[-0.02em] text-ink md:text-[40px]"
              >
                {lm.form.title}
              </h2>
              <p className="mt-4 max-w-[460px] text-[16px] leading-[1.7] text-muted">
                {lm.form.intro}
              </p>
              <div className="mt-8 grid gap-3 text-[15px] font-semibold text-ink">
                <a
                  href={telLink}
                  className="inline-flex min-h-11 items-center gap-3 hover:text-[#b3263a]"
                >
                  <span
                    className="grid h-10 w-10 place-items-center rounded-full bg-[#fdeced] text-[#b3263a]"
                    aria-hidden="true"
                  >
                    <Phone className="h-4 w-4" strokeWidth={2} />
                  </span>
                  {site.phoneDisplay}
                </a>
                <a
                  href={waLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-3 hover:text-[#b3263a]"
                >
                  <span
                    className="grid h-10 w-10 place-items-center rounded-full bg-success/10 text-success"
                    aria-hidden="true"
                  >
                    <WhatsAppIcon size={17} />
                  </span>
                  WhatsApp us
                </a>
                <a
                  href={site.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-3 hover:text-[#b3263a]"
                >
                  <span
                    className="grid h-10 w-10 place-items-center rounded-full bg-[#fdeced] text-[#b3263a]"
                    aria-hidden="true"
                  >
                    <MapPin className="h-4 w-4" strokeWidth={2} />
                  </span>
                  Bengali Square, Indore
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-7">
              <div className="rounded-[24px] border border-[#f1e2e2] bg-white p-6 shadow-[0_20px_50px_rgba(125,20,38,0.08)] md:p-9">
                <LeadForm
                  source="home:lets-meet"
                  columns={2}
                  fields={[F.name, F.phone, lookingFor, F.messageOptional]}
                  submitLabel={lm.form.submit}
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
