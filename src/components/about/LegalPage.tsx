import { AlertTriangle } from "lucide-react";
import { site, telLink } from "@/data/site";
import { Breadcrumb } from "@/components/layout/PageHeader";

export type LegalSection = { h: string; p: string[] };

/** Simple 720px reading layout for Privacy Policy and Terms. */
export function LegalPage({ title, updated, sections }: { title: string; updated: string; sections: LegalSection[] }) {
  return (
    <article className="pt-28 pb-24 lg:pt-40 lg:pb-32">
      <div className="mx-auto max-w-[768px] px-5 md:px-6">
        <Breadcrumb items={[{ label: "Home", href: "/" }, { label: title }]} />
        <h1 className="t-h1 mt-8">{title}</h1>
        <p className="t-small mt-4 text-muted">Last updated: {updated}</p>

        <div role="note" className="mt-8 flex gap-4 rounded-md border border-pinkline bg-red-50 p-6">
          <AlertTriangle className="h-5 w-5 shrink-0 text-red-700" strokeWidth={1.8} />
          <p className="text-[15px] text-red-900">
            Draft structure only. The final text must be written or reviewed by Max Realty&apos;s lawyer before the site goes live. Paragraphs marked [CLIENT TO REVIEW] are placeholders.
          </p>
        </div>

        <nav aria-label="On this page" className="mt-12 rounded-md border border-n-150 bg-n-50 p-6">
          <p className="t-eyebrow text-muted">On this page</p>
          <ol className="mt-4 grid gap-1 text-[15px] sm:grid-cols-2">
            {sections.map((s, i) => (
              <li key={s.h}>
                <a href={`#s${i + 1}`} className="inline-flex min-h-9 items-center hover:text-red-700">
                  <span className="t-num mr-2 text-n-400">{String(i + 1).padStart(2, "0")}</span>
                  {s.h}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="prose-site mt-4">
          {sections.map((s, i) => (
            <section key={s.h}>
              <h2 id={`s${i + 1}`}>
                {i + 1}. {s.h}
              </h2>
              {s.p.map((para, j) => (
                <p key={j}>{para}</p>
              ))}
            </section>
          ))}
          <h2 id="contact">Contact</h2>
          <p>
            Questions about this page? Write to <a href={`mailto:${site.email}`}>{site.email}</a> or call <a href={telLink}>{site.phoneDisplay}</a>. Max Realty, {site.address.line1}, {site.address.line2}, {site.address.city}.
          </p>
        </div>
      </div>
    </article>
  );
}
