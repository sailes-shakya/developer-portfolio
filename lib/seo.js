import { siteConfig, featuredWork, faqs, experiences } from "@/lib/data/site";

export const seoConfig = {
  siteName: siteConfig.name,
  siteUrl: siteConfig.url,
  locale: "en_US",
  jobTitle: "Mobile App Developer",
  roleFocus: "iPhone & Android Apps for Business",
  title: "Sailesh Shakya | Mobile App Developer in Nepal, iPhone & Android Apps",
  keywords: [
    "mobile app developer Nepal",
    "app developer Kathmandu",
    "app developer Lalitpur",
    "hire mobile app developer",
    "iPhone app development",
    "Android app development",
    "Flutter developer Nepal",
    "React Native developer Nepal",
    "freelance app developer",
    "app development for business",
    "booking app development",
    "ordering app development",
    "SaaS mobile app",
    "Sailesh Shakya",
  ],
  defaultDescription:
    "Hire a mobile app developer in Nepal with 9+ years of experience. Sailesh Shakya builds iPhone and Android apps for SaaS, logistics, government, education and food businesses. Free call, fixed price.",
  longDescription:
    "Sailesh Shakya designs and builds iPhone and Android apps for businesses in Nepal and abroad: FleetPanda, SATARK for NDRRMA, Enabley, Himalayan Java and Bysst. Free first call, a fixed price in writing, weekly demos and launch on both app stores.",
};

export function absoluteUrl(path = "") {
  const base = seoConfig.siteUrl.replace(/\/$/, "");
  const suffix = path.startsWith("/") ? path : `/${path}`;
  return path ? `${base}${suffix}` : base;
}

const personId = `${seoConfig.siteUrl}/#person`;
const serviceId = `${seoConfig.siteUrl}/#service`;

export function buildPersonSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": personId,
    name: siteConfig.name,
    givenName: "Sailesh",
    familyName: "Shakya",
    jobTitle: seoConfig.jobTitle,
    description: seoConfig.defaultDescription,
    url: seoConfig.siteUrl,
    image: absoluteUrl(siteConfig.profileImage),
    email: `mailto:${siteConfig.email}`,
    telephone: siteConfig.phone,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Lalitpur",
      addressRegion: "Bagmati",
      addressCountry: "NP",
    },
    worksFor: { "@type": "Organization", name: "FleetPanda", url: "https://www.fleetpanda.com" },
    alumniOf: experiences
      .filter((e) => e.company !== "FleetPanda")
      .map((e) => ({ "@type": "Organization", name: e.company })),
    sameAs: [siteConfig.social.github, siteConfig.social.linkedin, `https://dev.to/${siteConfig.devUsername}`],
    knowsAbout: [
      "Mobile App Development",
      "iOS Development",
      "Android Development",
      "Flutter",
      "React Native",
      "Kotlin",
      "App Store Publishing",
      "Technical Leadership",
    ],
  };
}

export function buildServiceSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": serviceId,
    name: `${siteConfig.name}, Mobile App Development`,
    description: seoConfig.defaultDescription,
    url: seoConfig.siteUrl,
    image: absoluteUrl("/opengraph-image"),
    telephone: siteConfig.phone,
    email: siteConfig.email,
    founder: { "@id": personId },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Lalitpur",
      addressRegion: "Bagmati",
      addressCountry: "NP",
    },
    areaServed: [{ "@type": "Country", name: "Nepal" }, "Worldwide"],
    serviceType: [
      "Mobile app development",
      "iPhone app development",
      "Android app development",
      "App admin dashboards",
      "App rescue and maintenance",
    ],
    sameAs: [siteConfig.social.linkedin, siteConfig.social.github],
  };
}

export function buildWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${seoConfig.siteUrl}/#website`,
    name: siteConfig.name,
    description: seoConfig.defaultDescription,
    url: seoConfig.siteUrl,
    inLanguage: "en-US",
    publisher: { "@id": personId },
  };
}

export function buildStructuredData() {
  return [buildPersonSchema(), buildServiceSchema(), buildWebSiteSchema()];
}

export function buildHomeStructuredData() {
  return [
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "Mobile apps built by Sailesh Shakya",
      itemListElement: featuredWork.map((w, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: {
          "@type": "SoftwareApplication",
          name: w.name,
          description: w.summary,
          applicationCategory: "MobileApplication",
          operatingSystem: "iOS, Android",
          ...(w.link ? { url: w.link } : {}),
          author: { "@id": personId },
        },
      })),
    },
  ];
}

export function buildRootMetadata() {
  const title = seoConfig.title;
  const description = seoConfig.defaultDescription;

  return {
    metadataBase: new URL(seoConfig.siteUrl),
    title: { default: title, template: `%s | ${siteConfig.name}` },
    description,
    keywords: seoConfig.keywords,
    authors: [{ name: siteConfig.name, url: seoConfig.siteUrl }],
    creator: siteConfig.name,
    publisher: siteConfig.name,
    category: "technology",
    alternates: { canonical: "/" },
    openGraph: {
      type: "website",
      locale: seoConfig.locale,
      url: seoConfig.siteUrl,
      title,
      description,
      siteName: siteConfig.name,
    },
    twitter: { card: "summary_large_image", title, description },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    },
    icons: { icon: "/favicon.ico", apple: "/profile.png" },
    manifest: "/manifest.webmanifest",
  };
}
