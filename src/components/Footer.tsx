import { Icon } from "./Icon";
import { Logo } from "./Logo";
import { siteConfig } from "@/content/config";
import type { Dictionary, Lang } from "@/content";

export function Footer({ t, lang }: { t: Dictionary; lang: Lang }) {
  const year = 2026;

  const links = [
    { href: "#services", label: t.nav.services },
    { href: "#prices", label: t.nav.prices },
    { href: "#doctors", label: t.nav.doctors },
    { href: "#reviews", label: t.nav.reviews },
    { href: "#about", label: t.nav.about },
    { href: "#contacts", label: t.nav.contacts },
  ];

  return (
    <footer className="bg-ink pb-24 pt-16 text-white/70 lg:pb-16">
      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr_1fr]">
          <div>
            <Logo light />
            <p className="mt-5 max-w-xs text-[15px] leading-relaxed">{t.footer.tagline}</p>
            <div className="mt-6 flex gap-3">
              <a
                href={siteConfig.whatsapp}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
                className="grid h-11 w-11 place-items-center rounded-full border border-white/15 transition-colors hover:bg-white/10 hover:text-white"
              >
                <Icon name="whatsapp" size={20} />
              </a>
              <a
                href={siteConfig.telegram}
                target="_blank"
                rel="noreferrer"
                aria-label="Telegram"
                className="grid h-11 w-11 place-items-center rounded-full border border-white/15 transition-colors hover:bg-white/10 hover:text-white"
              >
                <Icon name="telegram" size={20} />
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                aria-label={t.contacts.emailLabel}
                className="grid h-11 w-11 place-items-center rounded-full border border-white/15 transition-colors hover:bg-white/10 hover:text-white"
              >
                <Icon name="mail" size={20} />
              </a>
            </div>
          </div>

          <nav>
            <p className="text-[13px] uppercase tracking-wider text-white/40">{t.footer.nav}</p>
            <ul className="mt-5 space-y-3">
              {links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="link-underline text-[15px] hover:text-white">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="text-[13px] uppercase tracking-wider text-white/40">
              {t.footer.contacts}
            </p>
            <ul className="mt-5 space-y-3 text-[15px]">
              <li>{t.contacts.address}</li>
              <li>
                <a href={siteConfig.phoneHref} className="link-underline hover:text-white">
                  {siteConfig.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${siteConfig.email}`} className="link-underline hover:text-white">
                  {siteConfig.email}
                </a>
              </li>
              <li>{t.contacts.hours}</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 border-t border-white/10 pt-8 text-[13px] leading-relaxed text-white/45">
          <p className="max-w-3xl">{t.footer.legal}</p>
          <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {year} {siteConfig.brand.name} {siteConfig.brand.sub}. {t.footer.rights}
            </p>
            <p className="uppercase tracking-wider">{lang === "ru" ? "Кипр / Кирения" : "Cyprus / Kyrenia"}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
