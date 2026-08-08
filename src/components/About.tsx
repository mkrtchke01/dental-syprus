import Image from "next/image";
import { Icon } from "./Icon";
import { Reveal } from "./Reveal";
import type { Dictionary } from "@/content";

export function About({ t }: { t: Dictionary }) {
  return (
    <section id="about" className="border-y border-line bg-cream-deep py-20 lg:py-28">
      <div className="container-x grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-20">
        <Reveal className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-cream sm:aspect-[5/4] lg:aspect-[4/5]">
            <Image
              src="/images/clinic.svg"
              alt={t.advantages.galleryAlt[0]}
              fill
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover"
            />
          </div>
          <div className="card absolute -bottom-6 left-6 flex items-center gap-3 px-5 py-4 lg:-right-6 lg:left-auto">
            <span className="grid h-11 w-11 place-items-center rounded-full bg-teal-light text-teal">
              <Icon name="check" size={22} />
            </span>
            <span className="max-w-[190px] text-[13px] leading-snug text-ink-soft">
              {t.about.licence}
            </span>
          </div>
        </Reveal>

        <div className="mt-4 lg:mt-0">
          <Reveal>
            <p className="eyebrow flex items-center gap-3">
              <span className="h-px w-8 bg-gold/60" />
              {t.about.eyebrow}
            </p>
            <h2 className="mt-4 text-[32px] leading-[1.12] sm:text-[40px] lg:text-[46px]">
              {t.about.title} <span className="text-teal">{t.about.titleAccent}</span>
            </h2>
          </Reveal>

          {t.about.paragraphs.map((p, i) => (
            <Reveal key={p.slice(0, 24)} delay={80 + i * 60}>
              <p className="mt-5 text-[16px] leading-relaxed text-ink-soft lg:text-[17px]">{p}</p>
            </Reveal>
          ))}

          <div className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-4">
            {t.about.facts.map((f, i) => (
              <Reveal key={f.label} delay={i * 70}>
                <span className="text-gold">
                  <Icon name={f.icon} size={24} />
                </span>
                <p className="mt-3 font-display text-3xl leading-none text-ink">{f.value}</p>
                <p className="mt-2 text-[13px] leading-snug text-muted">{f.label}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
