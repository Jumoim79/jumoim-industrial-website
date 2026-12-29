"use client";

import { useMemo, useState } from "react";
import { company, mailtoLink, whatsappLink } from "@/config/company";
import type { SiteDictionary } from "@/lib/i18n";
import { IconCheck, IconMail, IconWhatsApp } from "./icons";

type Labels = SiteDictionary["contact"]["form"];

type Fields = {
  name: string;
  company: string;
  country: string;
  email: string;
  projectType: string;
  material: string;
  quantity: string;
  tolerance: string;
  surfaceFinish: string;
  targetDate: string;
  description: string;
};

type Errors = Partial<Record<keyof Fields, string>>;

function makeReference() {
  const now = new Date();
  const date = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, "0")}${String(
    now.getDate(),
  ).padStart(2, "0")}`;
  const suffix = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `JUMOIM-RFQ-${date}-${suffix}`;
}

function buildEmailBody(fields: Fields, reference: string) {
  const value = (input: string) => (input.trim() ? input.trim() : "—");
  return [
    `Reference: ${reference}`,
    `Project type: ${fields.projectType}`,
    "",
    "CONTACT",
    `Name: ${fields.name}`,
    `Company: ${fields.company}`,
    `Country / region: ${fields.country}`,
    `Email: ${fields.email}`,
    "",
    "REQUIREMENTS",
    `Material / resin: ${value(fields.material)}`,
    `Estimated quantity: ${value(fields.quantity)}`,
    `Tolerance requirement: ${value(fields.tolerance)}`,
    `Surface finish: ${value(fields.surfaceFinish)}`,
    `Target delivery: ${value(fields.targetDate)}`,
    "",
    "TECHNICAL DESCRIPTION",
    fields.description.trim(),
    "",
    "FILES",
    "Attached to this email (STEP / IGES / STL / DWG / DXF / PDF).",
    "",
    "— Sent from the JUMOIM website RFQ form",
  ].join("\n");
}

function buildWhatsAppText(fields: Fields, reference: string) {
  const value = (input: string) => (input.trim() ? input.trim() : "—");
  const shortDescription =
    fields.description.trim().length > 700
      ? `${fields.description.trim().slice(0, 700)}…`
      : fields.description.trim();
  return [
    `RFQ ${reference}`,
    `Type: ${fields.projectType}`,
    `Company: ${fields.company} (${fields.country})`,
    `Contact: ${fields.name} · ${fields.email}`,
    `Material: ${value(fields.material)}`,
    `Quantity: ${value(fields.quantity)}`,
    `Tolerance: ${value(fields.tolerance)}`,
    `Finish: ${value(fields.surfaceFinish)}`,
    `Target: ${value(fields.targetDate)}`,
    "",
    shortDescription,
  ].join("\n");
}

export function RfqForm({ labels, defaultProjectType }: { labels: Labels; defaultProjectType?: string }) {
  const empty: Fields = {
    name: "",
    company: "",
    country: "",
    email: "",
    projectType: defaultProjectType ?? labels.projectTypes[0],
    material: "",
    quantity: "",
    tolerance: "",
    surfaceFinish: "",
    targetDate: "",
    description: "",
  };

  const [fields, setFields] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [reference, setReference] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const emailBody = useMemo(
    () => (reference ? buildEmailBody(fields, reference) : ""),
    [fields, reference],
  );
  const waText = useMemo(
    () => (reference ? buildWhatsAppText(fields, reference) : ""),
    [fields, reference],
  );

  const set = (key: keyof Fields, value: string) => {
    setFields((previous) => ({ ...previous, [key]: value }));
    setErrors((previous) => (previous[key] ? { ...previous, [key]: undefined } : previous));
  };

  const inputClass = (key: keyof Fields) =>
    `w-full border bg-white px-3.5 py-3 text-sm text-ink placeholder:text-steel-300 outline-none transition-colors focus:border-ink ${
      errors[key] ? "border-accent" : "border-line"
    }`;

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next: Errors = {};
    if (!fields.name.trim()) next.name = labels.errorRequired;
    if (!fields.company.trim()) next.company = labels.errorRequired;
    if (!fields.country.trim()) next.country = labels.errorRequired;
    if (!fields.email.trim()) next.email = labels.errorRequired;
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(fields.email.trim())) next.email = labels.errorEmail;
    if (!fields.description.trim()) next.description = labels.errorRequired;

    setErrors(next);
    if (Object.keys(next).length > 0) return;
    setReference(makeReference());
  }

  const field = (key: keyof Fields, label: string, options: { required?: boolean; placeholder?: string; type?: string } = {}) => (
    <div>
      <label htmlFor={`rfq-${key}`} className="block text-xs font-semibold uppercase tracking-wide text-ink">
        {label}
        {options.required ? <span className="ml-1 text-accent">*</span> : null}
      </label>
      <input
        id={`rfq-${key}`}
        name={key}
        type={options.type ?? "text"}
        value={fields[key]}
        onChange={(event) => set(key, event.target.value)}
        placeholder={options.placeholder}
        aria-invalid={errors[key] ? true : undefined}
        aria-describedby={errors[key] ? `rfq-${key}-error` : undefined}
        className={`mt-2 ${inputClass(key)}`}
      />
      {errors[key] ? (
        <p id={`rfq-${key}-error`} className="mt-1.5 text-xs text-accent-700">
          {errors[key]}
        </p>
      ) : null}
    </div>
  );

  if (reference) {
    return (
      <div className="border border-line bg-white p-6 md:p-8">
        <div className="flex items-start gap-4">
          <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center bg-patina/10 text-patina">
            <IconCheck className="h-5 w-5" />
          </span>
          <div>
            <h3 className="text-xl font-semibold leading-snug text-ink">{labels.handoffTitle}</h3>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-steel">{labels.handoffLead}</p>
          </div>
        </div>

        <dl className="mt-6 grid gap-4 border-y border-line py-5 sm:grid-cols-2">
          <div>
            <dt className="mono text-steel-300">{labels.referenceLabel}</dt>
            <dd className="mt-1.5 font-mono text-sm font-semibold text-ink">{reference}</dd>
          </div>
          <div>
            <dt className="mono text-steel-300">{labels.projectType}</dt>
            <dd className="mt-1.5 text-sm text-ink">{fields.projectType}</dd>
          </div>
        </dl>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a
            href={mailtoLink(`RFQ ${reference} — ${fields.projectType}`, emailBody)}
            className="btn btn-primary flex-1"
          >
            <IconMail className="h-4 w-4" />
            {labels.sendEmail}
          </a>
          <a
            href={whatsappLink(waText)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-dark flex-1"
          >
            <IconWhatsApp className="h-4 w-4" />
            {labels.sendWhatsapp}
          </a>
        </div>

        <div className="mt-5 flex flex-col gap-2 text-xs leading-relaxed text-steel">
          <p>{labels.composedNote}</p>
          <p className="font-semibold text-ink">{labels.attachNote}</p>
          <p>
            {company.email} · {company.whatsapp.display}
          </p>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => {
              setReference(null);
            }}
            className="btn btn-outline-dark px-4 py-2.5 text-xs"
          >
            {labels.edit}
          </button>
          <button
            type="button"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(`${emailBody}`);
                setCopied(true);
                window.setTimeout(() => setCopied(false), 2200);
              } catch {
                setCopied(false);
              }
            }}
            className="btn btn-outline-dark px-4 py-2.5 text-xs"
          >
            {copied ? labels.copied : labels.copy}
          </button>
        </div>

        <details className="mt-6">
          <summary className="cursor-pointer text-xs font-semibold uppercase tracking-wide text-steel">
            {labels.description}
          </summary>
          <pre className="mt-3 max-h-72 overflow-auto whitespace-pre-wrap border border-line bg-paper p-4 font-mono text-[11px] leading-relaxed text-steel">
            {emailBody}
          </pre>
        </details>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="border border-line bg-white p-6 md:p-8">
      <h2 className="text-2xl font-semibold leading-snug text-ink">{labels.title}</h2>
      <p className="mt-2 max-w-xl text-sm leading-relaxed text-steel">{labels.lead}</p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        {field("name", labels.name, { required: true, placeholder: labels.namePh })}
        {field("company", labels.company, { required: true, placeholder: labels.companyPh })}
        {field("country", labels.country, { required: true, placeholder: labels.countryPh })}
        {field("email", labels.email, { required: true, type: "email", placeholder: labels.emailPh })}

        <div className="sm:col-span-2">
          <label htmlFor="rfq-projectType" className="block text-xs font-semibold uppercase tracking-wide text-ink">
            {labels.projectType}
            <span className="ml-1 text-accent">*</span>
          </label>
          <select
            id="rfq-projectType"
            name="projectType"
            value={fields.projectType}
            onChange={(event) => set("projectType", event.target.value)}
            className="mt-2 w-full appearance-none border border-line bg-white px-3.5 py-3 text-sm text-ink outline-none transition-colors focus:border-ink"
          >
            {labels.projectTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        {field("material", labels.material, { placeholder: labels.materialPh })}
        {field("quantity", labels.quantity, { placeholder: labels.quantityPh })}
        {field("tolerance", labels.tolerance, { placeholder: labels.tolerancePh })}
        {field("surfaceFinish", labels.surfaceFinish, { placeholder: labels.surfaceFinishPh })}
        <div className="sm:col-span-2">
          {field("targetDate", labels.targetDate, { placeholder: labels.targetDatePh })}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="rfq-description" className="block text-xs font-semibold uppercase tracking-wide text-ink">
            {labels.description}
            <span className="ml-1 text-accent">*</span>
          </label>
          <textarea
            id="rfq-description"
            name="description"
            rows={6}
            value={fields.description}
            onChange={(event) => set("description", event.target.value)}
            placeholder={labels.descriptionPh}
            aria-invalid={errors.description ? true : undefined}
            aria-describedby={errors.description ? "rfq-description-error" : undefined}
            className={`mt-2 ${inputClass("description")}`}
          />
          {errors.description ? (
            <p id="rfq-description-error" className="mt-1.5 text-xs text-accent-700">
              {errors.description}
            </p>
          ) : null}
        </div>
      </div>

      <div className="mt-6 border-l-2 border-accent bg-paper p-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-ink">{labels.filesTitle}</p>
        <p className="mt-1.5 text-xs leading-relaxed text-steel">{labels.filesNote}</p>
      </div>

      <button type="submit" className="btn btn-primary mt-7 w-full sm:w-auto">
        {labels.submit}
        <IconCheck className="h-4 w-4" />
      </button>
    </form>
  );
}