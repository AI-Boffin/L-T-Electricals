import { business } from "@/lib/business";
import { coverage, evChargingService, serviceAreas, services } from "@/lib/services";

export function SiteStructuredData() {
  const areaServed = [...serviceAreas, "Lancashire"].map(name => ({ "@type": "Place", name }));
  const electricianId = `${business.url}/#electrician`;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Electrician", "@id": electricianId,
        name: business.name, url: business.url,
        telephone: business.internationalPhone, email: business.email,
        logo: `${business.url}/images/logo.png`,
        image: [`${business.url}/images/liam-kian-awards-2026.png`, `${business.url}/images/house-lighting-night.png`, `${business.url}/images/ev-charger-easee.png`],
        description: `Professional domestic and commercial electrical services across ${coverage}. Run by Liam with over 20 years of electrical experience.`,
        address: { "@type": "PostalAddress", addressLocality: "Darwen", addressRegion: "Lancashire", addressCountry: "GB" },
        founder: { "@type": "Person", name: business.owner, jobTitle: "Electrician" },
        areaServed, sameAs: [business.facebookUrl],
        hasOfferCatalog: {
          "@type": "OfferCatalog", name: "Domestic and commercial electrical services",
          itemListElement: [...services, evChargingService].map(group => ({
            "@type": "OfferCatalog", name: group.title,
            itemListElement: group.items.map(name => ({
              "@type": "Offer", itemOffered: {
                "@type": "Service", name, areaServed,
                provider: { "@id": electricianId },
                url: group.href === "/eicr" ? `${business.url}/eicr` : `${business.url}/#${group.id}`,
              },
            })),
          })),
        },
      },
      {
        "@type": "WebSite", "@id": `${business.url}/#website`,
        name: business.name, url: business.url, inLanguage: "en-GB",
        publisher: { "@id": electricianId },
      },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />;
}
