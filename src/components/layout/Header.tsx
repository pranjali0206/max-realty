"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { ChevronDown, Menu, Phone, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { nav, site, telLink, waLink } from "@/data/site";
import { cn } from "@/lib/cn";
import { EASE } from "@/lib/motion";
import { Logo } from "@/components/ui/Logo";
import { WhatsAppIcon } from "@/components/ui/icons";
import { EnquireButton } from "./Enquiry";

export function Header() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropOpen, setDropOpen] = useState(false);
  const dropRef = useRef<HTMLLIElement>(null);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 24);
    // Hide on scroll down, show on scroll up (mobile only)
    const mobile = window.matchMedia("(max-width: 1023px)").matches;
    setHidden(mobile && y > 160 && y > prev && !menuOpen);
  });

  // Close menus on route change (state adjusted during render, not in an effect)
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setMenuOpen(false);
    setDropOpen(false);
  }

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
  }, [menuOpen]);

  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (dropRef.current && !dropRef.current.contains(e.target as Node)) setDropOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && (setDropOpen(false), setMenuOpen(false));
    document.addEventListener("click", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-white">
        Skip to content
      </a>
      <motion.header
        animate={{ y: hidden ? "-100%" : "0%" }}
        transition={{ duration: 0.35, ease: EASE }}
        className="fixed inset-x-0 top-0 z-50"
      >
        <div
          className={cn(
            "border-b transition-[background-color,border-color,backdrop-filter] duration-300",
            scrolled || menuOpen ? "border-n-150 bg-white/85 backdrop-blur-xl" : "border-transparent bg-white/60 backdrop-blur-md",
          )}
        >
          <div className={cn("container-site flex items-center justify-between gap-6 transition-[height] duration-300 ease-out-premium", scrolled ? "h-16" : "h-16 lg:h-20")}>
            <Logo priority />

            {/* Desktop nav */}
            <nav aria-label="Main" className="hidden lg:block">
              <ul className="flex items-center gap-1">
                {nav.map((item) =>
                  item.children ? (
                    <li
                      key={item.label}
                      ref={dropRef}
                      className="relative"
                      onMouseEnter={() => setDropOpen(true)}
                      onMouseLeave={() => setDropOpen(false)}
                    >
                      <button
                        aria-expanded={dropOpen}
                        aria-controls="help-menu"
                        onClick={() => setDropOpen((o) => !o)}
                        className={cn(
                          "relative inline-flex min-h-11 items-center gap-1 rounded-full px-4 text-[15px] font-semibold transition-colors",
                          isActive(item.href) ? "text-ink" : "text-n-800 hover:text-red-600",
                        )}
                      >
                        {isActive(item.href) && <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-full bg-red-50" transition={{ type: "spring", stiffness: 260, damping: 24 }} />}
                        {item.label}
                        <ChevronDown className={cn("h-4 w-4 transition-transform duration-300", dropOpen && "rotate-180")} />
                      </button>
                      <AnimatePresence>
                        {dropOpen && (
                          <motion.div
                            id="help-menu"
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 8 }}
                            transition={{ duration: 0.2, ease: EASE }}
                            className="absolute left-1/2 top-full w-[340px] -translate-x-1/2 pt-3"
                          >
                            <ul className="rounded-md border border-n-150 bg-white p-2 shadow-card-hover">
                              {item.children.map((c) => (
                                <li key={c.href}>
                                  <Link href={c.href} className="group flex flex-col rounded-sm px-4 py-3 transition-colors hover:bg-red-50 focus-visible:bg-red-50">
                                    <span className="font-semibold text-ink group-hover:text-red-700">{c.label}</span>
                                    <span className="text-sm text-muted">{c.desc}</span>
                                  </Link>
                                </li>
                              ))}
                              <li className="mt-1 border-t border-n-150 pt-1">
                                <Link href="/services" className="flex min-h-11 items-center px-4 text-sm font-semibold text-red-700 hover:underline">
                                  All services →
                                </Link>
                              </li>
                            </ul>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </li>
                  ) : (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        aria-current={isActive(item.href) ? "page" : undefined}
                        className={cn(
                          "relative inline-flex min-h-11 items-center rounded-full px-4 text-[15px] font-semibold transition-colors",
                          isActive(item.href) ? "text-ink" : "text-n-800 hover:text-red-600",
                        )}
                      >
                        {isActive(item.href) && <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-full bg-red-50" transition={{ type: "spring", stiffness: 260, damping: 24 }} />}
                        {item.label}
                      </Link>
                    </li>
                  ),
                )}
              </ul>
            </nav>

            <div className="flex items-center gap-3">
              <AnimatePresence>
                {scrolled && (
                  <motion.a
                    href={telLink}
                    initial={{ opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 12 }}
                    transition={{ duration: 0.3, ease: EASE }}
                    className="hidden min-h-11 items-center gap-2 text-sm font-semibold text-ink hover:text-red-600 xl:inline-flex"
                  >
                    <Phone className="h-4 w-4 text-red-500" strokeWidth={1.8} />
                    <span className="t-num font-semibold">{site.phoneDisplay}</span>
                  </motion.a>
                )}
              </AnimatePresence>
              <div className="hidden sm:block">
                <EnquireButton size="sm" className="!rounded-none !px-5 !shadow-none" arrow={false}>
                  Book a site visit
                </EnquireButton>
              </div>
              <button
                className="grid h-11 w-11 place-items-center rounded-full border border-n-200 text-ink lg:hidden"
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                aria-expanded={menuOpen}
                aria-controls="mobile-menu"
                onClick={() => setMenuOpen((o) => !o)}
              >
                {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile full-screen menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-white px-5 pb-8 pt-24 lg:hidden"
          >
            <div className="pointer-events-none absolute -right-24 top-20 h-72 w-72 rounded-full bg-red-500/10 blur-3xl" />
            <nav aria-label="Mobile">
              <ul className="flex flex-col">
                {nav.map((item, i) => (
                  <motion.li
                    key={item.label}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, ease: EASE, delay: 0.05 + i * 0.05 }}
                    className="border-b border-n-150"
                  >
                    <Link href={item.href} className="flex min-h-16 items-center justify-between text-[28px] font-extrabold tracking-[-0.02em]">
                      {item.label}
                      <span className="text-red-500">→</span>
                    </Link>
                    {item.children && (
                      <ul className="-mt-2 flex flex-wrap gap-2 pb-4">
                        {item.children.map((c) => (
                          <li key={c.href}>
                            <Link href={c.href} className="inline-flex min-h-11 items-center rounded-full border border-pinkline bg-red-50 px-4 text-sm font-semibold text-red-700">
                              {c.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </motion.li>
                ))}
              </ul>
            </nav>
            <div className="mt-auto grid gap-3 pt-8">
              <a href={telLink} className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full border-[1.5px] border-red-500 font-semibold text-red-600">
                <Phone className="h-5 w-5" strokeWidth={1.8} /> Call {site.phoneDisplay}
              </a>
              <a href={waLink()} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full bg-success font-semibold text-white">
                <WhatsAppIcon /> WhatsApp us
              </a>
              <p lang="hi" className="hindi mt-2 text-center">
                {site.hindiLine}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
