import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Backdrop } from "@/components/layout/Backdrop";
import { Breadcrumb } from "@/components/layout/PageHeader";
import { CtaStrip } from "@/components/layout/CtaStrip";
import { EnquireButton } from "@/components/layout/Enquiry";
import { Button } from "@/components/ui/Button";
import { Reveal, Stagger, RevealItem } from "@/components/ui/Reveal";
import { WhatsAppIcon } from "@/components/ui/icons";
import { ArticleArt, ArticleCard, ArticleMeta } from "@/components/guide/ArticleCard";
import { Toc } from "@/components/guide/Toc";
import { ProjectCard } from "@/components/project/ProjectCard";
import { articles, categoryLabels, getArticle, slugify } from "@/data/articles";
import { getProject, type Project } from "@/data/projects";
import { waLink } from "@/data/site";

// All slugs are prerendered via generateStaticParams; the page may block on params.
export const instant = false;

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) return {};
  return {
    title: a.title,
    description: a.excerpt,
    openGraph: { type: "article", title: a.title, description: a.excerpt, publishedTime: a.publishedOn },
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) notFound();

  const toc = a.body.filter((b) => b.type === "h2").map((b) => ({ id: slugify(b.text), text: b.text }));
  const related = a.relatedProjects.map(getProject).filter(Boolean) as Project[];
  const more = [...articles.filter((x) => x.slug !== a.slug && x.category === a.category), ...articles.filter((x) => x.slug !== a.slug && x.category !== a.category)].slice(0, 3);

  return (
    <>
      <header className="relative isolate overflow-hidden pt-28 pb-12 lg:pt-40 lg:pb-16">
        <Backdrop glows="right" />
        <div className="container-site">
          <div className="mx-auto max-w-[720px]">
            <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Property Guide", href: "/guide" }, { label: categoryLabels[a.category] }]} />
            <Stagger className="mt-8">
              <RevealItem>
                <ArticleMeta article={a} />
              </RevealItem>
              <RevealItem>
                <h1 className="t-h1 mt-4">{a.title}</h1>
              </RevealItem>
              <RevealItem>
                <p className="t-body-l mt-4 text-muted">{a.excerpt}</p>
              </RevealItem>
            </Stagger>
          </div>
          <Reveal className="mx-auto mt-12 max-w-[1000px]">
            <ArticleArt article={a} big sizes="(min-width: 1048px) 1000px, 100vw" className="aspect-[21/9] rounded-lg border border-n-150" />
          </Reveal>
        </div>
      </header>

      <div className="container-site pb-16 lg:pb-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-6">
          <aside className="hidden lg:col-span-3 lg:block">
            <div className="sticky top-28">
              <Toc items={toc} />
            </div>
          </aside>

          <div className="mx-auto w-full max-w-[720px] lg:col-span-8 lg:col-start-5 lg:mx-0">
            {/* Mobile TOC */}
            <details className="mb-8 rounded-md border border-n-150 bg-n-50 lg:hidden">
              <summary className="flex min-h-12 cursor-pointer items-center px-4 font-semibold">On this page</summary>
              <ol className="space-y-1 px-4 pb-4">
                {toc.map((t) => (
                  <li key={t.id}>
                    <a href={`#${t.id}`} className="block py-1.5 text-[15px] text-muted hover:text-ink">
                      {t.text}
                    </a>
                  </li>
                ))}
              </ol>
            </details>

            <article className="prose-site">
              {a.body.map((b, i) => {
                if (b.type === "h2")
                  return (
                    <h2 key={i} id={slugify(b.text)}>
                      {b.text}
                    </h2>
                  );
                if (b.type === "ul")
                  return (
                    <ul key={i}>
                      {b.items.map((it) => (
                        <li key={it}>{it}</li>
                      ))}
                    </ul>
                  );
                return <p key={i}>{b.text}</p>;
              })}
            </article>

            {related.length > 0 && (
              <section aria-labelledby="rel-h" className="mt-16 rounded-lg border border-n-150 bg-n-50 p-6 md:p-8">
                <p className="t-eyebrow text-muted">Related projects</p>
                <h2 id="rel-h" className="mt-2 text-[24px] font-extrabold tracking-[-0.02em]">
                  Projects that fit this guide
                </h2>
                <div className="mt-6 grid gap-6 sm:grid-cols-2">
                  {related.slice(0, 2).map((p) => (
                    <ProjectCard key={p.slug} project={p} />
                  ))}
                </div>
              </section>
            )}

            <Reveal className="relative isolate mt-8 overflow-hidden rounded-lg border border-pinkline bg-red-50 p-6 md:p-8">
              <div className="pointer-events-none absolute -right-16 -top-16 -z-10 h-48 w-48 rounded-full bg-red-500/15 blur-3xl" aria-hidden="true" />
              <h2 className="text-[24px] font-extrabold leading-tight tracking-[-0.02em]">Have a question about this?</h2>
              <p className="mt-2 text-n-800">Talk to an advisor who does this every day. No pressure, just answers.</p>
              <p lang="hi" className="hindi mt-1">
                सही प्रॉपर्टी, सही दाम, सही सलाह
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <EnquireButton mode="enquire">Talk to an advisor</EnquireButton>
                <Button href={waLink()} variant="whatsapp" icon={<WhatsAppIcon />}>
                  WhatsApp us
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      {more.length > 0 && (
        <section className="border-t border-n-150 bg-n-50 section-y">
          <div className="container-site">
            <h2 className="t-h2">
              Keep <span className="text-red-500">reading</span>
            </h2>
            <Stagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {more.map((m) => (
                <RevealItem key={m.slug}>
                  <ArticleCard article={m} />
                </RevealItem>
              ))}
            </Stagger>
          </div>
        </section>
      )}

      <CtaStrip />
    </>
  );
}
