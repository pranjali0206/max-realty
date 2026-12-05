import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Backdrop } from "./Backdrop";
import { cn } from "@/lib/cn";

export type Crumb = { label: string; href?: string };

export function Breadcrumb({ items, tone = "light" }: { items: Crumb[]; tone?: "light" | "dark" | "sky" }) {
  const dark = tone === "dark";
  const sky = tone === "sky";
  return (
    <nav aria-label="Breadcrumb">
      <ol className={cn("flex flex-wrap items-center gap-1 text-[13px] font-medium", dark ? "text-white/70" : sky ? "text-[#2b3145]" : "text-muted")}>
        {items.map((c, i) => (
          <li key={c.label} className="flex items-center gap-1">
            {c.href ? (
              <Link href={c.href} className={cn("inline-flex min-h-8 items-center", dark ? "hover:text-white" : sky ? "hover:text-[#7a1018]" : "hover:text-red-700")}>
                {c.label}
              </Link>
            ) : (
              <span aria-current="page" className={dark ? "text-white" : sky ? "font-semibold text-[#14203a]" : "text-ink"}>
                {c.label}
              </span>
            )}
            {i < items.length - 1 && <ChevronRight className={cn("h-3.5 w-3.5", dark ? "text-white/50" : sky ? "text-[#2b3145]/60" : "text-n-400")} />}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** Short, text-only page header (no photo). */
export function PageHeader({
  crumbs,
  eyebrow,
  title,
  accent,
  intro,
  hindi,
  children,
  align = "left",
}: {
  crumbs: Crumb[];
  eyebrow: string;
  title: string;
  accent?: string;
  intro?: string;
  hindi?: string;
  children?: React.ReactNode;
  align?: "left" | "center";
}) {
  return (
    <section className="relative isolate overflow-hidden pt-28 pb-16 lg:pt-40 lg:pb-24">
      <Backdrop glows="right" />
      <div className="container-site">
        <div className={align === "center" ? "flex justify-center" : undefined}>
          <Breadcrumb items={crumbs} />
        </div>
        <SectionHeader as="h1" className="mt-8" eyebrow={eyebrow} title={title} accent={accent} intro={intro} hindi={hindi} align={align}>
          {children}
        </SectionHeader>
      </div>
    </section>
  );
}
