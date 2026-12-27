import Head from "next/head";
import Link from "next/link";
import {
  SITE_URL,
  STORE_WHATSAPP,
  jewelryStoreSchema,
  storeDirectionsUrl,
  storeMapEmbedUrl,
} from "../lib/stores";

const categories = [
  { label: "Silver Rings", href: "/shop?category=Rings" },
  { label: "Studs & Earrings", href: "/shop?category=Studs" },
  { label: "Men's Silver Chains", href: "/shop?category=Chains" },
  { label: "Pendants", href: "/shop?category=Pendants" },
  { label: "Bracelets", href: "/shop?category=Bracelets" },
  { label: "Anklets & Payal", href: "/shop?category=Anklets" },
  { label: "Silver Gifts", href: "/gifts" },
  { label: "All Silver Jewellery", href: "/shop" },
];

export default function StorePage({ store }) {
  const canonical = `${SITE_URL}/stores/${store.slug}`;
  const other = store.slug === "faizabad" ? "nawabganj" : "faizabad";
  const otherName = other === "faizabad" ? "Faizabad" : "Nawabganj";
  const faq = [
    {
      q: `Where is the SIVAAH ${store.shortName} store?`,
      a: `${store.addressLine}. The store is open daily from 11 AM to 8 PM.`,
    },
    {
      q: "What silver jewellery does SIVAAH offer?",
      a: "SIVAAH offers 92.5% Sterling Silver jewellery with real weight and transparent pricing on every piece, backed by our exchange policy.",
    },
    ...(store.slug === "faizabad"
      ? [
          {
            q: "Where can I buy a silver gift in Ayodhya or Faizabad?",
            a: "SIVAAH at Chowk, Rikabganj, Faizabad serves Ayodhya and Faizabad with 92.5% Sterling Silver gifts for women, girls and men, including rings, studs, pendants, bracelets and men's chains. The store is open daily from 11 AM to 8 PM.",
          },
          {
            q: "What are good silver gift options in Faizabad?",
            a: "Popular silver gifts include studs and pendants for her, chains and bracelets for him, and rings or anklets for birthdays, anniversaries, weddings and festive occasions. Every piece shows its real weight and transparent pricing.",
          },
        ]
      : []),
    {
      q: "Can I buy silver jewellery for gifting here?",
      a: "Yes. Choose silver rings, pendants, studs, chains and bracelets for birthdays, anniversaries and weddings. You can also message us on WhatsApp for designs and prices within your budget.",
    },
  ];
  return (
    <>
      <Head>
        <title>{store.title}</title>
        <meta name="description" content={store.description} />
        <link rel="canonical" href={canonical} />
        <meta property="og:title" content={store.title} />
        <meta property="og:description" content={store.description} />
        <meta property="og:url" content={canonical} />
        <meta property="og:type" content="website" />
        <meta name="robots" content="index, follow" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                jewelryStoreSchema(store),
                {
                  "@type": "BreadcrumbList",
                  itemListElement: [
                    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
                    { "@type": "ListItem", position: 2, name: "Stores", item: `${SITE_URL}/stores` },
                    { "@type": "ListItem", position: 3, name: store.shortName, item: canonical },
                  ],
                },
                {
                  "@type": "FAQPage",
                  mainEntity: faq.map((f) => ({
                    "@type": "Question",
                    name: f.q,
                    acceptedAnswer: { "@type": "Answer", text: f.a },
                  })),
                },
              ],
            }),
          }}
        />
      </Head>

      <div className="container my-5">
        <p className="small text-muted">
          <Link href="/">Home</Link> / <Link href="/stores">Stores</Link> / {store.shortName}
        </p>
        <h1 className="fw-semibold">
          Silver Jewellery Shop in {store.shortName}
          {store.slug === "faizabad" ? ", Ayodhya" : ", Gonda"} — SIVAAH
        </h1>
        <p style={{ maxWidth: 760, lineHeight: 1.8 }}>{store.intro}</p>
        <p style={{ maxWidth: 760, lineHeight: 1.8 }}>
Every piece shows its real weight, the silver rate used and a transparent price
          breakdown, with no hidden charges. 92.5% Sterling Silver, real weight and transparent pricing.
        </p>

        <div className="row g-4 my-4">
          <div className="col-md-5">
            <div className="border rounded p-4 h-100">
              <h2 className="h5">{store.name}</h2>
              <address style={{ lineHeight: 1.8 }}>
                {store.addressLine}
                <br />
                Open daily: 11 AM – 8 PM
                <br />
                Phone / WhatsApp: <a href="tel:+918090565000">+91 80905 65000</a>
              </address>
              <div className="d-flex flex-wrap gap-2 mt-3">
                <a className="btn btn-dark" href={storeDirectionsUrl(store)} target="_blank" rel="noopener noreferrer">
                  Get Directions
                </a>
                <a className="btn btn-outline-dark" href={STORE_WHATSAPP} target="_blank" rel="noopener noreferrer">
                  Ask on WhatsApp
                </a>
                <a className="btn btn-outline-dark" href="tel:+918090565000">
                  Call Store
                </a>
              </div>
            </div>
          </div>
          <div className="col-md-7">
            <iframe
              title={`SIVAAH ${store.shortName} store map`}
              src={storeMapEmbedUrl(store)}
              loading="lazy"
              style={{ width: "100%", minHeight: 320, border: 0, borderRadius: 12 }}
            />
          </div>
        </div>

        <h2 className="h5 mb-3">What you will find at our {store.shortName} store</h2>
        <div className="row g-3 mb-5">
          {categories.map((c) => (
            <div className="col-6 col-md-3" key={c.label}>
              <Link href={c.href} className="text-decoration-none text-dark">
                <div className="border rounded p-3 h-100 text-center fw-semibold">{c.label}</div>
              </Link>
            </div>
          ))}
        </div>

        {store.slug === "faizabad" && (
          <>
            <h2 className="h5 mb-3">Silver gifts in Ayodhya and Faizabad</h2>
            <p style={{ maxWidth: 760, lineHeight: 1.8 }}>
              Searching for a silver gift in Ayodhya or a gift shop in Faizabad? Choose
              92.5% Sterling Silver jewellery for birthdays, anniversaries, weddings,
              festive occasions and everyday celebrations. Gift options include rings,
              studs, pendants and anklets for women and girls, and chains, bracelets and
              rings for men. Visit our Chowk store to see real weights and transparent
              pricing, or ask on WhatsApp for options within your budget.
            </p>
            <p style={{ maxWidth: 760, lineHeight: 1.8 }}>
              <Link href="/silver-gifts-in-ayodhya">Read our Ayodhya silver gift guide</Link>
              {" "}or <Link href="/gifts">shop silver gifts by budget</Link>.
            </p>
          </>
        )}

        <h2 className="h5 mb-3">Frequently asked questions</h2>
        {faq.map((f) => (
          <div key={f.q} className="mb-3" style={{ maxWidth: 760 }}>
            <strong>{f.q}</strong>
            <p className="mb-0" style={{ lineHeight: 1.8 }}>{f.a}</p>
          </div>
        ))}

        <p className="mt-4">
          Visit our other store: <Link href={`/stores/${other}`}>SIVAAH {otherName}</Link> ·{" "}
          <Link href="/offline-policies">Exchange &amp; plating policies</Link> ·{" "}
          <Link href="/gifts">Silver gifts</Link>
        </p>
      </div>
    </>
  );
}
