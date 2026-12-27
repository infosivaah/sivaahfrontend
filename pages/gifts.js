import Head from "next/head";
import Link from "next/link";

const bands = [
  { label: "Under ₹999", href: "/shop?maxPrice=999", note: "Small, sweet silver gifts" },
  { label: "Under ₹1,499", href: "/shop?maxPrice=1499", note: "Birthday and everyday gifting" },
  { label: "Under ₹1,999", href: "/shop?maxPrice=1999", note: "Anniversary and festive gifts" },
  { label: "All Silver Gifts", href: "/shop", note: "Browse the full 92.5% silver collection" },
];

const occasions = [
  { label: "For Her", href: "/shop?category=Studs" },
  { label: "For Him", href: "/shop?category=Chains" },
  { label: "Rings", href: "/shop?category=Rings" },
  { label: "Pendants", href: "/shop?category=Pendants" },
  { label: "Bracelets", href: "/shop?category=Bracelets" },
  { label: "Anklets & Payal", href: "/shop?category=Anklets" },
];

export default function GiftsPage() {
  return (
    <>
      <Head>
        <title>Silver Gifts in Ayodhya & Faizabad | 92.5% Silver Jewellery – SIVAAH</title>
        <meta
          name="description"
          content="Silver gifts in Ayodhya and Faizabad from SIVAAH, Chowk. Gift 92.5% Sterling Silver rings, studs, pendants, chains and bracelets for birthday, anniversary and wedding. Real weight and transparent pricing."
        />
        <link rel="canonical" href="https://www.sivaah.in/gifts" />
      </Head>

      <div className="container my-5">
        <div className="text-center mb-5">
          <h1 className="fw-semibold">Silver Gifts in Ayodhya and Faizabad</h1>
          <p style={{ maxWidth: 640, margin: "0 auto", lineHeight: 1.8 }}>
            92.5% Sterling Silver jewellery with real weight and transparent pricing on every piece.
            Visit SIVAAH at Chowk, Faizabad, or read our{" "}
            <Link href="/silver-gifts-in-ayodhya">Ayodhya silver gift guide</Link>.
          </p>
        </div>

        <h2 className="h5 mb-3">Shop by budget</h2>
        <div className="row g-3 mb-5">
          {bands.map((b) => (
            <div className="col-6 col-md-3" key={b.label}>
              <Link href={b.href} className="text-decoration-none text-dark">
                <div className="border rounded p-4 h-100 text-center">
                  <div className="fw-semibold">{b.label}</div>
                  <div className="small text-muted mt-1">{b.note}</div>
                </div>
              </Link>
            </div>
          ))}
        </div>

        <h2 className="h5 mb-3">Shop by occasion &amp; style</h2>
        <div className="row g-3 mb-5">
          {occasions.map((o) => (
            <div className="col-6 col-md-4" key={o.label}>
              <Link href={o.href} className="text-decoration-none text-dark">
                <div className="border rounded p-4 h-100 text-center fw-semibold">
                  {o.label}
                </div>
              </Link>
            </div>
          ))}
        </div>

        <p className="text-center">
          Need help choosing? WhatsApp us at{" "}
          <a href="https://wa.me/918090565000" target="_blank" rel="noopener noreferrer">
            +91 80905 65000
          </a>{" "}
          or visit Chowk, 223, opposite Gun House, Rikabganj, Faizabad (11 AM – 8 PM).
        </p>
      </div>
    </>
  );
}
