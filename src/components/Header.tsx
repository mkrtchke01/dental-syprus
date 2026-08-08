"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Icon } from "./Icon";
import { Logo } from "./Logo";
import { siteConfig } from "@/content/config";
import type { Dictionary, Lang } from "@/content";

export function Header({ t, lang }: { t: Dictionary; lang: Lang }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  const links = [
    { href: "#services", label: t.nav.services },
    { href: "#prices", label: t.nav.prices },
    { href: "#doctors", label: t.nav.doctors },
    { href: "#reviews", label: t.nav.reviews },
    { href: "#about", label: t.nav.about },
    { href: "#contacts", label: t.nav.contacts },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-cream/90 backdrop-blur-xl shadow-[0_10px_40px_-30px_rgba(23,40,45,0.6)]"
          : "bg-transparent"
      }`}
    >
      <div className="container-x flex h-[70px] items-center justify-between gap-6 lg:h-[86px]">
        <Link href={lang === "ru" ? "/" : "/en"} aria-label={siteConfig.brand.name}>
          <Logo />
        </Link>

        <nav className="hidden items-center gap-7 lg:flex xl:gap-9">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="link-underline text-[15px] font-medium text-ink-soft transition-colors hover:text-teal"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={siteConfig.phoneHref}
            className="link-underline text-[15px] font-semibold text-ink"
          >
            {siteConfig.phone}
          </a>
          <LangSwitch lang={lang} />
        </div>

        <div className="flex items-center gap-1 lg:hidden">
          <a
            href={siteConfig.phoneHref}
            aria-label={t.common.callUs}
            className="grid h-10 w-10 place-items-center rounded-full text-teal"
          >
            <Icon name="phone" size={22} />
          </a>
          <span className="h-6 w-px bg-line" />
          <button
            type="button"
            aria-label={open ? t.common.close : t.common.menu}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="grid h-10 w-10 place-items-center rounded-full text-ink"
          >
            <Icon name={open ? "close" : "menu"} size={24} />
          </button>
        </div>
      </div>

      {/* mobile menu */}
      <div
        className={`fixed inset-0 top-[70px] z-40 bg-cream transition-all duration-300 lg:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <div className="container-x flex h-full flex-col pt-6 pb-10">
          <nav className="flex flex-col">
            {links.map((l, i) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                style={{ animationDelay: `${i * 45}ms` }}
                className={`border-b border-line py-4 font-display text-2xl text-ink ${
                  open ? "reveal" : ""
                }`}
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="mt-8 flex flex-col gap-3">
            <a href="#lead" onClick={() => setOpen(false)} className="btn btn-primary w-full">
              {t.hero.ctaPrimaryMobile}
            </a>
            <a href={siteConfig.phoneHref} className="btn btn-ghost w-full">
              <Icon name="phone" size={20} />
              {siteConfig.phone}
            </a>
          </div>

          <div className="mt-auto flex items-center justify-between pt-8">
            <LangSwitch lang={lang} />
            <div className="flex items-center gap-3">
              <a
                href={siteConfig.whatsapp}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
                className="grid h-11 w-11 place-items-center rounded-full bg-teal text-white"
              >
                <Icon name="whatsapp" size={22} />
              </a>
              <a
                href={siteConfig.telegram}
                target="_blank"
                rel="noreferrer"
                aria-label="Telegram"
                className="grid h-11 w-11 place-items-center rounded-full bg-teal text-white"
              >
                <Icon name="telegram" size={22} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

function LangSwitch({ lang }: { lang: Lang }) {
  return (
    <div className="flex items-center gap-2 text-sm font-semibold">
      <Link
        href="/"
        className={lang === "ru" ? "text-teal" : "text-muted transition-colors hover:text-ink"}
        aria-current={lang === "ru" ? "true" : undefined}
      >
        RU
      </Link>
      <span className="text-line">|</span>
      <Link
        href="/en"
        className={lang === "en" ? "text-teal" : "text-muted transition-colors hover:text-ink"}
        aria-current={lang === "en" ? "true" : undefined}
      >
        EN
      </Link>
    </div>
  );
}
