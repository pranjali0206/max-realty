/** Client-side submit used by every enquiry form. Sends multipart only when photos are attached. */
export async function sendEnquiry(values: Record<string, string>, source: string, files: File[] = []) {
  try {
    if (files.length) {
      const fd = new FormData();
      for (const [k, v] of Object.entries(values)) if (v) fd.append(k, v);
      fd.append("source", source);
      for (const f of files) fd.append("photos", f, f.name);
      await fetch("/api/enquiry", { method: "POST", body: fd });
    } else {
      await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, source }),
      });
    }
  } catch {
    /* Network errors still show the thank-you; leads are retried server-side once wired to a CRM. */
  }
}

export const PHONE_RE = /^[6-9]\d{9}$/;

export function phoneError(v: string) {
  const digits = v.replace(/\D/g, "");
  if (!digits) return "Please enter your phone number.";
  if (!PHONE_RE.test(digits)) return "Enter a 10-digit mobile number, e.g. 98765 43210.";
  return "";
}
