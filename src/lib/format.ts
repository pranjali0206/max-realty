import type { Price } from "@/data/projects";

/** 100000 -> "1,00,000" (Indian digit grouping) */
export function groupIN(n: number): string {
  return Math.round(n).toLocaleString("en-IN");
}

/** Compact rupees: 5500000 -> "₹55 L", 12000000 -> "₹1.2 Cr", 85000 -> "₹85,000" */
export function rupeesCompact(n: number): string {
  if (n >= 1_00_00_000) return `₹${trim(n / 1_00_00_000)} Cr`;
  if (n >= 1_00_000) return `₹${trim(n / 1_00_000)} L`;
  return `₹${groupIN(n)}`;
}

function trim(x: number) {
  return (Math.round(x * 100) / 100).toString();
}

/**
 * A price is never shown without its unit.
 * total    -> "From ₹55 L"        (or "From ₹[PRICE]")
 * per-sqft -> "₹2,450/sq ft"      (or "₹[RATE]/sq ft")
 */
export function priceLabel(p: Price): { main: string; unit: string } {
  if (p.unit === "per-sqft") {
    return { main: p.value ? `₹${groupIN(p.value)}` : "₹[RATE]", unit: "/sq ft" };
  }
  return { main: p.value ? `From ${rupeesCompact(p.value)}` : "From ₹[PRICE]", unit: "total" };
}

export function priceText(p: Price): string {
  const { main, unit } = priceLabel(p);
  return p.unit === "per-sqft" ? `${main}${unit}` : main;
}
