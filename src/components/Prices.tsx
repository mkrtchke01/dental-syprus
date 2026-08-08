import { Icon } from "./Icon";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./ui";
import type { Dictionary } from "@/content";

export function Prices({ t }: { t: Dictionary }) {
  const { columns, rows } = t.prices;

  return (
    <section id="prices" className="py-20 lg:py-28">
      <div className="container-x">
        <SectionHeading
          eyebrow={t.prices.eyebrow}
          title={t.prices.title}
          accent={t.prices.titleAccent}
          text={t.prices.text}
        />

        {/* таблица — от планшета */}
        <Reveal delay={80} className="card mt-12 hidden overflow-hidden p-2 md:block">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="text-[13px] uppercase tracking-wider text-muted">
                <th className="px-6 py-5 font-semibold">{columns[0]}</th>
                <th className="px-6 py-5 font-semibold text-teal">{columns[1]}</th>
                <th className="px-6 py-5 font-semibold">{columns[2]}</th>
                <th className="px-6 py-5 text-right font-semibold">{columns[3]}</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr
                  key={row.name}
                  className="border-t border-line transition-colors hover:bg-cream-deep/50"
                >
                  <td className="px-6 py-5 font-medium text-ink">{row.name}</td>
                  <td className="px-6 py-5">
                    <span className="font-display text-2xl text-teal">{row.ours}</span>
                  </td>
                  <td className="px-6 py-5 text-lg text-muted line-through decoration-1">
                    {row.theirs}
                  </td>
                  <td className="px-6 py-5 text-right">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-gold-light/60 px-3 py-1.5 text-sm font-semibold text-ink">
                      −{row.save}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>

        {/* карточки — мобайл */}
        <div className="mt-10 flex flex-col gap-3 md:hidden">
          {rows.map((row, i) => (
            <Reveal key={row.name} delay={i * 50} className="card p-5">
              <p className="font-semibold text-ink">{row.name}</p>
              <div className="mt-4 flex items-end justify-between">
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-muted">{columns[1]}</p>
                  <p className="font-display text-3xl leading-tight text-teal">{row.ours}</p>
                </div>
                <div className="text-right">
                  <p className="text-[11px] uppercase tracking-wider text-muted">{columns[2]}</p>
                  <p className="text-lg text-muted line-through decoration-1">{row.theirs}</p>
                </div>
                <span className="rounded-full bg-gold-light/60 px-3 py-1.5 text-sm font-semibold text-ink">
                  −{row.save}
                </span>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal
          delay={100}
          className="mt-8 flex flex-col items-start gap-6 rounded-3xl bg-cream-deep p-7 sm:flex-row sm:items-center sm:justify-between lg:p-9"
        >
          <p className="max-w-xl text-[15px] leading-relaxed text-ink-soft">{t.prices.note}</p>
          <a href="#lead" className="btn btn-primary group shrink-0">
            {t.prices.cta}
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
