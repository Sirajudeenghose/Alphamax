import { CONTACT } from "@/lib/contact";

interface JsonLdProps {
  data: Record<string, unknown>;
}

export function JsonLd({ data }: JsonLdProps) {
  const safeJson = JSON.stringify(data).replace(/</g, "\\u003c");

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: safeJson }}
    />
  );
}

export function buildLocalBusinessSchema(
  baseUrl: string
): Record<string, unknown> {
  const normalizedBase = baseUrl.replace(/\/$/, "");

  return {
    "@context": "https://schema.org",
    "@type": ["EventPlanner", "LocalBusiness"],
    name: CONTACT.brandName,
    description:
      "Alphamax is a dance and event management company based in Kanchipuram, Tamil Nadu, delivering A-to-Z wedding planning, choreography, corporate shows, and live productions across Tamil Nadu.",
    url: normalizedBase,
    telephone: "+91-90251-61757",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Kanchipuram",
      addressRegion: "Tamil Nadu",
      addressCountry: "IN",
    },
    areaServed: [
      { "@type": "State", name: "Tamil Nadu" },
      { "@type": "City", name: "Kanchipuram" },
      { "@type": "City", name: "Chennai" },
      { "@type": "City", name: "Pondicherry" },
    ],
    founder: {
      "@type": "Person",
      name: "Abdul Subhan",
    },
    sameAs: [CONTACT.instagramUrl],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+91-90251-61757",
      contactType: "customer service",
      areaServed: "IN",
      availableLanguage: ["English", "Tamil"],
    },
  };
}
