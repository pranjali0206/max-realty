/**
 * Lead form entry point. Kept free of "use client" so server components can import the
 * field presets (F) as real values; the interactive form itself lives in LeadFormClient.
 */
import { projects } from "@/data/projects";
import { buyTimelines } from "@/data/site";
import { serviceOptions } from "@/content/services/meta";

export { LeadForm } from "./LeadFormClient";

export const projectOptions = [...projects.map((p) => p.name), "Not sure yet"];

export type FieldDef =
  | { name: string; kind: "text" | "email"; label: string; required?: boolean; autoComplete?: string; span?: 2 }
  | { name: string; kind: "phone"; label: string; required?: boolean; span?: 2 }
  | { name: string; kind: "select"; label: string; options: readonly string[]; required?: boolean; span?: 2 }
  | { name: string; kind: "chips"; label: string; options: readonly string[]; span?: 2 }
  | { name: string; kind: "textarea"; label: string; required?: boolean; span?: 2 }
  /** Optional photo upload. Sent as multipart "photos". */
  | { name: string; kind: "photos"; label: string; span?: 2 }
  /** Required checkbox, value "yes" */
  | { name: string; kind: "consent"; label: string; span?: 2 };

export const F = {
  name: { name: "name", kind: "text", label: "Your name", required: true, autoComplete: "name" } as FieldDef,
  phone: { name: "phone", kind: "phone", label: "Phone", required: true } as FieldDef,
  email: { name: "email", kind: "email", label: "Email", autoComplete: "email" } as FieldDef,
  project: { name: "project", kind: "select", label: "Interested in", options: projectOptions } as FieldDef,
  timeline: { name: "timeline", kind: "chips", label: "When do you plan to buy? (optional)", options: buyTimelines, span: 2 } as FieldDef,
  timelineSelect: { name: "timeline", kind: "select", label: "When planning to buy", options: buyTimelines } as FieldDef,
  message: { name: "message", kind: "textarea", label: "Message", span: 2 } as FieldDef,
  messageOptional: { name: "message", kind: "textarea", label: "Message (optional)", span: 2 } as FieldDef,
  service: { name: "service", kind: "select", label: "Service", options: serviceOptions } as FieldDef,
};
