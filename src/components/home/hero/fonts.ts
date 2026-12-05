import { Noto_Serif_Devanagari, Playfair_Display } from "next/font/google";

/*
 * Hero-only fonts. Declared here (not in the root layout) so they are preloaded on the home page only.
 * Playfair Display is a variable font: one file covers the 500 and 600 weights the hero uses.
 * Noto Serif Devanagari: only 600 is rendered (the Hindi quote), so only 600 is loaded.
 */
export const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair", display: "swap" });
export const devanagariSerif = Noto_Serif_Devanagari({ subsets: ["devanagari"], weight: "600", variable: "--font-deva-serif", display: "swap" });
