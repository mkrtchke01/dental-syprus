import { getDictionary, type Lang } from "@/content";
import { siteConfig } from "@/content/config";

import { Header } from "./Header";
import { Hero } from "./Hero";
import { Strip } from "./Strip";
import { Advantages } from "./Advantages";
import { Services } from "./Services";
import { Prices } from "./Prices";
import { Process } from "./Process";
import { Trip } from "./Trip";
import { Doctors } from "./Doctors";
import { Reviews } from "./Reviews";
import { About } from "./About";
import { Faq } from "./Faq";
import { LeadForm } from "./LeadForm";
import { Contacts } from "./Contacts";
import { Footer } from "./Footer";
import { FloatingContacts } from "./FloatingContacts";

export function Landing({ lang }: { lang: Lang }) {
  const t = getDictionary(lang);

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Dentist",
      name: `${siteConfig.brand.name} ${siteConfig.brand.sub}`,
      description: t.meta.description,
      url: siteConfig.url,
      telephone: siteConfig.phone,
      email: siteConfig.email,
      priceRange: "€€",
      image: `${siteConfig.url}/images/og.svg`,
      address: {
        "@type": "PostalAddress",
        addressLocality: lang === "ru" ? "Кирения" : "Kyrenia",
        addressRegion: lang === "ru" ? "Северный Кипр" : "North Cyprus",
        addressCountry: "CY",
      },
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
          ],
          opens: "09:00",
          closes: "19:00",
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: t.faq.items.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Header t={t} lang={lang} />

      <main>
        <Hero t={t} />
        <Strip t={t} />
        <Advantages t={t} />
        <Services t={t} />
        <Prices t={t} />
        <Process t={t} />
        <Trip t={t} />
        <Doctors t={t} />
        <Reviews t={t} />
        <About t={t} />
        <Faq t={t} />
        <LeadForm t={t} lang={lang} />
        <Contacts t={t} />
      </main>

      <Footer t={t} lang={lang} />
      <FloatingContacts t={t} />
    </>
  );
}
