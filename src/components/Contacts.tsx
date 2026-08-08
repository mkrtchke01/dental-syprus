import { Icon } from "./Icon";
import { Reveal } from "./Reveal";
import { siteConfig } from "@/content/config";
import type { Dictionary } from "@/content";

export function Contacts({ t }: { t: Dictionary }) {
  const items = [
    { icon: "pin", label: t.contacts.addressLabel, value: t.contacts.address, href: siteConfig.mapUrl },
    { icon: "phone", label: t.contacts.phoneLabel, value: siteConfig.phone, href: siteConfig.phoneHref },
    { icon: "mail", label: t.contacts.emailLabel, value: siteConfig.email, href: `mailto:${siteConfig.email}` },
    { icon: "clock", label: t.contacts.hoursLabel, value: t.contacts.hours, href: "" },
  ];

  return (
    <section id="contacts" className="border-t border-line bg-cream-deep py-20 lg:py-28">
      <div className="container-x grid gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <Reveal>
            <p className="eyebrow flex items-center gap-3">
              <span className="h-px w-8 bg-gold/60" />
              {t.contacts.eyebrow}
            </p>
            <h2 className="mt-4 text-[32px] leading-[1.12] sm:text-[40px] lg:text-[46px]">
              {t.contacts.title} <span className="text-teal">{t.contacts.titleAccent}</span>
            </h2>
          </Reveal>

          <dl className="mt-10 grid gap-7 sm:grid-cols-2">
            {items.map((item, i) => (
              <Reveal key={item.label} delay={i * 70} className="flex gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-white text-teal">
                  <Icon name={item.icon} size={22} />
                </span>
                <span>
                  <dt className="text-[13px] uppercase tracking-wider text-muted">{item.label}</dt>
                  <dd className="mt-1 font-medium text-ink">
                    {item.href ? (
                      <a
                        href={item.href}
                        target={item.href.startsWith("http") ? "_blank" : undefined}
                        rel="noreferrer"
                        className="link-underline"
                      >
                        {item.value}
                      </a>
                    ) : (
                      item.value
                    )}
                  </dd>
                </span>
              </Reveal>
            ))}
          </dl>

          <Reveal delay={200} className="mt-10">
            <p className="text-[13px] uppercase tracking-wider text-muted">
              {t.contacts.messengers}
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <a
                href={siteConfig.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2.5 rounded-full bg-teal px-6 py-3.5 font-semibold text-white transition-transform hover:-translate-y-0.5"
              >
                <Icon name="whatsapp" size={20} />
                WhatsApp
              </a>
              <a
                href={siteConfig.telegram}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2.5 rounded-full border border-line bg-white px-6 py-3.5 font-semibold text-ink transition-transform hover:-translate-y-0.5"
              >
                <Icon name="telegram" size={20} />
                Telegram
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal delay={140}>
          <div className="relative h-full min-h-[340px] overflow-hidden rounded-[2rem] border border-line bg-white">
            <MapArt />
            <div className="absolute inset-x-6 bottom-6 flex flex-col gap-4 rounded-3xl bg-white/90 p-6 backdrop-blur-sm sm:flex-row sm:items-center sm:justify-between">
              <span>
                <span className="block font-semibold text-ink">{t.contacts.address}</span>
                <span className="mt-1 block text-[14px] text-muted">{t.contacts.hours}</span>
              </span>
              <a
                href={siteConfig.mapUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex shrink-0 items-center gap-2 font-semibold text-teal link-underline"
              >
                {t.contacts.mapCta}
                <Icon name="arrowRight" size={18} />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function MapArt() {
  return (
    <svg
      viewBox="0 0 600 480"
      className="h-full w-full object-cover"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <rect width="600" height="480" fill="#f3ede2" />
      <path d="M0 330 L120 300 L240 336 L380 296 L500 330 L600 306 V480 H0 Z" fill="#cfe3e1" />
      <g stroke="#e2d7c4" strokeWidth="10" fill="none">
        <path d="M-20 120 H620" />
        <path d="M-20 220 H620" />
        <path d="M120 -20 V480" />
        <path d="M330 -20 V480" />
        <path d="M470 -20 V480" />
      </g>
      <g stroke="#dcd0bb" strokeWidth="4" fill="none">
        <path d="M-20 70 H620" />
        <path d="M-20 172 H620" />
        <path d="M220 -20 V330" />
        <path d="M400 -20 V330" />
      </g>
      <g fill="#e7dcc9">
        <rect x="140" y="34" width="60" height="52" rx="6" />
        <rect x="240" y="90" width="70" height="60" rx="6" />
        <rect x="352" y="30" width="88" height="60" rx="6" />
        <rect x="490" y="130" width="70" height="64" rx="6" />
        <rect x="40" y="140" width="60" height="60" rx="6" />
      </g>
      <g>
        <circle cx="330" cy="220" r="34" fill="#0e7c79" opacity="0.15" />
        <path
          d="M330 244s20-17.6 20-32.8a20 20 0 1 0-40 0c0 15.2 20 32.8 20 32.8Z"
          fill="#0e7c79"
        />
        <circle cx="330" cy="210" r="7.5" fill="#ffffff" />
      </g>
    </svg>
  );
}
