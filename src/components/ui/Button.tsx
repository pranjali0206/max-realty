"use client";

import Link from "next/link";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useRef } from "react";
import { cn } from "@/lib/cn";
import { spring } from "@/lib/motion";

type Variant = "primary" | "outline" | "secondary" | "dark" | "light" | "whatsapp";
type Size = "md" | "lg" | "sm";

type Common = {
  variant?: Variant;
  size?: Size;
  arrow?: boolean;
  /** Magnetic pull toward cursor (desktop, main CTAs only) */
  magnetic?: boolean;
  /** Stretch to the width of its container */
  fullWidth?: boolean;
  icon?: React.ReactNode;
  className?: string;
  children: React.ReactNode;
};

type AsLink = Common & { href: string; external?: boolean; onClick?: () => void; type?: never; disabled?: never };
type AsButton = Common & { href?: undefined; onClick?: () => void; type?: "button" | "submit"; disabled?: boolean; external?: never };

const base =
  "group/btn relative inline-flex select-none items-center justify-center gap-3 overflow-hidden rounded-full font-semibold tracking-[-0.005em] transition-[background-color,color,box-shadow,border-color] duration-200 ease-out-premium disabled:pointer-events-none";

const sizes: Record<Size, string> = {
  sm: "min-h-11 px-4 text-sm",
  md: "min-h-12 px-6 text-[15px]",
  lg: "min-h-14 px-7 text-base",
};

const variants: Record<Variant, string> = {
  primary:
    "btn-shine bg-red-600 text-white shadow-red hover:bg-red-700 active:bg-red-900 disabled:bg-n-200 disabled:text-n-400 disabled:shadow-none",
  outline:
    "border-[1.5px] border-red-500 text-red-600 bg-white hover:bg-red-50 active:bg-red-100 disabled:border-n-200 disabled:text-n-400",
  secondary: "!min-h-11 !px-0 text-ink link-u decoration-n-200 hover:decoration-red-500 hover:text-red-700 !overflow-visible",
  dark: "btn-shine bg-ink text-white hover:bg-n-800",
  light: "bg-white text-ink border border-n-200 hover:border-n-400",
  whatsapp: "bg-success text-white hover:brightness-95 active:brightness-90",
};

export function Button(props: AsLink | AsButton) {
  const { variant = "primary", size = "md", arrow, magnetic, fullWidth, icon, className, children } = props;
  const ref = useRef<HTMLSpanElement>(null);
  const mx = useSpring(useMotionValue(0), spring);
  const my = useSpring(useMotionValue(0), spring);

  const onMove = (e: React.PointerEvent) => {
    if (!magnetic || e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    mx.set(((e.clientX - (r.left + r.width / 2)) / r.width) * 10);
    my.set(((e.clientY - (r.top + r.height / 2)) / r.height) * 10);
  };
  const reset = () => {
    mx.set(0);
    my.set(0);
  };

  const showArrow = arrow ?? (variant === "primary" || variant === "dark");
  const inner = (
    <>
      {icon && <span className="shrink-0 [&>svg]:h-5 [&>svg]:w-5">{icon}</span>}
      <span className="relative">{children}</span>
      {showArrow && variant !== "secondary" && (
        <span
          className={cn(
            "-mr-3 grid h-8 w-8 shrink-0 place-items-center rounded-full transition-transform duration-300 ease-out-premium group-hover/btn:translate-x-1",
            variant === "outline" || variant === "light" ? "bg-red-50" : "bg-white/20",
          )}
        >
          <ArrowRight className="h-4 w-4" strokeWidth={2} />
        </span>
      )}
      {showArrow && variant === "secondary" && (
        <ArrowRight className="h-4 w-4 transition-transform duration-300 ease-out-premium group-hover/btn:translate-x-1" />
      )}
    </>
  );

  const cls = cn(base, sizes[size], variants[variant], fullWidth && "w-full", className);

  return (
    <motion.span
      ref={ref}
      className={fullWidth ? "flex w-full" : "inline-flex"}
      style={{ x: mx, y: my }}
      onPointerMove={onMove}
      onPointerLeave={reset}
      whileTap={variant === "secondary" ? undefined : { scale: 0.98 }}
      transition={spring}
    >
      {props.href !== undefined ? (
        props.external || /^(tel:|mailto:|https?:)/.test(props.href) ? (
          <a
            href={props.href}
            className={cls}
            onClick={props.onClick}
            {...(/^https?:/.test(props.href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          >
            {inner}
          </a>
        ) : (
          <Link href={props.href} className={cls} onClick={props.onClick}>
            {inner}
          </Link>
        )
      ) : (
        <button type={props.type ?? "button"} className={cls} onClick={props.onClick} disabled={props.disabled}>
          {inner}
        </button>
      )}
    </motion.span>
  );
}
