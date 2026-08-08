import type { Dictionary } from "./ru";

export const en: Dictionary = {
  meta: {
    title: "Dental Clinic in North Cyprus — Implants, Veneers, All-on-4",
    description:
      "European-standard dentistry in North Cyprus: implants, veneers, All-on-4. Save up to 70%, English-speaking coordinator, help with flights and accommodation.",
    ogAlt: "Dental clinic in North Cyprus",
  },

  nav: {
    services: "Treatments",
    prices: "Prices",
    doctors: "Doctors",
    reviews: "Reviews",
    about: "About",
    contacts: "Contact",
  },

  common: {
    menu: "Menu",
    close: "Close",
    callUs: "Call us",
    writeWhatsApp: "Message us",
    inWhatsApp: "on WhatsApp",
    from: "from",
    scrollHint: "Scroll down",
  },

  hero: {
    badge: "Dental clinic in North Cyprus",
    titleTop: "A new smile.",
    titleAccent: "A new experience.",
    subtitle: "European-standard dental treatment at honest prices",
    subtitleAccent: "on the Mediterranean coast.",
    bullets: [
      { icon: "diamond", text: "Save", accent: "up to 70%", tail: "compared to Europe" },
      { icon: "shield", text: "European standards and a written guarantee", accent: "", tail: "" },
      { icon: "users", text: "A personal coordinator at every step", accent: "", tail: "" },
      { icon: "plane", text: "Help with flights, hotels and transfers", accent: "", tail: "" },
    ],
    ctaPrimary: "Get a free treatment plan",
    ctaPrimaryMobile: "Get your plan in 24 hours",
    ctaSecondary: "Send a CT scan",
    ctaSecondaryMobile: "Send CT via WhatsApp",
    stats: [
      { value: "15+", label: "years of practice", star: false, wide: false },
      { value: "3000+", label: "happy patients", star: false, wide: false },
      { value: "5.0", label: "rating on Google", star: true, wide: false },
      { value: "North Cyprus", label: "your place to smile", star: false, wide: true },
    ],
    quickFacts: [
      { icon: "tooth", title: "Up to 70% less", sub: "than in Europe" },
      { icon: "palm", title: "Treatment + holiday", sub: "on the Mediterranean" },
      { icon: "plane", title: "Trip organised", sub: "flights, transfer, hotel" },
      { icon: "star", title: "Over 3000", sub: "happy patients" },
    ],
    imageAlt: "A patient smiling on a terrace overlooking the Mediterranean",
  },

  strip: [
    {
      icon: "implant",
      title: "Implants\nand prosthetics",
      text: "All-on-4, All-on-6, crowns, veneers and more",
    },
    {
      icon: "veneer",
      title: "Cosmetic\ndentistry",
      text: "Veneers, whitening, artistic restoration",
    },
    {
      icon: "therapy",
      title: "Treatment\nand prevention",
      text: "Root canals, hygiene, extractions, paediatric dentistry",
    },
    {
      icon: "shield",
      title: "Safety\nand quality",
      text: "Modern equipment and certified materials",
    },
  ],

  advantages: {
    eyebrow: "Why patients choose us",
    titleTop: "European quality.",
    titleAccent: "A human approach.",
    text: "We have been treating patients from Europe and the CIS for over 15 years. In that time we learned one thing: someone flying abroad for treatment is not only buying teeth — they are buying peace of mind. So we take care of everything, from the quote to the airport pickup.",
    items: [
      {
        icon: "diamond",
        title: "Honest savings",
        text: "The same Straumann and Nobel Biocare implants used in Germany — at two to three times lower cost.",
      },
      {
        icon: "microscope",
        title: "Fully digital protocol",
        text: "3D scanner, intraoral scanning and digital smile design: you see the result before treatment starts.",
      },
      {
        icon: "clock",
        title: "One trip is enough",
        text: "Most treatment fits into 3–7 days. Between appointments — the sea, the sun and time off.",
      },
      {
        icon: "shield",
        title: "Guarantee up to 10 years",
        text: "Lifetime manufacturer guarantee on implants and up to 10 years on crowns and veneers.",
      },
    ],
    galleryAlt: ["Treatment room", "Our dentist", "Sea view next to the clinic"],
  },

  services: {
    eyebrow: "Treatments",
    title: "What we do",
    titleAccent: "best",
    text: "Full-cycle dentistry in one place — from hygiene to a completely restored jaw in a single trip.",
    items: [
      {
        icon: "implant",
        title: "Dental implants",
        text: "Straumann, Nobel Biocare and MegaGen implants. Immediate placement and full-arch All-on-4 / All-on-6 restoration.",
        price: "650",
        tags: ["All-on-4", "All-on-6", "Immediate"],
      },
      {
        icon: "crown",
        title: "Crowns & prosthetics",
        text: "Zirconia and E.max crowns, bridges, removable and implant-supported dentures.",
        price: "200",
        tags: ["Zirconia", "E.max", "Bridges"],
      },
      {
        icon: "veneer",
        title: "Veneers & smile design",
        text: "E.max ceramic veneers, composite restoration and digital smile modelling before we begin.",
        price: "250",
        tags: ["Digital Smile Design", "E.max"],
      },
      {
        icon: "whitening",
        title: "Whitening",
        text: "In-office Philips Zoom whitening in a single visit — up to 8 shades lighter, safely.",
        price: "180",
        tags: ["Philips Zoom", "1 visit"],
      },
      {
        icon: "therapy",
        title: "Treatment & endodontics",
        text: "Fillings, root canals under a microscope, retreatment and aesthetic restorations.",
        price: "60",
        tags: ["Microscope", "Pain-free"],
      },
      {
        icon: "hygiene",
        title: "Hygiene & prevention",
        text: "Ultrasonic cleaning, Air Flow, fluoridation, gum treatment and paediatric dentistry.",
        price: "60",
        tags: ["Air Flow", "Kids"],
      },
    ],
    cta: "Get a price for your case",
  },

  prices: {
    eyebrow: "Prices",
    title: "Clear pricing",
    titleAccent: "with no surprises",
    text: "The quote is fixed before treatment starts and does not change along the way. Below — a comparison with average Western European prices.",
    columns: ["Treatment", "North Cyprus", "Europe", "You save"],
    rows: [
      { name: "Straumann implant (turnkey)", ours: "€650", theirs: "€2,200", save: "70%" },
      { name: "Zirconia crown", ours: "€200", theirs: "€700", save: "71%" },
      { name: "E.max ceramic veneer", ours: "€250", theirs: "€900", save: "72%" },
      { name: "All-on-4, one jaw", ours: "€4,500", theirs: "€14,000", save: "68%" },
      { name: "Root canal under microscope", ours: "€90", theirs: "€450", save: "80%" },
      { name: "Professional hygiene", ours: "€60", theirs: "€180", save: "66%" },
    ],
    note: "The exact cost is calculated after reviewing your CT scan. The treatment plan and quote are free and ready within 24 hours.",
    cta: "Calculate my cost",
    saveLabel: "saved",
  },

  process: {
    eyebrow: "How it works",
    title: "Five steps",
    titleAccent: "to a new smile",
    steps: [
      {
        title: "Enquiry and scan",
        text: "Send your CT scan on WhatsApp or through the form. No scan yet? We will tell you where to get one near you.",
      },
      {
        title: "Plan and quote in 24 hours",
        text: "A dentist reviews your case and sends a treatment plan with a fixed price and timeline.",
      },
      {
        title: "Trip organised",
        text: "We help with flights and hotels, meet you at the airport and accompany you to every appointment.",
      },
      {
        title: "Treatment in Cyprus",
        text: "The main stages take 3–7 days. Your free time — the sea, the old town and harbour restaurants.",
      },
      {
        title: "Guarantee and follow-up",
        text: "Once you are home we stay in touch: online check-ups and a written guarantee on all work.",
      },
    ],
  },

  trip: {
    eyebrow: "Treatment and holiday",
    title: "We handle",
    titleAccent: "the whole trip",
    text: "All you have to do is pack. The rest is our job.",
    items: [
      { icon: "plane", title: "Flights", text: "We find convenient routes from London, Istanbul, Dubai and Moscow." },
      { icon: "car", title: "Transfers", text: "We meet you at Ercan or Larnaca airport and drive you to every visit." },
      { icon: "hotel", title: "Accommodation", text: "Seafront hotels and apartments at special rates for our patients." },
      { icon: "headset", title: "Coordinator", text: "A personal manager available 24/7 for the whole trip." },
    ],
    cardTitle: "Typical trip budget",
    cardText: "Flights, a 4* hotel for five nights and transfers come to roughly €600–900 per person — and the trip still costs less than treatment at home.",
    cardCta: "Ask about dates",
  },

  doctors: {
    eyebrow: "Doctors",
    title: "The team people",
    titleAccent: "trust their smiles to",
    text: "Every dentist focuses on their own field and regularly trains in Europe and Turkey.",
    items: [
      {
        name: "Dr Mehmet Yalçın",
        role: "Implantologist, oral surgeon",
        exp: "18 years of practice",
        text: "Over 4,000 implants placed. Certified Straumann and Nobel Biocare specialist.",
        initials: "MY",
      },
      {
        name: "Dr Elena Kovaleva",
        role: "Prosthodontist, cosmetic dentistry",
        exp: "12 years of practice",
        text: "Digital smile design, ceramic veneers and complex anterior restorations.",
        initials: "EK",
      },
      {
        name: "Dr Ayşe Demir",
        role: "General dentist, endodontist",
        exp: "10 years of practice",
        text: "Root canals under a microscope, pain-free protocols and care for anxious patients.",
        initials: "AD",
      },
    ],
  },

  reviews: {
    eyebrow: "Reviews",
    title: "3000+ patients",
    titleAccent: "have already flown home smiling",
    ratingLabel: "rating on Google",
    ratingCount: "from 240+ reviews",
    items: [
      {
        name: "Marina",
        city: "Moscow",
        text: "I flew in for five days and had four implants placed. Everything went exactly to plan, the coordinator was with me at every appointment and there was no pain at all. It cost almost three times less than at home.",
      },
      {
        name: "Dmitry",
        city: "St Petersburg",
        text: "I had veneers done. They showed me a 3D mock-up first, I asked to adjust the shape slightly and they made it exactly as agreed. The result exceeded my expectations.",
      },
      {
        name: "Igor",
        city: "Almaty",
        text: "We came with my wife: she for the holiday, me for implants. We both ended up resting, and the bill was lower than one jaw would have cost at home. Special thanks for the transfers.",
      },
      {
        name: "Olga",
        city: "London",
        text: "The whole family had treatment here, including our two children. The kids were not scared at all — the dentist won them over in five minutes. Now we fly in once a year for hygiene and the sea.",
      },
    ],
  },

  about: {
    eyebrow: "About us",
    title: "A clinic people",
    titleAccent: "come back to",
    paragraphs: [
      "Our clinic has been working in Kyrenia since 2009. Six treatment rooms, an in-house dental laboratory and digital Sirona and Planmeca equipment — the same you would find in Munich or Vienna.",
      "We treat patients from 20 countries and we know how much it matters to have someone beside you who speaks your language and takes responsibility for the result.",
    ],
    facts: [
      { icon: "clock", value: "15+", label: "years of practice" },
      { icon: "users", value: "3000+", label: "patients" },
      { icon: "microscope", value: "6", label: "treatment rooms" },
      { icon: "shield", value: "10", label: "years of guarantee" },
    ],
    licence: "The clinic is licensed by the Ministry of Health of North Cyprus.",
  },

  faq: {
    eyebrow: "Questions",
    title: "Frequently asked",
    items: [
      {
        q: "How long does treatment take?",
        a: "Most plans fit into a single 3–7 day trip. Implants with permanent crowns need two trips: placement first, then prosthetics 3–4 months later.",
      },
      {
        q: "Do I need a visa for North Cyprus?",
        a: "Citizens of most European and CIS countries do not need a visa — entry is by passport. Your coordinator will confirm the current rules for your country before you book flights.",
      },
      {
        q: "What guarantee do I get?",
        a: "Implants carry a lifetime manufacturer guarantee, crowns and veneers up to 10 years. All guarantees are written into your contract.",
      },
      {
        q: "What languages do the dentists speak?",
        a: "Our dentists speak English and Turkish. A coordinator joins every appointment to translate and stays in touch between visits.",
      },
      {
        q: "How do I pay?",
        a: "Cash in euros, pounds or dollars, by card or by bank transfer. Payment is staged, as the work is completed.",
      },
      {
        q: "What if I do not have a CT scan?",
        a: "Send ordinary photos of your teeth and the dentist will give a preliminary assessment. The exact plan follows a CT scan, which you can have here on your first day.",
      },
    ],
  },

  form: {
    eyebrow: "Free consultation",
    title: "Your treatment plan",
    titleAccent: "in 24 hours",
    text: "Leave your details — a dentist will review your case and send a plan with a fixed price. No obligations.",
    name: "Your name",
    namePlaceholder: "How should we address you",
    phone: "Phone or WhatsApp",
    phonePlaceholder: "+44 7000 000000",
    topic: "What brings you here",
    topics: [
      "Dental implants",
      "Veneers and aesthetics",
      "Prosthetics / All-on-4",
      "Treatment and hygiene",
      "Not sure yet, need advice",
    ],
    comment: "Comment",
    commentPlaceholder: "Briefly describe your case or the dates you have in mind",
    consent: "I agree to the processing of my personal data",
    submit: "Send request",
    submitting: "Sending…",
    successTitle: "Request received",
    successText: "We will get back to you within one business day. If you need it sooner, message us on WhatsApp.",
    errorText: "Sending failed. Message us on WhatsApp — we reply straight away.",
    privacy: "By submitting you agree to our privacy policy.",
    ctScan: "Got a CT scan? Send it on WhatsApp — the plan will be far more precise.",
    ctScanCta: "Send CT scan",
  },

  contacts: {
    eyebrow: "Contact",
    title: "By the sea",
    titleAccent: "and always in touch",
    addressLabel: "Address",
    address: "Kyrenia (Girne), North Cyprus",
    phoneLabel: "Phone",
    hoursLabel: "Opening hours",
    hours: "Mon–Sat: 09:00 — 19:00",
    emailLabel: "Email",
    mapCta: "Open in maps",
    messengers: "Messengers",
  },

  footer: {
    tagline: "European-standard dentistry on the Mediterranean coast.",
    nav: "Navigation",
    contacts: "Contact",
    legal: "Information on this site is not a public offer. Treatment has contraindications; a specialist consultation is required.",
    rights: "All rights reserved.",
    privacy: "Privacy policy",
  },
};
