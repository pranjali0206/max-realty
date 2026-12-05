import { cn } from "@/lib/cn";
import { AccentWord } from "./AccentWord";
import { Stagger, RevealItem } from "./Reveal";

type Props = {
  eyebrow: string;
  /** Use {accent} where the red word goes, e.g. "Projects we {accent}." */
  title: string;
  accent?: string;
  intro?: string;
  hindi?: string;
  align?: "left" | "center";
  dark?: boolean;
  as?: "h1" | "h2";
  className?: string;
  /** id for the heading, so the section can be aria-labelledby it */
  id?: string;
  children?: React.ReactNode;
};

/**
 * Section header pattern used on every section:
 * eyebrow (12px caps) → 16px → H2 with ONE red word → 16px → muted intro (max 600px).
 */
export function SectionHeader({ eyebrow, title, accent, intro, hindi, align = "left", dark, as = "h2", className, id, children }: Props) {
  const [before, after] = accent ? title.split("{accent}") : [title, ""];
  const H = as;
  return (
    <Stagger className={cn("flex flex-col gap-4", align === "center" && "items-center text-center", className)}>
      <RevealItem>
        <p className={cn("t-eyebrow", dark ? "text-white/70" : "text-muted")}>
          <span className={cn("mr-2 inline-block h-1.5 w-1.5 -translate-y-px rounded-full align-middle", dark ? "bg-dark-accent" : "bg-red-500")} />
          {eyebrow}
        </p>
      </RevealItem>
      <RevealItem>
        <H id={id} className={cn(as === "h1" ? "t-h1" : "t-h2", "max-w-[18ch] md:max-w-[22ch]", dark ? "text-white" : "text-ink", align === "center" && "mx-auto")}>
          {before}
          {accent && <AccentWord dark={dark}>{accent}</AccentWord>}
          {after}
        </H>
      </RevealItem>
      {(intro || hindi) && (
        <RevealItem className="max-w-[600px]">
          {intro && <p className={cn("t-body-l", dark ? "text-white/75" : "text-muted")}>{intro}</p>}
          {hindi && (
            <p lang="hi" className={cn("hindi mt-2 text-[1rem]", dark && "!text-dark-accent")}>
              {hindi}
            </p>
          )}
        </RevealItem>
      )}
      {children && <RevealItem>{children}</RevealItem>}
    </Stagger>
  );
}
