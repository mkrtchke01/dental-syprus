import { Icon } from "./Icon";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./ui";
import type { Dictionary } from "@/content";

export function Doctors({ t }: { t: Dictionary }) {
  return (
    <section id="doctors" className="border-y border-line bg-cream-deep py-20 lg:py-28">
      <div className="container-x">
        <SectionHeading
          eyebrow={t.doctors.eyebrow}
          title={t.doctors.title}
          accent={t.doctors.titleAccent}
          text={t.doctors.text}
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {t.doctors.items.map((doc, i) => (
            <Reveal
              key={doc.name}
              delay={i * 90}
              className="card overflow-hidden transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="relative flex aspect-[4/3] items-center justify-center bg-gradient-to-br from-teal-light via-cream to-cream-deep">
                <svg
                  viewBox="0 0 24 24"
                  className="absolute -bottom-6 -right-4 h-40 w-40 text-white/50"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M12 4.2c-1.7 0-2.2-1.1-4.1-1.1C5.9 3.1 4.6 4.7 4.6 7.1c0 3.2 1.1 4.6 1.6 7.5.4 2 .6 4.8 2 4.8 1.4 0 1.2-3.2 1.8-5 .3-.8.6-1.1 2-1.1s1.7.3 2 1.1c.6 1.8.4 5 1.8 5 1.4 0 1.6-2.8 2-4.8.5-2.9 1.6-4.3 1.6-7.5 0-2.4-1.3-4-3.3-4-1.9 0-2.4 1.1-4.1 1.1Z" />
                </svg>
                <span className="relative grid h-24 w-24 place-items-center rounded-full bg-white font-display text-3xl text-teal shadow-[0_18px_40px_-24px_rgba(23,40,45,0.8)]">
                  {doc.initials}
                </span>
              </div>

              <div className="p-7">
                <h3 className="text-2xl text-ink">{doc.name}</h3>
                <p className="mt-1.5 text-[15px] text-teal">{doc.role}</p>
                <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-cream px-3 py-1.5 text-[13px] font-medium text-ink-soft">
                  <Icon name="clock" size={15} />
                  {doc.exp}
                </p>
                <p className="mt-4 text-[15px] leading-relaxed text-muted">{doc.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
