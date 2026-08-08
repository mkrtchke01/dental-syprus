import { Reveal } from "./Reveal";

export function SectionHeading({
  eyebrow,
  title,
  accent,
  text,
  center = false,
  tone = "dark",
}: {
  eyebrow?: string;
  title: string;
  accent?: string;
  text?: string;
  center?: boolean;
  tone?: "dark" | "light";
}) {
  const light = tone === "light";

  return (
    <Reveal className={`max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      {eyebrow ? (
        <p
          className={`eyebrow flex items-center gap-3 ${center ? "justify-center" : ""} ${
            light ? "text-gold-light" : ""
          }`}
        >
          <span className={`h-px w-8 ${light ? "bg-gold-light/60" : "bg-gold/60"}`} />
          {eyebrow}
        </p>
      ) : null}

      <h2
        className={`mt-4 text-[32px] leading-[1.12] sm:text-[40px] lg:text-[46px] ${
          light ? "text-white" : "text-ink"
        }`}
      >
        {title}
        {accent ? (
          <>
            {" "}
            <span className={light ? "text-teal-light" : "text-teal"}>{accent}</span>
          </>
        ) : null}
      </h2>

      {text ? (
        <p
          className={`mt-5 text-[17px] leading-relaxed ${
            light ? "text-white/75" : "text-ink-soft"
          }`}
        >
          {text}
        </p>
      ) : null}
    </Reveal>
  );
}

export function Section({
  id,
  className = "",
  children,
}: {
  id?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={`py-20 lg:py-28 ${className}`}>
      <div className="container-x">{children}</div>
    </section>
  );
}
