import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/cn";

/**
 * Official Max Realty logo.
 * - public/brand/max-realty-logo.png        "MAX" in ink, for light backgrounds
 * - public/brand/max-realty-logo-white.png  "MAX" in white, for dark backgrounds (original file)
 * Both are 1159×451 with transparent backgrounds.
 */
const W = 1159;
const H = 451;

export function Logo({ dark = false, className, priority }: { dark?: boolean; className?: string; priority?: boolean }) {
  return (
    <Link href="/" aria-label="Max Realty, home" className={cn("group inline-flex shrink-0 items-center", className)}>
      <Image
        src={dark ? "/brand/max-realty-logo-white.png" : "/brand/max-realty-logo.png"}
        alt="Max Realty"
        width={W}
        height={H}
        priority={priority}
        sizes="(min-width: 1024px) 144px, 124px"
        className={cn(
          "w-auto transition-transform duration-500 ease-out-premium group-hover:-translate-y-0.5",
          dark ? "h-16" : "h-12 lg:h-14",
        )}
      />
    </Link>
  );
}
