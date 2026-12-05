import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { aboutHome as about } from "@/content/home";

/**
 * Home "About Max Realty": text left, image right, framed by two rounded shapes (a rounded-top block
 * behind the top-left corner, a rounded-bottom block behind the bottom-right corner) in lighter reds.
 */
export function AboutMax() {
  return (
    <section aria-labelledby="about-home-title" className="overflow-hidden pb-10 pt-8 lg:pb-14 lg:pt-10">
      <div className="container-site grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <h2 id="about-home-title" className="text-[32px] font-extrabold leading-tight tracking-[-0.02em] text-red-600 md:text-[40px]">
            {about.title}
          </h2>
          {about.paragraphs.map((p) => (
            <p key={p.slice(0, 24)} className="mt-6 max-w-[580px] text-[16px] leading-[1.75] text-body md:text-[17px]">
              {p}
            </p>
          ))}
          <Link href={about.link.href} className="group mt-8 inline-flex min-h-11 items-center gap-2 text-[16px] font-bold text-red-600 hover:text-red-700">
            {about.link.label}
            <ArrowRight className="h-4 w-4 transition-transform duration-300 ease-out-premium group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </Reveal>

        <Reveal delay={0.1} className="relative mx-auto w-full max-w-[580px] px-6 py-12 sm:px-10 sm:py-14">
          {/* Decorative shapes (lighter reds in place of the reference's blues) */}
          <span className="absolute left-0 top-0 h-[48%] w-[30%] rounded-t-full bg-[#f36f78]" aria-hidden="true" />
          <span className="absolute left-[22%] top-[6%] h-12 w-12 rounded-full bg-peach sm:h-16 sm:w-16" aria-hidden="true" />
          <span className="absolute bottom-0 right-0 h-[48%] w-[30%] rounded-b-full bg-[#e0434e]" aria-hidden="true" />

          <div className="relative aspect-[4/3] overflow-hidden rounded-[14px] bg-n-100">
            <Image src={about.image.src} alt={about.image.alt} fill sizes="(min-width: 1024px) 500px, 90vw" className="object-cover object-[50%_55%]" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
