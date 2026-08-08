"use client";

import { useEffect, useState } from "react";
import { Icon } from "./Icon";
import { siteConfig } from "@/content/config";
import type { Dictionary } from "@/content";

export function FloatingContacts({ t }: { t: Dictionary }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 320);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* десктоп: плавающая кнопка WhatsApp */}
      <div
        className={`fixed bottom-8 right-8 z-40 hidden items-center gap-3 transition-all duration-300 lg:flex ${
          visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
        }`}
      >
        <span className="rounded-2xl bg-white px-4 py-3 text-[13px] leading-tight text-ink shadow-card">
          {t.common.writeWhatsApp}
          <br />
          <span className="font-semibold text-teal">{t.common.inWhatsApp}</span>
        </span>
        <a
          href={siteConfig.whatsapp}
          target="_blank"
          rel="noreferrer"
          aria-label="WhatsApp"
          className="pulse-ring relative grid h-16 w-16 place-items-center rounded-full bg-teal text-white shadow-[0_20px_40px_-18px_rgba(14,124,121,0.9)] transition-transform hover:scale-105"
        >
          <Icon name="whatsapp" size={30} />
        </a>
      </div>

      {/* мобайл: нижняя панель */}
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 divide-x divide-white/20 bg-teal text-white lg:hidden">
        <a
          href={siteConfig.whatsapp}
          target="_blank"
          rel="noreferrer"
          className="flex items-center justify-center gap-2.5 py-4 text-[14px] font-semibold uppercase tracking-wide"
        >
          <Icon name="whatsapp" size={20} />
          WhatsApp
        </a>
        <a
          href={siteConfig.telegram}
          target="_blank"
          rel="noreferrer"
          className="flex items-center justify-center gap-2.5 py-4 text-[14px] font-semibold uppercase tracking-wide"
        >
          <Icon name="telegram" size={20} />
          Telegram
        </a>
      </div>
    </>
  );
}
