// Single source of truth for SIVAAH physical stores (GEO / local SEO).
export const SITE_URL = "https://www.sivaah.in";
export const STORE_PHONE = "+91-8090565000";
export const STORE_WHATSAPP = "https://wa.me/918090565000";

export const STORES = {
  faizabad: {
    slug: "faizabad",
    name: "SIVAAH 925 Fine Silver Jewels – Faizabad",
    shortName: "Faizabad",
    city: "Faizabad",
    region: "Uttar Pradesh",
    postalCode: "224001",
    streetAddress: "Chowk, 223, opposite Gun House, Rikabganj",
    addressLine: "Chowk, 223, opposite Gun House, Rikabganj, Faizabad, Uttar Pradesh 224001",
    geo: { latitude: 26.7809031, longitude: 82.1454741 },
    mapQuery: "Sivaah 925 Fine Silver Jewels, 223, opposite Gun House, Rikabganj, Faizabad, Uttar Pradesh 224001",
    areaServed: ["Faizabad", "Ayodhya", "Rikabganj", "Chowk"],
    title: "Silver Gift & Jewellery Shop in Faizabad, Ayodhya | SIVAAH Chowk",
    description:
      "SIVAAH silver gift and jewellery shop at Chowk, Rikabganj, Faizabad (Ayodhya). 92.5% Sterling Silver rings, studs, pendants, men's chains, bracelets, payal and silver gifts with real weight and transparent pricing. Open daily 11 AM–8 PM. Call/WhatsApp 8090565000.",
    intro:
      "Looking for genuine 92.5% Sterling Silver jewellery in Faizabad and Ayodhya? Visit SIVAAH at Chowk, Rikabganj, opposite Gun House. Explore silver rings, studs, earrings, pendants, bracelets, anklets, mangalsutras and men's chains for women, girls and men, along with silver gifts for birthdays, anniversaries and weddings.",
  },
  nawabganj: {
    slug: "nawabganj",
    name: "SIVAAH 925 Silver Jewels – Nawabganj",
    shortName: "Nawabganj",
    city: "Nawabganj",
    region: "Uttar Pradesh",
    postalCode: "271303",
    streetAddress: "Shobha Complex, Nawabganj",
    addressLine: "Shobha Complex, Nawabganj, Gonda, Uttar Pradesh 271303",
    geo: null, // exact pin not confirmed — do not invent coordinates
    mapQuery: "Sivaah 925 Silver Jewels, Shobha Complex, Nawabganj, Gonda, Uttar Pradesh 271303",
    areaServed: ["Nawabganj", "Gonda"],
    title: "Silver Jewellery Shop in Nawabganj, Gonda | SIVAAH Store",
    description:
      "SIVAAH silver jewellery shop at Shobha Complex, Nawabganj, Gonda. 92.5% Sterling Silver rings, studs, pendants, men's chains, bracelets, payal and silver gifts with real weight and transparent pricing. Open daily 11 AM–8 PM. Call/WhatsApp 8090565000.",
    intro:
      "Visit SIVAAH at Shobha Complex, Nawabganj, Gonda for genuine 92.5% Sterling Silver jewellery. Explore silver rings, studs, earrings, pendants, bracelets, anklets, mangalsutras and men's chains for women, girls and men, along with silver gifts for birthdays, anniversaries and weddings.",
  },
};

export function storeDirectionsUrl(store) {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(store.mapQuery)}`;
}
export function storeMapEmbedUrl(store) {
  return `https://www.google.com/maps?q=${encodeURIComponent(store.mapQuery)}&output=embed`;
}

export function jewelryStoreSchema(store) {
  const schema = {
    "@type": "JewelryStore",
    "@id": `${SITE_URL}/stores/${store.slug}#store`,
    name: store.name,
    url: `${SITE_URL}/stores/${store.slug}`,
    telephone: STORE_PHONE,
    email: "infosivaah@gmail.com",
    image: `${SITE_URL}/logo.png`,
    priceRange: "₹₹",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "92.5% Sterling Silver Jewellery and Gifts",
      itemListElement: [
        "Silver rings", "Silver studs and earrings", "Silver pendants",
        "Men's silver chains", "Silver bracelets", "Silver anklets and payal",
        "Silver gifts for birthday, anniversary and wedding",
      ].map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Product", name } })),
    },
    currenciesAccepted: "INR",
    paymentAccepted: "Cash, UPI, Card",
    address: {
      "@type": "PostalAddress",
      streetAddress: store.streetAddress,
      addressLocality: store.city,
      addressRegion: store.region,
      postalCode: store.postalCode,
      addressCountry: "IN",
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "11:00",
      closes: "20:00",
    },
    areaServed: store.areaServed.map((name) => ({ "@type": "City", name })),
    parentOrganization: { "@type": "Organization", name: "SIVAAH", url: SITE_URL },
    sameAs: ["https://www.instagram.com/sivaah.in"],
    hasMap: storeDirectionsUrl(store),
  };
  if (store.geo) {
    schema.geo = { "@type": "GeoCoordinates", latitude: store.geo.latitude, longitude: store.geo.longitude };
  }
  return schema;
}

export function allStoresSchemaGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: "SIVAAH",
        url: SITE_URL,
        logo: `${SITE_URL}/logo.png`,
        telephone: STORE_PHONE,
        sameAs: ["https://www.instagram.com/sivaah.in"],
      },
      jewelryStoreSchema(STORES.faizabad),
      jewelryStoreSchema(STORES.nawabganj),
    ],
  };
}
