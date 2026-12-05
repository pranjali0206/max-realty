import type { LucideIcon } from "lucide-react";
import { developers } from "@/data/site";
import { cn } from "@/lib/cn";
import { RevealItem, Stagger } from "@/components/ui/Reveal";

/** Grid of icon benefit cards. */
export function BenefitGrid({ items, cols = 4 }: { items: { icon: LucideIcon; title: string; text: string }[]; cols?: 3 | 4 }) {
  return (
    <Stagger className={cn("mt-12 grid gap-6 sm:grid-cols-2", cols === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3")}>
      {items.map((b) => (
        <RevealItem
          key={b.title}
          className="group h-full rounded-lg border border-n-150 bg-white p-8 shadow-card transition-[transform,box-shadow] duration-300 ease-out-premium hover:-translate-y-1 hover:shadow-card-hover"
        >
          <span className="grid h-12 w-12 place-items-center rounded-md bg-red-50 text-red-500 transition-colors duration-300 group-hover:bg-red-500 group-hover:text-white">
            <b.icon className="h-6 w-6" strokeWidth={1.8} />
          </span>
          <h3 className="mt-6 text-[20px] font-bold leading-tight tracking-[-0.01em]">{b.title}</h3>
          <p className="mt-2 text-[15px] text-muted">{b.text}</p>
        </RevealItem>
      ))}
    </Stagger>
  );
}

/** Numbered horizontal steps (stacked on mobile). */
export function Steps({ steps }: { steps: { title: string; text: string }[] }) {
  const cols = steps.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2 lg:grid-cols-4";
  return (
    <Stagger className={cn("relative mt-12 grid gap-8", cols)}>
      <span className="absolute left-6 right-6 top-6 hidden border-t-2 border-dotted border-red-200 lg:block" aria-hidden="true" />
      {steps.map((s, i) => (
        <RevealItem key={s.title} className="relative">
          <span className="t-num relative grid h-12 w-12 place-items-center rounded-full bg-red-500 text-[18px] text-white shadow-red">{i + 1}</span>
          <h3 className="mt-6 text-[20px] font-bold tracking-[-0.01em]">{s.title}</h3>
          <p className="mt-2 max-w-[32ch] text-[15px] text-muted">{s.text}</p>
        </RevealItem>
      ))}
    </Stagger>
  );
}

/** Typographic developer logo tiles (greyscale, colour on hover). Replace with real logo files. */
export function DeveloperLogos() {
  return (
    <Stagger className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
      {developers.map((d, i) => (
        <RevealItem key={`${d.name}-${i}`}>
          <div
            title={d.name}
            className="group grid h-24 place-items-center rounded-md border border-n-150 bg-white grayscale transition-[filter,border-color] duration-300 hover:border-pinkline hover:grayscale-0"
          >
            <span className="flex flex-col items-center leading-none">
              <span className="text-[20px] font-extrabold tracking-[-0.02em] text-n-600 transition-colors group-hover:text-red-500">{d.short}</span>
              <span className="mt-1 text-[10px] font-bold tracking-[0.2em] text-n-400">{d.sub}</span>
            </span>
            <span className="sr-only">{d.name}</span>
          </div>
        </RevealItem>
      ))}
    </Stagger>
  );
}
