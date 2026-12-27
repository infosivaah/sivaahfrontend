import Head from "next/head";
import Link from "next/link";
import { STORES, STORE_WHATSAPP, jewelryStoreSchema, storeDirectionsUrl } from "../lib/stores";

const store = STORES.faizabad;
const canonical = "https://www.sivaah.in/silver-gifts-in-ayodhya";

const faq = [
  {
    q: "Where can I buy a silver gift in Ayodhya?",
    a: "SIVAAH serves Ayodhya from its Chowk, Rikabganj store in Faizabad, opposite Gun House. The store offers 92.5% Sterling Silver gifts for women, girls and men and is open daily from 11 AM to 8 PM.",
  },
  {
    q: "What silver jewellery makes a good gift?",
    a: "Studs, pendants and rings are popular gifts for women and girls. Chains, bracelets and rings are popular for men. Anklets and payal suit festive and traditional occasions.",
  },
  {
    q: "Can I choose a silver gift within my budget?",
    a: "Yes. Browse silver gifts by budget online, or message SIVAAH on WhatsApp at +91 80905 65000 for options within your budget. Every piece shows its real weight and transparent pricing.",
  },
  {
    q: "What are the Faizabad store timings?",
    a: "The SIVAAH Faizabad store at Chowk, 223, opposite Gun House, Rikabganj, Faizabad, Uttar Pradesh 224001 is open daily from 11 AM to 8 PM.",
  },
];

const ideas = [
  { title: "Silver gifts for her", text: "Studs, earrings, pendants, rings and bracelets for birthdays, anniversaries and everyday celebrations.", href: "/shop?category=Studs" },
  { title: "Silver gifts for him", text: "Men's silver chains, bracelets and rings in clean, everyday designs.", href: "/shop?category=Chains" },
  { title: "Festive and wedding gifts", text: "Anklets, payal, mangalsutras, pendants and rings for weddings and festive occasions.", href: "/shop?category=Anklets" },
  { title: "Gifts by budget", text: "Start with silver gifts under ₹999, ₹1,499 or ₹1,999 and choose by real weight and design.", href: "/gifts" },
];

export default function SilverGiftsInAyodhya() {
  return (
    <>
      <Head>
        <title>Silver Gifts in Ayodhya &amp; Faizabad | SIVAAH Chowk Store</title>
        <meta
          name="description"
          content="Buy 92.5% Sterling Silver gifts in Ayodhya and Faizabad at SIVAAH, Chowk, Rikabganj. Rings, studs, pendants, men's chains, bracelets and payal with real weight and transparent pricing. Open daily 11 AM–8 PM."
        />
        <link rel="canonical" href={canonical} />
        <meta property="og:title" content="Silver Gifts in Ayodhya & Faizabad | SIVAAH" />
        <meta property="og:description" content="92.5% Sterling Silver gifts for women, girls and men at SIVAAH Chowk, Faizabad. Real weight. Transparent pricing." />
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
                    { "@type": "ListItem", position: 1, name: "Home", item: "https://www.sivaah.in" },
                    { "@type": "ListItem", position: 2, name: "Silver Gifts", item: "https://www.sivaah.in/gifts" },
                    { "@type": "ListItem", position: 3, name: "Silver Gifts in Ayodhya", item: canonical },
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
          <Link href="/">Home</Link> / <Link href="/gifts">Silver Gifts</Link> / Ayodhya
        </p>
        <h1 className="fw-semibold">Silver Gifts in Ayodhya and Faizabad</h1>
        <p style={{ maxWidth: 780, lineHeight: 1.8 }}>
          Looking for a meaningful silver gift in Ayodhya or a silver jewellery gift
          shop in Faizabad? SIVAAH at Chowk, Rikabganj offers 92.5% Sterling Silver
          jewellery for women, girls and men. Every piece shows its real weight and
          transparent pricing, so you can choose a gift with confidence.
        </p>

        <div className="row g-3 my-4">
          {ideas.map((idea) => (
            <div className="col-12 col-md-6" key={idea.title}>
              <Link href={idea.href} className="text-decoration-none text-dark">
                <div className="border rounded p-4 h-100">
                  <h2 className="h5">{idea.title}</h2>
                  <p className="mb-0" style={{ lineHeight: 1.7 }}>{idea.text}</p>
                </div>
              </Link>
            </div>
          ))}
        </div>

        <h2 className="h5 mb-3">Visit the SIVAAH Faizabad store</h2>
        <p style={{ maxWidth: 780, lineHeight: 1.8 }}>
          {store.addressLine}. Open daily from 11 AM to 8 PM. Call or WhatsApp{" "}
          <a href="tel:+918090565000">+91 80905 65000</a> for gift options within your budget.
        </p>
        <div className="d-flex flex-wrap gap-2 mb-5">
          <a className="btn btn-dark" href={storeDirectionsUrl(store)} target="_blank" rel="noopener noreferrer">
            Get Directions
          </a>
          <a className="btn btn-outline-dark" href={STORE_WHATSAPP} target="_blank" rel="noopener noreferrer">
            Ask on WhatsApp
          </a>
          <Link className="btn btn-outline-dark" href="/stores/faizabad">
            Store Details
          </Link>
        </div>

        <h2 className="h5 mb-3">Frequently asked questions</h2>
        {faq.map((f) => (
          <div key={f.q} className="mb-3" style={{ maxWidth: 780 }}>
            <strong>{f.q}</strong>
            <p className="mb-0" style={{ lineHeight: 1.8 }}>{f.a}</p>
          </div>
        ))}
      </div>
    </>
  );
}
