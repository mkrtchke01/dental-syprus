import { Icon, Stars } from "./Icon";
import { Reveal } from "./Reveal";
import type { Dictionary } from "@/content";

export function Reviews({ t }: { t: Dictionary }) {
  return (
    <section id="reviews" className="py-20 lg:py-28">
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <Reveal>
            <p className="eyebrow flex items-center gap-3">
              <span className="h-px w-8 bg-gold/60" />
              {t.reviews.eyebrow}
            </p>
            <h2 className="mt-4 max-w-xl text-[32px] leading-[1.12] sm:text-[40px] lg:text-[46px]">
              {t.reviews.title}{" "}
              <span className="text-teal">{t.reviews.titleAccent}</span>
            </h2>
          </Reveal>

          <Reveal delay={100} className="lg:justify-self-end">
            <div className="card flex items-center gap-5 p-6">
              <span className="font-display text-5xl leading-none text-ink">5.0</span>
              <span>
                <Stars />
                <span className="mt-1.5 block text-sm text-ink-soft">{t.reviews.ratingLabel}</span>
                <span className="block text-[13px] text-muted">{t.reviews.ratingCount}</span>
              </span>
            </div>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {t.reviews.items.map((r, i) => (
            <Reveal key={r.name + r.city} delay={(i % 2) * 90} className="card flex flex-col p-7">
              <span className="text-gold/50">
                <Icon name="quote" size={34} />
              </span>
              <p className="mt-4 flex-1 text-[16px] leading-relaxed text-ink-soft">{r.text}</p>
              <div className="mt-6 flex items-center justify-between border-t border-line pt-5">
                <span className="flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-teal-light font-semibold text-teal">
                    {r.name.slice(0, 1)}
                  </span>
                  <span>
                    <span className="block font-semibold text-ink">{r.name}</span>
                    <span className="block text-[13px] text-muted">{r.city}</span>
                  </span>
                </span>
                <Stars size={14} />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
