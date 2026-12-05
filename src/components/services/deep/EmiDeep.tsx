import { Suspense } from "react";
import { EmiCalculator, EmiCalculatorFromUrl } from "@/components/emi/EmiCalculator";
import { Reveal } from "@/components/ui/Reveal";

/** The calculator itself. Reads shared-link values (?amount=&rate=&years=) from the URL. */
export function EmiDeep() {
  return (
    <section id="calculator" className="scroll-mt-24 pb-16 lg:pb-24">
      <div className="container-site">
        <Reveal>
          <Suspense fallback={<EmiCalculator />}>
            <EmiCalculatorFromUrl />
          </Suspense>
        </Reveal>
      </div>
    </section>
  );
}
