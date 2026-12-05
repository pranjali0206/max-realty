import { allServices } from "@/content/services";
import type { ServiceSlug } from "@/content/services/meta";
import { site } from "@/data/site";
import { checklistPdf } from "@/lib/pdf";

/** /checklists/<service-slug> → printable PDF of that page's "Documents you'll need" list. */
export function generateStaticParams() {
  return allServices.filter((s) => s.documents).map((s) => ({ slug: s.slug }));
}

export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = allServices.find((x) => x.slug === (slug as ServiceSlug));
  if (!s?.documents) return new Response("Not found", { status: 404 });

  const pdf = checklistPdf({
    title: `${s.title}: documents you'll need`,
    intro: s.documents.intro,
    groups: s.documents.groups,
    footer: [
      `Questions? Call or WhatsApp ${site.phoneDisplay} - ${site.email}`,
      `Max Realty, ${site.address.line1}, ${site.address.line2}, ${site.address.city}. MP RERA Agent Reg. No. ${site.reraAgentNo}`,
      "General guidance only, not legal or financial advice. Requirements differ by lender, authority and property.",
    ],
  });

  return new Response(pdf as BodyInit, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `inline; filename="max-realty-${s.slug}-checklist.pdf"`,
    },
  });
}
