"use client";

import { useState, type FormEvent } from "react";
import { Icon } from "./Icon";
import { Reveal } from "./Reveal";
import { siteConfig } from "@/content/config";
import type { Dictionary, Lang } from "@/content";

type Status = "idle" | "sending" | "success" | "error";

export function LeadForm({ t, lang }: { t: Dictionary; lang: Lang }) {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    setStatus("sending");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, lang, page: window.location.href }),
      });
      if (!res.ok) throw new Error("request failed");
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="lead" className="relative overflow-hidden bg-teal-dark py-20 text-white lg:py-28">
      <div
        className="pointer-events-none absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "radial-gradient(circle at 80% 15%, #ffffff 0, transparent 42%), radial-gradient(circle at 10% 90%, #ffffff 0, transparent 38%)",
        }}
      />

      <div className="container-x relative grid gap-12 lg:grid-cols-[0.95fr_1fr] lg:items-center lg:gap-20">
        <Reveal>
          <p className="eyebrow flex items-center gap-3 text-gold-light">
            <span className="h-px w-8 bg-gold-light/60" />
            {t.form.eyebrow}
          </p>
          <h2 className="mt-4 text-[32px] leading-[1.12] text-white sm:text-[40px] lg:text-[46px]">
            {t.form.title} <span className="text-teal-light">{t.form.titleAccent}</span>
          </h2>
          <p className="mt-5 max-w-md text-[16px] leading-relaxed text-white/75">{t.form.text}</p>

          <div className="mt-9 rounded-3xl border border-white/15 bg-white/5 p-6 backdrop-blur-sm">
            <p className="text-[15px] leading-relaxed text-white/80">{t.form.ctScan}</p>
            <a
              href={siteConfig.whatsappCt}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-2.5 rounded-full bg-white px-6 py-3.5 font-semibold text-teal-dark transition-transform hover:-translate-y-0.5"
            >
              <Icon name="whatsapp" size={20} />
              {t.form.ctScanCta}
            </a>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="rounded-[2rem] bg-white p-6 text-ink shadow-soft sm:p-9">
            {status === "success" ? (
              <div className="flex flex-col items-center py-10 text-center">
                <span className="grid h-16 w-16 place-items-center rounded-full bg-teal-light text-teal">
                  <Icon name="check" size={30} />
                </span>
                <h3 className="mt-6 text-2xl">{t.form.successTitle}</h3>
                <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-muted">
                  {t.form.successText}
                </p>
                <a
                  href={siteConfig.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary mt-7"
                >
                  <Icon name="whatsapp" size={20} />
                  WhatsApp
                </a>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="flex flex-col gap-5" noValidate={false}>
                <Field label={t.form.name}>
                  <input
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder={t.form.namePlaceholder}
                    className={inputClass}
                  />
                </Field>

                <Field label={t.form.phone}>
                  <input
                    name="phone"
                    type="tel"
                    required
                    autoComplete="tel"
                    placeholder={t.form.phonePlaceholder}
                    className={inputClass}
                  />
                </Field>

                <Field label={t.form.topic}>
                  <select name="topic" className={`${inputClass} appearance-none pr-10`} defaultValue={t.form.topics[0]}>
                    {t.form.topics.map((topic) => (
                      <option key={topic} value={topic}>
                        {topic}
                      </option>
                    ))}
                  </select>
                </Field>

                <Field label={t.form.comment}>
                  <textarea
                    name="comment"
                    rows={3}
                    placeholder={t.form.commentPlaceholder}
                    className={`${inputClass} resize-none`}
                  />
                </Field>

                <label className="flex cursor-pointer items-start gap-3 text-[13px] leading-snug text-muted">
                  <input
                    type="checkbox"
                    name="consent"
                    required
                    defaultChecked
                    className="mt-0.5 h-4 w-4 shrink-0 accent-[var(--color-teal)]"
                  />
                  {t.form.consent}
                </label>

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="btn btn-primary group w-full disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {status === "sending" ? t.form.submitting : t.form.submit}
                  {status === "sending" ? null : (
                    <Icon
                      name="arrowRight"
                      size={20}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  )}
                </button>

                {status === "error" ? (
                  <p className="text-center text-[14px] text-red-600">{t.form.errorText}</p>
                ) : (
                  <p className="text-center text-[12px] leading-snug text-muted">
                    {t.form.privacy}
                  </p>
                )}
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const inputClass =
  "w-full rounded-2xl border border-line bg-cream/60 px-5 py-4 text-[15px] text-ink outline-none transition-colors placeholder:text-muted/70 focus:border-teal focus:bg-white";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-2 block text-[13px] font-semibold text-ink-soft">{label}</span>
      {children}
    </label>
  );
}
