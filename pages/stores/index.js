import Head from "next/head";
import Link from "next/link";
import { STORES, SITE_URL, allStoresSchemaGraph } from "../../lib/stores";

export default function StoresIndex() {
  const stores = [STORES.faizabad, STORES.nawabganj];
  return (
    <>
      <Head>
        <title>SIVAAH Stores | Silver Jewellery in Faizabad, Ayodhya & Nawabganj, Gonda</title>
        <meta name="description" content="Visit SIVAAH silver jewellery stores in Faizabad (Ayodhya) and Nawabganj (Gonda). 92.5% silver rings, chains, studs, payal and silver gifts. Open daily 11 AM–8 PM. WhatsApp 8090565000." />
        <link rel="canonical" href={`${SITE_URL}/stores`} />
        <meta name="robots" content="index, follow" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(allStoresSchemaGraph()) }} />
      </Head>
      <div className="container my-5">
        <h1 className="fw-semibold">SIVAAH Stores — Faizabad &amp; Nawabganj</h1>
        <p style={{ maxWidth: 720, lineHeight: 1.8 }}>
          92.5% Sterling Silver jewellery with real weight and transparent pricing. Both stores are open daily from 11 AM to 8 PM.
        </p>
        <div className="row g-4 my-4">
          {stores.map((s) => (
            <div className="col-md-6" key={s.slug}>
              <div className="border rounded p-4 h-100">
                <h2 className="h5">{s.name}</h2>
                <address style={{ lineHeight: 1.8 }}>{s.addressLine}<br />Open daily 11 AM – 8 PM</address>
                <Link href={`/stores/${s.slug}`} className="btn btn-dark">Store details &amp; directions</Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
