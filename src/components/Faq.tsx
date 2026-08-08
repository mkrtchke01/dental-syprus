import { Icon } from "./Icon";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./ui";
import type { Dictionary } from "@/content";

export function Faq({ t }: { t: Dictionary }) {
  return (
    <section className="py-20 lg:py-28">
      <div className="container-x">
        <SectionHeading eyebrow={t.faq.eyebrow} title={t.faq.title} center />

        <div className="mx-auto mt-12 max-w-3xl">
          {t.faq.items.map((item, i) => (
            <Reveal key={item.q} delay={i * 50}>
              <details className="group border-b border-line py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-left">
                  <span className="font-display text-xl leading-snug text-ink sm:text-[22px]">
                    {item.q}
                  </span>
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line text-teal transition-transform duration-300 group-open:rotate-180">
                    <Icon name="chevronDown" size={18} />
                  </span>
                </summary>
                <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-ink-soft">
                  {item.a}
                </p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
