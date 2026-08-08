import Image from "next/image";
import { Icon } from "./Icon";
import { Reveal } from "./Reveal";
import type { Dictionary } from "@/content";

export function Trip({ t }: { t: Dictionary }) {
  return (
    <section className="py-20 lg:py-28">
      <div className="container-x grid gap-12 lg:grid-cols-[1fr_0.85fr] lg:items-center lg:gap-20">
        <div>
          <Reveal>
            <p className="eyebrow flex items-center gap-3">
              <span className="h-px w-8 bg-gold/60" />
              {t.trip.eyebrow}
            </p>
            <h2 className="mt-4 text-[32px] leading-[1.12] sm:text-[40px] lg:text-[46px]">
              {t.trip.title} <span className="text-teal">{t.trip.titleAccent}</span>
            </h2>
            <p className="mt-5 text-[17px] leading-relaxed text-ink-soft">{t.trip.text}</p>
          </Reveal>

          <div className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2">
            {t.trip.items.map((item, i) => (
              <Reveal key={item.title} delay={i * 70} className="flex gap-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-cream-deep text-teal">
                  <Icon name={item.icon} size={24} />
                </span>
                <span>
                  <span className="block font-semibold text-ink">{item.title}</span>
                  <span className="mt-1.5 block text-[15px] leading-relaxed text-muted">
                    {item.text}
                  </span>
                </span>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={120} className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-cream-deep">
            <Image
              src="/images/sea.svg"
              alt={t.advantages.galleryAlt[2]}
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
            />
          </div>

          <div className="card relative -mt-16 ml-4 mr-4 p-6 sm:ml-10 sm:mr-0 sm:max-w-sm lg:-mt-24">
            <p className="eyebrow">{t.trip.cardTitle}</p>
            <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">{t.trip.cardText}</p>
            <a
              href="#lead"
              className="link-underline mt-4 inline-flex items-center gap-2 font-semibold text-teal"
            >
              {t.trip.cardCta}
              <Icon name="arrowRight" size={18} />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
