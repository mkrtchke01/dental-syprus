import { Icon } from "./Icon";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./ui";
import type { Dictionary } from "@/content";

export function Services({ t }: { t: Dictionary }) {
  return (
    <section id="services" className="border-y border-line bg-cream-deep py-20 lg:py-28">
      <div className="container-x">
        <SectionHeading
          eyebrow={t.services.eyebrow}
          title={t.services.title}
          accent={t.services.titleAccent}
          text={t.services.text}
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {t.services.items.map((item, i) => (
            <Reveal
              key={item.title}
              delay={(i % 3) * 80}
              className="card group flex flex-col p-7 transition-all duration-300 hover:-translate-y-1 hover:border-teal/30"
            >
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-teal-light text-teal transition-colors group-hover:bg-teal group-hover:text-white">
                <Icon name={item.icon} size={28} />
              </span>

              <h3 className="mt-6 text-2xl text-ink">{item.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">{item.text}</p>

              <div className="mt-5 flex flex-wrap gap-2">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-cream px-3 py-1 text-[12px] font-medium text-ink-soft"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-7 flex items-end justify-between border-t border-line pt-5">
                <span className="text-sm text-muted">{t.common.from}</span>
                <span className="font-display text-3xl leading-none text-teal">€{item.price}</span>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120} className="mt-12 flex justify-center">
          <a href="#lead" className="btn btn-primary group">
            {t.services.cta}
            <Icon
              name="arrowRight"
              size={20}
              className="transition-transform group-hover:translate-x-1"
            />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
