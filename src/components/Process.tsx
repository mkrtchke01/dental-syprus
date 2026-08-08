import { Reveal } from "./Reveal";
import { SectionHeading } from "./ui";
import type { Dictionary } from "@/content";

export function Process({ t }: { t: Dictionary }) {
  return (
    <section className="relative overflow-hidden bg-teal-dark py-20 text-white lg:py-28">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.09]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 18% 20%, #ffffff 0, transparent 45%), radial-gradient(circle at 82% 78%, #ffffff 0, transparent 40%)",
        }}
      />

      <div className="container-x relative">
        <SectionHeading
          eyebrow={t.process.eyebrow}
          title={t.process.title}
          accent={t.process.titleAccent}
          tone="light"
          center
        />

        <ol className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
          {t.process.steps.map((step, i) => (
            <Reveal key={step.title} delay={i * 90} as="li" className="relative">
              <div className="flex items-center gap-4 lg:block">
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full border border-white/25 bg-white/10 font-display text-2xl backdrop-blur-sm">
                  {i + 1}
                </span>
                {i < t.process.steps.length - 1 ? (
                  <span
                    className="absolute left-16 top-7 hidden h-px w-[calc(100%-4rem)] bg-white/20 lg:block"
                    aria-hidden="true"
                  />
                ) : null}
                <h3 className="text-xl leading-snug text-white lg:mt-6">{step.title}</h3>
              </div>
              <p className="mt-3 text-[15px] leading-relaxed text-white/70">{step.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
