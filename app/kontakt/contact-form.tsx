"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

type Status = "idle" | "submitting" | "success" | "error";

const topics = [
  { value: "generelt", label: "Generelt" },
  { value: "bestilling", label: "Bestilling" },
  { value: "catering", label: "Catering" },
  { value: "samarbeid", label: "Samarbeid" },
];

export function ContactForm() {
  const [status, setStatus] = React.useState<Status>("idle");

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");
    // Simulate server submission. Replace with API route or service integration.
    await new Promise((r) => setTimeout(r, 900));
    setStatus("success");
    (e.target as HTMLFormElement).reset();
    setTimeout(() => setStatus("idle"), 5000);
  };

  return (
    <div>
      <h2 className="font-display text-2xl text-cocoa-700 dark:text-cream-100">
        Send oss en melding
      </h2>
      <p className="mt-2 text-sm text-cocoa-500/80 dark:text-cream-100/70">
        Vi svarer som regel innen 24 timer på hverdager.
      </p>

      <form onSubmit={onSubmit} className="mt-8 space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field
            id="name"
            label="Navn"
            type="text"
            placeholder="Fornavn Etternavn"
            required
          />
          <Field
            id="email"
            label="E-post"
            type="email"
            placeholder="navn@epost.no"
            required
          />
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field
            id="phone"
            label="Telefon (valgfritt)"
            type="tel"
            placeholder="+47 ..."
          />
          <div>
            <label
              htmlFor="topic"
              className="mb-2 block text-xs font-medium uppercase tracking-[0.18em] text-cocoa-500/80 dark:text-cream-100/65"
            >
              Hva gjelder det?
            </label>
            <select
              id="topic"
              name="topic"
              className="w-full rounded-2xl border border-cocoa-200/50 dark:border-cream-100/15 bg-cream-50 dark:bg-cocoa-800/60 px-4 py-3 text-sm text-cocoa-700 dark:text-cream-100 outline-none transition-all focus:border-terracotta-400 focus:ring-4 focus:ring-terracotta-200/40 dark:focus:ring-terracotta-700/30"
              defaultValue="generelt"
            >
              {topics.map((t) => (
                <option key={t.value} value={t.value}>
                  {t.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label
            htmlFor="message"
            className="mb-2 block text-xs font-medium uppercase tracking-[0.18em] text-cocoa-500/80 dark:text-cream-100/65"
          >
            Melding
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            required
            placeholder="Skriv hva du tenker..."
            className="w-full resize-none rounded-2xl border border-cocoa-200/50 dark:border-cream-100/15 bg-cream-50 dark:bg-cocoa-800/60 px-4 py-3 text-sm text-cocoa-700 dark:text-cream-100 outline-none transition-all placeholder:text-cocoa-400 dark:placeholder:text-cream-100/30 focus:border-terracotta-400 focus:ring-4 focus:ring-terracotta-200/40 dark:focus:ring-terracotta-700/30"
          />
        </div>

        <label className="flex items-start gap-3 text-xs text-cocoa-500/80 dark:text-cream-100/65">
          <input
            type="checkbox"
            required
            className="mt-0.5 h-4 w-4 rounded border-cocoa-300 text-terracotta-500 focus:ring-terracotta-400"
          />
          <span>
            Jeg samtykker til at Mediterranean Bakeri lagrer informasjonen
            min for å kunne svare på henvendelsen.
          </span>
        </label>

        <div className="flex flex-wrap items-center gap-4">
          <button
            type="submit"
            disabled={status === "submitting"}
            className={cn(
              "btn-primary",
              status === "submitting" && "opacity-70"
            )}
          >
            {status === "submitting" ? "Sender..." : "Send melding"}
            <Send className="h-4 w-4" />
          </button>

          <AnimatePresence>
            {status === "success" && (
              <motion.span
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="inline-flex items-center gap-2 text-sm font-medium text-olive-500 dark:text-olive-200"
              >
                <CheckCircle2 className="h-4 w-4" />
                Takk! Vi tar kontakt snart.
              </motion.span>
            )}
          </AnimatePresence>
        </div>
      </form>
    </div>
  );
}

function Field({
  id,
  label,
  type,
  placeholder,
  required,
}: {
  id: string;
  label: string;
  type: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-2 block text-xs font-medium uppercase tracking-[0.18em] text-cocoa-500/80 dark:text-cream-100/65"
      >
        {label}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        required={required}
        placeholder={placeholder}
        className="w-full rounded-2xl border border-cocoa-200/50 dark:border-cream-100/15 bg-cream-50 dark:bg-cocoa-800/60 px-4 py-3 text-sm text-cocoa-700 dark:text-cream-100 outline-none transition-all placeholder:text-cocoa-400 dark:placeholder:text-cream-100/30 focus:border-terracotta-400 focus:ring-4 focus:ring-terracotta-200/40 dark:focus:ring-terracotta-700/30"
      />
    </div>
  );
}
