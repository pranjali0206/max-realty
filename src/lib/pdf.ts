/**
 * Tiny dependency-free PDF writer for the "Documents you'll need" checklists.
 * A4, Helvetica (built-in, WinAnsi), text + tick boxes only. Non-Latin text is transliterated.
 */

type Group = { title: string; items: string[] };
export type ChecklistDoc = { title: string; intro: string; groups: Group[]; footer: string[] };

const W = 595.28;
const H = 841.89;
const M = 56; // margin

/** Built-in fonts only support WinAnsi. Map common typographic chars, drop anything else. */
function ascii(s: string) {
  return s
    .replace(/[‘’]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/[–—]/g, "-")
    .replace(/₹/g, "Rs ")
    .replace(/×/g, "x")
    .replace(/…/g, "...")
    .replace(/[^\x20-\x7E]/g, "");
}
const esc = (s: string) => ascii(s).replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");

/** Greedy wrap using an average Helvetica glyph width (good enough for short checklist lines). */
function wrap(text: string, size: number, width: number) {
  const max = Math.floor(width / (size * 0.5));
  const out: string[] = [];
  let line = "";
  for (const word of ascii(text).split(/\s+/)) {
    if ((line + " " + word).trim().length > max) {
      if (line) out.push(line);
      line = word;
    } else line = (line + " " + word).trim();
  }
  if (line) out.push(line);
  return out;
}

export function checklistPdf(doc: ChecklistDoc): Uint8Array {
  const pages: string[] = [];
  let ops: string[] = [];
  let y = H - M;

  const newPage = () => {
    pages.push(ops.join("\n"));
    ops = [];
    y = H - M;
  };
  const ensure = (h: number) => {
    if (y - h < M + 40) newPage();
  };
  const text = (s: string, x: number, size: number, bold = false, rgb = "0.086 0.086 0.114") => {
    ops.push(`BT /${bold ? "F2" : "F1"} ${size} Tf ${rgb} rg ${x.toFixed(2)} ${y.toFixed(2)} Td (${esc(s)}) Tj ET`);
  };

  // Header band
  ops.push(`0.925 0.094 0.141 rg ${M} ${H - M + 14} 40 4 re f`);
  text("MAX REALTY - CHECKLIST", M, 9, true, "0.353 0.353 0.4");
  y -= 30;
  for (const l of wrap(doc.title, 22, W - 2 * M)) {
    text(l, M, 22, true);
    y -= 28;
  }
  for (const l of wrap(doc.intro, 11, W - 2 * M)) {
    text(l, M, 11, false, "0.353 0.353 0.4");
    y -= 16;
  }
  y -= 14;

  for (const g of doc.groups) {
    ensure(48);
    text(g.title.toUpperCase(), M, 10, true, "0.639 0.082 0.114");
    y -= 22;
    for (const item of g.items) {
      const lines = wrap(item, 12, W - 2 * M - 28);
      ensure(lines.length * 17 + 8);
      // Tick box
      ops.push(`0.6 0.6 0.65 RG 1 w ${M} ${(y - 3).toFixed(2)} 12 12 re S`);
      for (const l of lines) {
        text(l, M + 24, 12);
        y -= 17;
      }
      y -= 6;
    }
    y -= 12;
  }

  ensure(doc.footer.length * 14 + 20);
  ops.push(`0.89 0.89 0.92 RG 0.75 w ${M} ${(y + 6).toFixed(2)} m ${W - M} ${(y + 6).toFixed(2)} l S`);
  y -= 12;
  for (const f of doc.footer) {
    for (const l of wrap(f, 9, W - 2 * M)) {
      text(l, M, 9, false, "0.353 0.353 0.4");
      y -= 13;
    }
  }
  pages.push(ops.join("\n"));

  // Assemble objects: 1 catalog, 2 pages, 3 F1, 4 F2, then (content, page) pairs.
  const objs: string[] = [];
  const pageIds = pages.map((_, i) => 6 + i * 2);
  objs[1] = "<< /Type /Catalog /Pages 2 0 R >>";
  objs[2] = `<< /Type /Pages /Kids [${pageIds.map((id) => `${id} 0 R`).join(" ")}] /Count ${pages.length} >>`;
  objs[3] = "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>";
  objs[4] = "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>";
  pages.forEach((content, i) => {
    const cid = 5 + i * 2;
    objs[cid] = `<< /Length ${content.length} >>\nstream\n${content}\nendstream`;
    objs[cid + 1] = `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${W} ${H}] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${cid} 0 R >>`;
  });

  let out = "%PDF-1.4\n";
  const offsets: number[] = [];
  for (let i = 1; i < objs.length; i++) {
    offsets[i] = out.length;
    out += `${i} 0 obj\n${objs[i]}\nendobj\n`;
  }
  const xref = out.length;
  out += `xref\n0 ${objs.length}\n0000000000 65535 f \n`;
  for (let i = 1; i < objs.length; i++) out += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
  out += `trailer\n<< /Size ${objs.length} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`;
  // Everything is ASCII, so string length === byte length.
  return new TextEncoder().encode(out);
}
