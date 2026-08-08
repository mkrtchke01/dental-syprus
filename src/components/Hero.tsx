import Image from "next/image";
import { Icon } from "./Icon";
import { Reveal } from "./Reveal";
import { siteConfig } from "@/content/config";
import type { Dictionary } from "@/content";

export function Hero({ t }: { t: Dictionary }) {
  return (
    <section className="relative isolate overflow-hidden bg-cream">
      {/* фоновое изображение */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-y-0 right-0 w-full lg:w-[58%]">
          <Image
            src="/images/hero.svg"
            alt={t.hero.imageAlt}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 58vw"
            className="object-cover object-[62%_35%]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-cream via-cream/75 to-cream/20 lg:via-cream/25 lg:to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-cream to-transparent" />
        </div>
        <div className="absolute inset-y-0 left-0 hidden w-[46%] bg-gradient-to-r from-cream via-cream to-cream/0 lg:block" />
      </div>

      <div className="container-x relative pt-[104px] pb-14 lg:pt-[146px] lg:pb-16">
        <div className="max-w-[640px]">
          <Reveal>
            <span className="inline-flex items-center rounded-full border border-teal/25 bg-white/70 px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-teal backdrop-blur-sm">
              {t.hero.badge}
            </span>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="mt-7 font-display text-[42px] leading-[1.04] tracking-tight text-ink sm:text-[56px] lg:text-[68px]">
              {t.hero.titleTop}
              <br />
              <span className="text-teal">{t.hero.titleAccent}</span>
            </h1>
          </Reveal>

          <Reveal delay={140}>
            <p className="mt-6 max-w-[520px] text-[17px] leading-relaxed text-ink-soft lg:text-lg">
              {t.hero.subtitle}{" "}
              <span className="font-semibold text-teal">{t.hero.subtitleAccent}</span>
            </p>
          </Reveal>

          {/* преимущества — десктоп */}
          <Reveal delay={200}>
            <ul className="mt-9 hidden space-y-4 lg:block">
              {t.hero.bullets.map((b) => (
                <li key={b.text} className="flex items-center gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white text-teal shadow-[0_10px_24px_-18px_rgba(23,40,45,0.9)]">
                    <Icon name={b.icon} size={21} />
                  </span>
                  <span className="text-[16px] text-ink-soft">
                    {b.text}
                    {b.accent ? (
                      <>
                        {" "}
                        <strong className="font-bold text-ink">{b.accent}</strong> {b.tail}
                      </>
                    ) : null}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={260}>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center lg:mt-11">
              <a
                href="#lead"
                className="btn btn-primary group justify-between uppercase tracking-wide sm:justify-center lg:normal-case lg:tracking-normal"
              >
                <span className="flex items-center gap-3 text-left">
                  <Icon name="calendar" size={20} className="shrink-0" />
                  <span className="hidden lg:inline">{t.hero.ctaPrimary}</span>
                  <span className="lg:hidden">{t.hero.ctaPrimaryMobile}</span>
                </span>
                <Icon
                  name="arrowRight"
                  size={20}
                  className="shrink-0 transition-transform group-hover:translate-x-1"
                />
              </a>

              <a
                href={siteConfig.whatsappCt}
                target="_blank"
                rel="noreferrer"
                className="btn btn-ghost uppercase tracking-wide lg:normal-case lg:tracking-normal"
              >
                <Icon name="upload" size={20} className="hidden lg:block" />
                <Icon name="whatsapp" size={20} className="lg:hidden" />
                <span className="hidden lg:inline">{t.hero.ctaSecondary}</span>
                <span className="lg:hidden">{t.hero.ctaSecondaryMobile}</span>
              </a>
            </div>
          </Reveal>
        </div>

        {/* показатели — десктоп */}
        <Reveal delay={320}>
          <dl className="mt-11 hidden max-w-[860px] grid-cols-4 border-t border-line pt-7 lg:grid">
            {t.hero.stats.map((s, i) => (
              <div key={s.label} className={`px-7 ${i === 0 ? "pl-0" : "border-l border-line"}`}>
                <dt className="flex items-center gap-1.5 font-display text-[34px] leading-none text-ink">
                  {s.wide ? (
                    <span className="text-[22px] leading-tight">{s.value}</span>
                  ) : (
                    s.value
                  )}
                  {s.star ? (
                    <svg viewBox="0 0 24 24" width="22" height="22" fill="var(--color-gold)">
                      <path d="m12 3.4 2.7 5.5 6 .9-4.3 4.2 1 6-5.4-2.8-5.4 2.8 1-6-4.3-4.2 6-.9Z" />
                    </svg>
                  ) : null}
                </dt>
                <dd className="mt-2 text-sm text-muted">{s.label}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        {/* карточка фактов — мобайл */}
        <Reveal delay={320}>
          <div className="card mt-10 grid grid-cols-4 gap-2 p-4 max-[400px]:grid-cols-2 lg:hidden">
            {t.hero.quickFacts.map((f) => (
              <div key={f.title} className="flex flex-col items-center px-1 text-center">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-cream-deep text-gold">
                  <Icon name={f.icon} size={22} />
                </span>
                <span className="mt-2 text-[11px] font-bold uppercase leading-tight tracking-wide text-ink">
                  {f.title}
                </span>
                <span className="mt-1 text-[11px] leading-tight text-muted">{f.sub}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
