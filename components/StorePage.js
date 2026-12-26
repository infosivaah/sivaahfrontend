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
      q: `SIVAAH ${store.shortName} store kahan hai?`,
      a: `${store.addressLine}. Roz subah 11 baje se raat 8 baje tak khula hai.`,
    },
    {
      q: "Kya silver asli 92.5% hai? Hallmark hai kya?",
      a: "Haan, pieces 92.5% silver ke hain. Hallmark nahi hai — ye baat hum saaf bolte hain. Har piece ka real weight aur price hisaab khula dikhaya jata hai, aur exchange policy hamari pehchan hai.",
    },
    {
      q: "Gift ke liye silver jewellery milegi?",
      a: "Haan, birthday, anniversary aur wedding ke liye silver rings, pendants, studs, chains aur bracelets gift ke liye milte hain. Budget ke hisaab se WhatsApp par design aur price bhi pooch sakte hain.",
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
          Har piece par real weight, aaj ka silver rate aur making ka poora hisaab — koi chhupa
          charge nahi. 92.5% silver, hallmark nahi hai aur ye hum saaf bolte hain.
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
                  WhatsApp par poochho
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

        <h2 className="h5 mb-3">{store.shortName} store par kya milega</h2>
        <div className="row g-3 mb-5">
          {categories.map((c) => (
            <div className="col-6 col-md-3" key={c.label}>
              <Link href={c.href} className="text-decoration-none text-dark">
                <div className="border rounded p-3 h-100 text-center fw-semibold">{c.label}</div>
              </Link>
            </div>
          ))}
        </div>

        <h2 className="h5 mb-3">Aksar poochhe jaane wale sawaal</h2>
        {faq.map((f) => (
          <div key={f.q} className="mb-3" style={{ maxWidth: 760 }}>
            <strong>{f.q}</strong>
            <p className="mb-0" style={{ lineHeight: 1.8 }}>{f.a}</p>
          </div>
        ))}

        <p className="mt-4">
          Dusra store: <Link href={`/stores/${other}`}>SIVAAH {otherName}</Link> ·{" "}
          <Link href="/offline-policies">Exchange &amp; plating policies</Link> ·{" "}
          <Link href="/gifts">Silver gifts</Link>
        </p>
      </div>
    </>
  );
}
