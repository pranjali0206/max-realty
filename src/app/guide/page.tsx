import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { CtaStrip } from "@/components/layout/CtaStrip";
import { Reveal } from "@/components/ui/Reveal";
import { FeaturedArticle } from "@/components/guide/ArticleCard";
import { GuideList } from "@/components/guide/GuideList";
import { articles } from "@/data/articles";

export const metadata: Metadata = {
  title: "Property Guide",
  description: "Plain-English guides to buying property in Indore: area guides, buying tips, RERA and legal checks, and investment basics.",
};

export default function GuidePage() {
  const featured = articles.find((a) => a.featured) ?? articles[0];
  return (
    <>
      <PageHeader
        crumbs={[{ label: "Home", href: "/" }, { label: "Property Guide" }]}
        eyebrow="Property Guide"
        title="Buy with {accent}, not guesswork."
        accent="clarity"
        intro="Short, honest guides on Indore's areas, RERA, documents and loans. Written for first-time buyers."
        hindi="जानकारी पहले, फ़ैसला बाद में।"
      />
      <section className="pb-16 lg:pb-24">
        <div className="container-site">
          <Reveal>
            <FeaturedArticle article={featured} />
          </Reveal>
          <div className="mt-16 lg:mt-24">
            <h2 className="t-h3 mb-6">All guides</h2>
            <GuideList excludeSlug={featured.slug} />
          </div>
        </div>
      </section>
      <CtaStrip title="Rather just " accent="ask someone?" sub="Call or WhatsApp. An advisor will answer in plain words." hindi="सवाल पूछिए, बेझिझक।" />
    </>
  );
}
