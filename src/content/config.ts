/**
 * Единая точка правки контактов и реквизитов клиники.
 * Значения можно переопределить переменными окружения на Vercel
 * (Project Settings → Environment Variables) без правки кода.
 */

const phoneRaw = process.env.NEXT_PUBLIC_PHONE ?? "+90 533 123 45 67";
const whatsappRaw = process.env.NEXT_PUBLIC_WHATSAPP ?? "905331234567";

export const siteConfig = {
  brand: {
    name: "Dental Care",
    sub: "North Cyprus",
  },
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://dental-cyprus.vercel.app",
  phone: phoneRaw,
  phoneHref: `tel:${phoneRaw.replace(/[^+\d]/g, "")}`,
  whatsapp: `https://wa.me/${whatsappRaw}`,
  whatsappCt: `https://wa.me/${whatsappRaw}?text=${encodeURIComponent(
    "Здравствуйте! Хочу отправить КТ-снимок и получить план лечения.",
  )}`,
  telegram: process.env.NEXT_PUBLIC_TELEGRAM ?? "https://t.me/dentalcarecyprus",
  instagram: process.env.NEXT_PUBLIC_INSTAGRAM ?? "https://instagram.com/",
  email: process.env.NEXT_PUBLIC_EMAIL ?? "hello@dentalcare-cyprus.com",
  mapUrl:
    "https://www.google.com/maps/search/?api=1&query=Kyrenia+North+Cyprus",
} as const;

export type SiteConfig = typeof siteConfig;
