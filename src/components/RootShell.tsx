import type { Metadata } from "next";
import { Manrope, Playfair_Display } from "next/font/google";
import { siteConfig } from "@/content/config";
import { getDictionary, langPath, type Lang } from "@/content";
import "@/app/globals.css";

const playfair = Playfair_Display({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-playfair",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

export function metadataFor(lang: Lang): Metadata {
  const t = getDictionary(lang);
  const path = langPath(lang);

  return {
    metadataBase: new URL(siteConfig.url),
    title: t.meta.title,
    description: t.meta.description,
    alternates: {
      canonical: path,
      languages: {
        ru: "/",
        en: "/en",
        "x-default": "/",
      },
    },
    openGraph: {
      type: "website",
      locale: lang === "ru" ? "ru_RU" : "en_GB",
      url: path,
      siteName: `${siteConfig.brand.name} ${siteConfig.brand.sub}`,
      title: t.meta.title,
      description: t.meta.description,
      images: [{ url: "/images/og.svg", width: 1200, height: 630, alt: t.meta.ogAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: t.meta.title,
      description: t.meta.description,
    },
    icons: {
      icon: "/favicon.svg",
    },
    robots: { index: true, follow: true },
  };
}

export function RootShell({
  lang,
  children,
}: {
  lang: Lang;
  children: React.ReactNode;
}) {
  return (
    <html lang={lang} className={`${playfair.variable} ${manrope.variable}`}>
      <head>
        <noscript>
          {/* без JS анимации появления не отрабатывают — показываем всё сразу */}
          <style>{`[data-reveal]{opacity:1 !important;}`}</style>
        </noscript>
      </head>
      <body>{children}</body>
    </html>
  );
}
