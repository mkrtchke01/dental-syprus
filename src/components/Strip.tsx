import { Icon } from "./Icon";
import { Reveal } from "./Reveal";
import type { Dictionary } from "@/content";

export function Strip({ t }: { t: Dictionary }) {
  return (
    <section className="border-y border-line bg-cream-deep">
      <div className="container-x grid gap-8 py-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-line lg:py-14">
        {t.strip.map((item, i) => (
          <Reveal
            key={item.title}
            delay={i * 70}
            className={`flex gap-4 ${i === 0 ? "lg:pr-8" : "lg:px-8"} ${
              i === t.strip.length - 1 ? "lg:pr-0" : ""
            }`}
          >
            <span className="mt-0.5 shrink-0 text-teal">
              <Icon name={item.icon} size={34} strokeWidth={1.2} />
            </span>
            <span>
              <span className="block whitespace-pre-line font-semibold leading-snug text-ink">
                {item.title}
              </span>
              <span className="mt-2 block text-sm leading-relaxed text-muted">{item.text}</span>
            </span>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
