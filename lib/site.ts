export const site = {
  name: "Nikosta",
  // The www address redirects here (see next.config.mjs), so every URL we publish must use this one.
  url: "https://nikosta.in",
  description:
    "Nikosta builds custom websites, mobile apps and business software, with cloud and data analytics services, for clients worldwide. Get a free project estimate.",
  email: "info@nikosta.in",
  /** Shown on the contact page and offered when the form cannot send. */
  contactEmail: "admin@nikosta.in",
  phone: "+919693380359",
  phoneDisplay: "+91 96933 80359",
}

const organizationId = `${site.url}/#organization`

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": organizationId,
  name: site.name,
  url: site.url,
  logo: `${site.url}/android-chrome-512x512.png`,
  description: site.description,
  foundingDate: "2024",
  email: site.email,
  telephone: site.phone,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Delta 2",
    addressLocality: "Greater Noida",
    addressRegion: "Uttar Pradesh",
    addressCountry: "IN",
  },
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    email: site.email,
    telephone: site.phone,
    url: `${site.url}/contact`,
    availableLanguage: ["English", "Hindi"],
  },
  sameAs: [
    "https://www.linkedin.com/company/nikosta",
    "https://x.com/Nikosta_tech",
    "https://www.instagram.com/nikosta__",
    "https://github.com/nikostaTech",
  ],
}

export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: site.name,
  url: `${site.url}/`,
  publisher: { "@id": organizationId },
}

export function serviceJsonLd(service: { name: string; metaDescription: string; slug: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    description: service.metaDescription,
    url: `${site.url}/services/${service.slug}`,
    provider: { "@id": organizationId },
    areaServed: "Worldwide",
  }
}

export function breadcrumbJsonLd(trail: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "" }, ...trail].map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${site.url}${item.path}`,
    })),
  }
}
