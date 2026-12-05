import { NextResponse } from "next/server";
import { serviceConfig } from "@/config/services";

/**
 * Receives every enquiry (modal, inline forms, brochure, developer, partner, valuation and resale forms).
 * Accepts JSON, or multipart/form-data when photos are attached (field "photos").
 *
 * TODO: forward to the CRM / email / WhatsApp Business API, and store uploaded photos
 * (e.g. object storage) and attach their links to the lead. Nothing is stored yet:
 * photos are validated and counted, then dropped.
 */
export async function POST(req: Request) {
  const type = req.headers.get("content-type") ?? "";
  let body: Record<string, string> = {};
  let photos: File[] = [];

  if (type.includes("multipart/form-data")) {
    const fd = await req.formData().catch(() => null);
    if (!fd) return NextResponse.json({ ok: false, error: "Invalid form data." }, { status: 400 });
    for (const [k, v] of fd.entries()) {
      if (typeof v === "string") body[k] = v;
      else if (k === "photos") photos.push(v);
    }
    const { maxFiles, maxMb } = serviceConfig.uploads;
    photos = photos.filter((f) => f.type.startsWith("image/") && f.size <= maxMb * 1024 * 1024).slice(0, maxFiles);
  } else {
    body = ((await req.json().catch(() => null)) as Record<string, string> | null) ?? {};
  }

  if (!String(body.phone ?? "").replace(/\D/g, "").match(/^[6-9]\d{9}$/)) {
    return NextResponse.json({ ok: false, error: "A valid phone number is required." }, { status: 400 });
  }
  console.info("[enquiry]", {
    source: body.source,
    project: body.project,
    service: body.service,
    photos: photos.length,
    at: new Date().toISOString(),
  });
  return NextResponse.json({ ok: true });
}
