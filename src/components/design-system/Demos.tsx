"use client";

import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { useState } from "react";
import { buyTimelines } from "@/data/site";
import { projectOptions } from "@/components/forms/LeadForm";
import { ChoiceChips, PhoneField, SelectField, TextAreaField, TextField } from "@/components/forms/fields";
import { spring } from "@/lib/motion";

/** Form field states: empty, filled, error, disabled, phone, select, chips, textarea. */
export function FieldsDemo() {
  const [chip, setChip] = useState<string>(buyTimelines[0]);
  const [phone, setPhone] = useState("98765 43210");
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <TextField label="Your name" hint="Default (focus to see the label lift and red ring)" />
      <TextField label="Your name" defaultValue="Priya Sharma" hint="Filled" />
      <TextField label="Email" defaultValue="priya@" error="That email doesn't look right." />
      <TextField label="Company" disabled hint="Disabled" />
      <PhoneField label="Phone" required value={phone} onChange={(e) => setPhone(e.target.value)} />
      <PhoneField label="Phone" required defaultValue="12345" error="Enter a 10-digit mobile number, e.g. 98765 43210." />
      <SelectField label="Interested in" options={projectOptions} />
      <TextAreaField label="Message" />
      <div className="md:col-span-2">
        <ChoiceChips legend="When do you plan to buy?" name="ds-timeline" options={buyTimelines} value={chip} onChange={setChip} />
      </div>
    </div>
  );
}

/** Vertical 9:16 video card (poster + play with pulse ring). Plays only when tapped. */
export function VideoCardDemo({ title, tag }: { title: string; tag: string }) {
  const [tapped, setTapped] = useState(false);
  return (
    <motion.button
      type="button"
      onClick={() => setTapped(true)}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
      transition={spring}
      aria-label={`Play video: ${title}, ${tag}`}
      className="group relative block aspect-[9/16] w-full overflow-hidden rounded-[20px] bg-n-900 text-left shadow-card"
    >
      <span className="absolute inset-0 bg-[radial-gradient(120%_80%_at_30%_20%,#f38c91_0%,#a3151d_45%,#16161d_100%)] opacity-80" aria-hidden="true" />
      <span className="bg-grid absolute inset-0 opacity-[0.06] [filter:invert(1)]" aria-hidden="true" />
      <span className="absolute left-1/2 top-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center">
        <span className="absolute inset-0 animate-pulse-ring rounded-full bg-white/40" aria-hidden="true" />
        <span className="relative grid h-16 w-16 place-items-center rounded-full bg-white text-red-500 shadow-card">
          <Play className="ml-1 h-6 w-6 fill-current" strokeWidth={1.8} />
        </span>
      </span>
      <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/90 to-transparent p-4 pt-12">
        <span className="t-eyebrow block text-white/70">{tag}</span>
        <span className="mt-1 block text-[17px] font-bold text-white">{title}</span>
      </span>
      {tapped && (
        <span role="status" className="absolute inset-x-4 top-4 rounded-sm bg-white/95 px-3 py-2 text-[13px] font-medium text-ink">
          Video loads here on tap (lazy). Add the reel URL in data.
        </span>
      )}
    </motion.button>
  );
}
