import Image from "next/image";
import { Icon } from "./Icon";
import { Reveal } from "./Reveal";
import type { Dictionary } from "@/content";

const gallery = ["/images/clinic.svg", "/images/doctor.svg", "/images/sea.svg"];

export function Advantages({ t }: { t: Dictionary }) {
  return (
    <section className="py-20 lg:py-28">
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-end lg:gap-16">
          <Reveal>
            <p className="eyebrow flex items-center gap-3">
              <span className="h-px w-8 bg-gold/60" />
              {t.advantages.eyebrow}
            </p>
            <h2 className="mt-4 text-[32px] leading-[1.12] sm:text-[40px] lg:text-[46px]">
              {t.advantages.titleTop}
              <br />
              <span className="text-teal">{t.advantages.titleAccent}</span>
            </h2>
          </Reveal>

          <Reveal delay={100}>
            <p className="text-[16px] leading-relaxed text-ink-soft lg:text-[17px]">
              {t.advantages.text}
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-3 gap-3 sm:gap-5">
          {gallery.map((src, i) => (
            <Reveal
              key={src}
              delay={i * 90}
              className={`relative aspect-[3/4] overflow-hidden rounded-3xl bg-cream-deep ${
                i === 1 ? "sm:translate-y-6" : ""
              }`}
            >
              <Image
                src={src}
                alt={t.advantages.galleryAlt[i]}
                fill
                sizes="(max-width: 640px) 33vw, 30vw"
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
            </Reveal>
          ))}
        </div>

        <div className="mt-16 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:mt-24 lg:grid-cols-4">
          {t.advantages.items.map((item, i) => (
            <Reveal key={item.title} delay={i * 70}>
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-teal-light text-teal">
                <Icon name={item.icon} size={24} />
              </span>
              <h3 className="mt-5 text-xl text-ink">{item.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">{item.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
