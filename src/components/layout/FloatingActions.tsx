"use client";

import { motion } from "framer-motion";
import { CalendarCheck, Phone } from "lucide-react";
import { telLink, waLink } from "@/data/site";
import { spring } from "@/lib/motion";
import { WhatsAppIcon } from "@/components/ui/icons";
import { useEnquiry } from "./Enquiry";

/** Desktop: floating WhatsApp + Call circles. Mobile: sticky bottom bar [Call] [WhatsApp] [Book visit]. */
export function FloatingActions({ project }: { project?: string }) {
  const { open } = useEnquiry();
  return (
    <>
      <div className="fixed bottom-6 right-6 z-40 hidden flex-col gap-3 lg:flex">
        <motion.a
          href={waLink(project)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          whileHover={{ scale: 1.06, y: -2 }}
          whileTap={{ scale: 0.96 }}
          transition={spring}
          className="grid h-14 w-14 place-items-center rounded-full bg-success text-white"
        >
          <WhatsAppIcon size={26} />
        </motion.a>
        <motion.a
          href={telLink}
          aria-label="Call Max Realty"
          whileHover={{ scale: 1.06, y: -2 }}
          whileTap={{ scale: 0.96 }}
          transition={spring}
          className="grid h-14 w-14 place-items-center rounded-full bg-red-500 text-white"
        >
          <Phone className="h-6 w-6" strokeWidth={1.8} />
        </motion.a>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-n-150 bg-white/95 px-3 pb-[max(env(safe-area-inset-bottom),8px)] pt-2 backdrop-blur-xl lg:hidden">
        <div className="grid grid-cols-3 gap-2">
          <a href={telLink} className="flex min-h-12 items-center justify-center gap-2 rounded-full border border-n-200 text-sm font-semibold text-ink">
            <Phone className="h-5 w-5 text-red-500" strokeWidth={1.8} /> Call
          </a>
          <a href={waLink(project)} target="_blank" rel="noopener noreferrer" className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-success text-sm font-semibold text-white">
            <WhatsAppIcon /> WhatsApp
          </a>
          <button onClick={() => open({ project, mode: "visit" })} className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-red-600 text-sm font-semibold text-white">
            <CalendarCheck className="h-5 w-5" strokeWidth={1.8} /> Book visit
          </button>
        </div>
      </div>
    </>
  );
}
