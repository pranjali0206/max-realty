import { stats } from "@/data/site";
import { Counter } from "@/components/ui/Counter";
import { Stagger, RevealItem } from "@/components/ui/Reveal";

export function StatsStrip() {
  return (
    <div className="pt-16 lg:pt-24">
      <section aria-label="Max Realty in numbers" className="container-site">
        <Stagger className="grid grid-cols-2 rounded-lg bg-red-600 px-6 py-10 lg:grid-cols-4 lg:px-10 lg:py-14">
          {stats.map((s, i) => (
            <RevealItem
              key={s.label}
              className={`px-2 py-3 lg:px-8 lg:py-0 ${i % 2 === 1 ? "border-l border-white/20" : ""} ${i === 2 ? "lg:border-l" : ""}`}
            >
              <p className="text-[32px] leading-none tracking-[-0.02em] text-white lg:text-[52px]">
                {"text" in s ? <span className="t-num">{s.text}</span> : <Counter to={s.value} suffix={s.suffix} />}
              </p>
              <p className="mt-2 text-[14px] font-semibold text-white/75 lg:text-[15px]">{s.label}</p>
            </RevealItem>
          ))}
        </Stagger>
      </section>
    </div>
  );
}
