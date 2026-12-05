"use client";

import { ChevronDown, ImagePlus, X } from "lucide-react";
import { useEffect, useId, useMemo, useState } from "react";
import { cn } from "@/lib/cn";

const box =
  "peer block w-full rounded-sm border bg-white px-4 pb-2 pt-6 text-[16px] text-ink outline-none transition-[border-color,box-shadow] duration-200 ease-out-premium placeholder:text-transparent hover:border-n-400 focus:border-red-500 focus:ring-4 focus:ring-red-500/15 disabled:bg-n-100 disabled:text-n-400";

const labelCls =
  "pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 origin-left text-[15px] text-muted transition-all duration-200 ease-out-premium peer-focus:top-3.5 peer-focus:text-[12px] peer-focus:font-semibold peer-focus:text-red-700 peer-[:not(:placeholder-shown)]:top-3.5 peer-[:not(:placeholder-shown)]:text-[12px] peer-[:not(:placeholder-shown)]:font-semibold";

type Base = { label: string; error?: string; required?: boolean; className?: string; hint?: string };

function Msg({ id, error, hint }: { id: string; error?: string; hint?: string }) {
  if (error) return <p id={id} role="alert" className="mt-1.5 text-[13px] font-medium text-red-700">{error}</p>;
  if (hint) return <p id={id} className="mt-1.5 text-[13px] text-muted">{hint}</p>;
  return null;
}

export function TextField({
  label,
  error,
  required,
  className,
  hint,
  ...input
}: Base & React.InputHTMLAttributes<HTMLInputElement>) {
  const id = useId();
  return (
    <div className={className}>
      <div className="relative">
        <input
          id={id}
          placeholder=" "
          required={required}
          aria-invalid={!!error}
          aria-describedby={error || hint ? `${id}-m` : undefined}
          className={cn(box, "h-14", error ? "border-red-500" : "border-n-200")}
          {...input}
        />
        <label htmlFor={id} className={labelCls}>
          {label}
          {required && <span className="text-red-500"> *</span>}
        </label>
      </div>
      <Msg id={`${id}-m`} error={error} hint={hint} />
    </div>
  );
}

export function PhoneField({ label, error, required, className, hint, ...input }: Base & React.InputHTMLAttributes<HTMLInputElement>) {
  const id = useId();
  return (
    <div className={className}>
      <div className="relative">
        <span className="pointer-events-none absolute bottom-[9px] left-4 text-[16px] font-semibold text-ink">+91</span>
        <input
          id={id}
          type="tel"
          inputMode="numeric"
          autoComplete="tel-national"
          maxLength={11}
          placeholder="98765 43210"
          required={required}
          aria-invalid={!!error}
          aria-describedby={error || hint ? `${id}-m` : undefined}
          className={cn(box, "h-14 pl-[52px] placeholder:!text-n-400", error ? "border-red-500" : "border-n-200")}
          {...input}
        />
        <label htmlFor={id} className="pointer-events-none absolute left-4 top-3.5 -translate-y-1/2 text-[12px] font-semibold text-muted peer-focus:text-red-700">
          {label}
          {required && <span className="text-red-500"> *</span>}
        </label>
      </div>
      <Msg id={`${id}-m`} error={error} hint={hint} />
    </div>
  );
}

export function SelectField({
  label,
  error,
  required,
  className,
  options,
  placeholder = "Select",
  hint,
  ...select
}: Base & React.SelectHTMLAttributes<HTMLSelectElement> & { options: readonly string[]; placeholder?: string }) {
  const id = useId();
  return (
    <div className={className}>
      <div className="relative">
        <select
          id={id}
          required={required}
          aria-invalid={!!error}
          className={cn(box, "h-14 appearance-none pr-11", error ? "border-red-500" : "border-n-200")}
          defaultValue={select.value === undefined ? "" : undefined}
          {...select}
        >
          <option value="" disabled>
            {placeholder}
          </option>
          {options.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
        <label htmlFor={id} className="pointer-events-none absolute left-4 top-3.5 -translate-y-1/2 text-[12px] font-semibold text-muted peer-focus:text-red-700">
          {label}
          {required && <span className="text-red-500"> *</span>}
        </label>
        <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted" strokeWidth={1.8} />
      </div>
      <Msg id={`${id}-m`} error={error} hint={hint} />
    </div>
  );
}

export function TextAreaField({ label, error, required, className, ...ta }: Base & React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const id = useId();
  return (
    <div className={className}>
      <div className="relative">
        <textarea
          id={id}
          placeholder=" "
          rows={4}
          required={required}
          className={cn(box, "min-h-32 resize-y pt-7", error ? "border-red-500" : "border-n-200")}
          {...ta}
        />
        <label htmlFor={id} className={cn(labelCls, "top-6 peer-focus:top-3.5 peer-[:not(:placeholder-shown)]:top-3.5")}>
          {label}
          {required && <span className="text-red-500"> *</span>}
        </label>
      </div>
      <Msg id={`${id}-m`} error={error} />
    </div>
  );
}

/** Radio pills, e.g. "When do you plan to buy?" */
export function ChoiceChips({
  legend,
  name,
  options,
  value,
  onChange,
}: {
  legend: string;
  name: string;
  options: readonly string[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <fieldset>
      <legend className="mb-2 text-[13px] font-semibold text-ink">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => {
          const on = value === o;
          return (
            <label
              key={o}
              className={cn(
                "inline-flex min-h-11 cursor-pointer items-center rounded-full border px-4 text-sm font-medium transition-colors duration-200 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-red-500",
                on ? "border-red-500 bg-red-50 text-red-700" : "border-n-200 bg-white text-ink hover:border-n-400",
              )}
            >
              <input type="radio" name={name} value={o} checked={on} onChange={() => onChange(o)} className="sr-only" />
              {o}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

/** Optional photo upload: dashed drop area, thumbnails, remove buttons. Limits come from the caller. */
export function PhotoField({
  label,
  files,
  onChange,
  maxFiles,
  maxMb,
  accept,
  error,
  className,
}: {
  label: string;
  files: File[];
  onChange: (f: File[]) => void;
  maxFiles: number;
  maxMb: number;
  accept: string;
  error?: string;
  className?: string;
}) {
  const id = useId();
  const [note, setNote] = useState("");
  const previews = useMemo(() => files.map((f) => ({ f, url: URL.createObjectURL(f) })), [files]);
  useEffect(() => () => previews.forEach((p) => URL.revokeObjectURL(p.url)), [previews]);

  const add = (list: FileList | null) => {
    if (!list) return;
    const ok: File[] = [];
    let skipped = 0;
    for (const f of Array.from(list)) {
      if (!f.type.startsWith("image/") || f.size > maxMb * 1024 * 1024) skipped++;
      else ok.push(f);
    }
    const next = [...files, ...ok].slice(0, maxFiles);
    const over = files.length + ok.length - next.length;
    setNote(skipped || over ? `${skipped + over} file(s) skipped. Photos only, up to ${maxMb} MB each, max ${maxFiles}.` : "");
    onChange(next);
  };

  return (
    <div className={className}>
      <label
        htmlFor={id}
        className={cn(
          "flex min-h-24 cursor-pointer flex-col items-center justify-center gap-1 rounded-sm border-[1.5px] border-dashed bg-n-50 px-4 py-5 text-center transition-colors hover:border-red-500 hover:bg-red-50 has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-red-500/15",
          error ? "border-red-500" : "border-n-200",
        )}
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          add(e.dataTransfer.files);
        }}
      >
        <ImagePlus className="h-6 w-6 text-red-500" strokeWidth={1.8} aria-hidden="true" />
        <span className="text-[15px] font-semibold text-ink">{label}</span>
        <span className="text-[13px] text-muted">
          Tap to choose or drop photos · up to {maxFiles}, {maxMb} MB each
        </span>
        <input
          id={id}
          type="file"
          multiple
          accept={accept}
          className="sr-only"
          aria-describedby={`${id}-m`}
          onChange={(e) => {
            add(e.target.files);
            e.target.value = "";
          }}
        />
      </label>
      {previews.length > 0 && (
        <ul className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-6" aria-label="Selected photos">
          {previews.map(({ f, url }, i) => (
            <li key={url} className="relative aspect-square overflow-hidden rounded-sm border border-n-150 bg-n-100">
              {/* eslint-disable-next-line @next/next/no-img-element -- local blob preview */}
              <img src={url} alt={f.name} className="h-full w-full object-cover" />
              <button
                type="button"
                onClick={() => onChange(files.filter((_, j) => j !== i))}
                aria-label={`Remove ${f.name}`}
                className="absolute right-1 top-1 grid h-7 w-7 place-items-center rounded-full bg-ink/75 text-white hover:bg-ink"
              >
                <X className="h-4 w-4" />
              </button>
            </li>
          ))}
        </ul>
      )}
      <p id={`${id}-m`} role={error ? "alert" : undefined} className={cn("mt-1.5 text-[13px]", error ? "font-medium text-red-700" : "text-muted")}>
        {error || note}
      </p>
    </div>
  );
}

export function ConsentField({
  label,
  checked,
  onChange,
  error,
  className,
}: {
  label: React.ReactNode;
  checked: boolean;
  onChange: (v: boolean) => void;
  error?: string;
  className?: string;
}) {
  const id = useId();
  return (
    <div className={className}>
      <label htmlFor={id} className="flex cursor-pointer items-start gap-3 text-[14px] leading-snug text-n-800">
        <input
          id={id}
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-m` : undefined}
          className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer accent-red-600"
        />
        <span>
          {label} <span className="text-red-500">*</span>
        </span>
      </label>
      <Msg id={`${id}-m`} error={error} />
    </div>
  );
}
