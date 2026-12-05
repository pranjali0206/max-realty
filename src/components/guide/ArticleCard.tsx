import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, FileText, Globe, Landmark, Map, Scale, ShieldCheck, type LucideIcon } from "lucide-react";
import { categoryLabels, formatDate, readTime, type Article } from "@/data/articles";
import { cn } from "@/lib/cn";

const icons: Record<Article["icon"], LucideIcon> = {
  shield: ShieldCheck,
  scale: Scale,
  map: Map,
  file: FileText,
  landmark: Landmark,
  globe: Globe,
};

const surfaces: Record<Article["category"], string> = {
  "area-guides": "bg-red-50",
  "buying-tips": "bg-n-100",
  "rera-legal": "bg-n-75",
  investment: "bg-n-50",
};

/**
 * Article cover: the article's photo when it has one; otherwise an illustrated cover
 * (tinted surface, grid, rings and a line icon).
 */
export function ArticleArt({ article, className, big, sizes }: { article: Article; className?: string; big?: boolean; sizes?: string }) {
  const Icon = icons[article.icon];
  if (article.image) {
    return (
      <div className={cn("relative isolate overflow-hidden bg-n-100", className)} aria-hidden="true">
        <Image
          src={article.image.src}
          alt=""
          fill
          sizes={sizes ?? "(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"}
          className="object-cover transition-transform duration-700 ease-out-premium group-hover:scale-[1.04]"
          style={{ objectPosition: article.image.position }}
        />
      </div>
    );
  }
  return (
    <div className={cn("relative isolate overflow-hidden", surfaces[article.category], className)} aria-hidden="true">
      <div className="bg-grid absolute inset-0 -z-10 opacity-60 [mask-image:radial-gradient(circle_at_70%_40%,black,transparent_75%)]" />
      <svg viewBox="0 0 200 120" className="absolute inset-0 h-full w-full transition-transform duration-700 ease-out-premium group-hover:scale-[1.04]" preserveAspectRatio="xMidYMid slice">
        <circle cx="150" cy="56" r="44" fill="none" stroke="#F9C2C5" strokeWidth="1" />
        <circle cx="150" cy="56" r="30" fill="none" stroke="#F9C2C5" strokeWidth="1" strokeDasharray="3 4" />
        <path d="M0 100 Q 50 84 100 94 T 200 88" fill="none" stroke="#EC1824" strokeOpacity="0.25" strokeWidth="1.5" />
        <circle cx="40" cy="30" r="3" fill="#EC1824" opacity="0.5" />
      </svg>
      <span className={cn("absolute grid place-items-center rounded-md border border-pinkline bg-white text-red-500 shadow-soft", big ? "right-[18%] top-1/2 h-24 w-24 -translate-y-1/2" : "right-[18%] top-1/2 h-16 w-16 -translate-y-1/2")}>
        <Icon className={big ? "h-10 w-10" : "h-7 w-7"} strokeWidth={1.8} />
      </span>
    </div>
  );
}

export function ArticleMeta({ article, className }: { article: Article; className?: string }) {
  return (
    <p className={cn("t-small flex flex-wrap items-center gap-x-3 gap-y-1 text-muted", className)}>
      <span className="font-bold uppercase tracking-[0.1em] text-red-700 text-[12px]">{categoryLabels[article.category]}</span>
      <span aria-hidden="true" className="h-1 w-1 rounded-full bg-n-400" />
      <span className="inline-flex items-center gap-1">
        <Clock className="h-4 w-4" strokeWidth={1.8} />
        {readTime(article)} min read
      </span>
      <span aria-hidden="true" className="h-1 w-1 rounded-full bg-n-400" />
      <time dateTime={article.publishedOn}>{formatDate(article.publishedOn)}</time>
    </p>
  );
}

export function ArticleCard({ article }: { article: Article }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-lg border border-n-150 bg-white shadow-card transition-[transform,box-shadow] duration-300 ease-out-premium hover:-translate-y-1 hover:shadow-card-hover active:scale-[0.98]">
      <ArticleArt article={article} className="aspect-[16/10]" />
      <div className="flex flex-1 flex-col p-6">
        <ArticleMeta article={article} />
        <h3 className="mt-3 text-[20px] font-bold leading-snug tracking-[-0.01em]">
          <Link href={`/guide/${article.slug}`} className="after:absolute after:inset-0 after:content-['']">
            {article.title}
          </Link>
        </h3>
        <p className="mt-2 text-[15px] text-muted">{article.excerpt}</p>
        <span className="mt-auto inline-flex items-center gap-2 pt-6 font-semibold text-ink">
          Read article
          <ArrowRight className="h-4 w-4 text-red-500 transition-transform duration-300 ease-out-premium group-hover:translate-x-1" />
        </span>
      </div>
    </article>
  );
}

export function FeaturedArticle({ article }: { article: Article }) {
  return (
    <article className="group relative grid overflow-hidden rounded-lg border border-n-150 bg-white shadow-card transition-[transform,box-shadow] duration-300 ease-out-premium hover:-translate-y-1 hover:shadow-card-hover lg:grid-cols-12">
      <ArticleArt article={article} big sizes="(min-width: 1024px) 720px, 100vw" className="aspect-[16/10] lg:col-span-7 lg:aspect-auto lg:min-h-[400px]" />
      <div className="flex flex-col justify-center p-6 md:p-12 lg:col-span-5">
        <span className="inline-flex w-fit items-center rounded-full border border-pinkline bg-red-50 px-3 py-1 text-[12px] font-bold text-red-700">Featured</span>
        <ArticleMeta article={article} className="mt-4" />
        <h2 className="mt-4 text-[28px] font-extrabold leading-tight tracking-[-0.02em] md:text-[32px]">
          <Link href={`/guide/${article.slug}`} className="after:absolute after:inset-0 after:content-['']">
            {article.title}
          </Link>
        </h2>
        <p className="t-body-l mt-4 text-muted">{article.excerpt}</p>
        <span className="mt-8 inline-flex items-center gap-3 font-semibold text-ink">
          <span className="grid h-11 w-11 place-items-center rounded-full bg-red-500 text-white shadow-red transition-transform duration-300 ease-out-premium group-hover:translate-x-1">
            <ArrowRight className="h-5 w-5" />
          </span>
          Read the guide
        </span>
      </div>
    </article>
  );
}
