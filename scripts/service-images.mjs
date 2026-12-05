/**
 * Builds /public/images/services/*.webp at the sizes the service pages expect.
 *
 *   node scripts/service-images.mjs <source-dir>
 *
 * For each file below, looks for <source-dir>/<name>.(jpg|jpeg|png|webp). If found it is
 * cover-cropped to size and saved as WebP (quality 75, stepping down until < ~200 KB).
 * If not found, a neutral #F3F2F4 placeholder with the file name is written instead.
 * Prompts for every image: docs/IMAGE_PROMPTS.md
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const OUT = path.resolve("public/images/services");
const SRC = process.argv[2] ? path.resolve(process.argv[2]) : null;

export const images = [
  ["services-hub-hero", 1600, 900],
  ["home-loans-hero", 1200, 900],
  ["home-loans-card", 800, 600],
  ["legal-documents-hero", 1200, 900],
  ["legal-documents-card", 800, 600],
  ["emi-calculator-hero", 1200, 900],
  ["emi-calculator-card", 800, 600],
  ["property-valuation-hero", 1200, 900],
  ["property-valuation-card", 800, 600],
  ["resale-assistance-hero", 1200, 900],
  ["resale-assistance-card", 800, 600],
  ["cta-band-bg", 1920, 600],
];

const MAX_BYTES = 200 * 1024;
fs.mkdirSync(OUT, { recursive: true });

function findSource(name) {
  if (!SRC) return null;
  for (const ext of ["jpg", "jpeg", "png", "webp"]) {
    const p = path.join(SRC, `${name}.${ext}`);
    if (fs.existsSync(p)) return p;
  }
  return null;
}

function placeholderSvg(name, w, h) {
  const fs1 = Math.round(Math.min(w, h) / 14);
  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">
  <rect width="100%" height="100%" fill="#F3F2F4"/>
  <text x="50%" y="50%" text-anchor="middle" dominant-baseline="middle" font-family="Arial, sans-serif" font-size="${fs1}" fill="#9A9AA6">${name}.webp</text>
  <text x="50%" y="${50 + fs1 / 4}%" dy="${fs1 * 1.4}" text-anchor="middle" font-family="Arial, sans-serif" font-size="${Math.round(fs1 / 2)}" fill="#9A9AA6">${w}×${h} · placeholder</text>
</svg>`);
}

const report = [];
for (const [name, w, h] of images) {
  const src = findSource(name);
  const out = path.join(OUT, `${name}.webp`);
  let buf;
  if (src) {
    for (const q of [75, 70, 65, 60, 55]) {
      buf = await sharp(src).resize(w, h, { fit: "cover", position: "attention" }).webp({ quality: q, effort: 6 }).toBuffer();
      if (buf.length <= MAX_BYTES) break;
    }
  } else if (!fs.existsSync(out) || process.argv.includes("--force-placeholders")) {
    buf = await sharp(placeholderSvg(name, w, h)).webp({ quality: 80 }).toBuffer();
  }
  if (buf) fs.writeFileSync(out, buf);
  const size = fs.statSync(out).size;
  report.push(`${src ? "generated  " : buf ? "placeholder" : "kept       "} ${name}.webp ${w}x${h} ${(size / 1024).toFixed(0)} KB`);
}
console.log(report.join("\n"));
