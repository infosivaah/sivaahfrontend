import Head from "next/head";
import Link from "next/link";
import { STORES, storeDirectionsUrl, storeMapEmbedUrl } from "../lib/stores";

export default function AboutPage() {
  return (
    <>
      <Head>
        <title>About SIVAAH | Jewellery With Intention</title>
        <meta
          name="description"
          content="SIVAAH is a premium 925 silver jewellery brand crafted with intention, protection, and purpose."
        />
      </Head>

      <div className="container my-5">
        <div className="row justify-content-center">
          <div className="col-md-9">

            {/* HERO IMAGE */}
            <div className="text-center mb-4">
              <img
                src="/logo1.png"
                alt="SIVAAH Jewellery"
                className="img-fluid"
                style={{
                  maxHeight: "260px",
                  margin: "0 auto"
                }}
              />
            </div>

            {/* HEADING */}
            <h1 className="fw-semibold mb-4 text-center">
              About SIVAAH
            </h1>

            {/* CONTENT */}
            <div
              className="about-content text-center"
              style={{ lineHeight: "1.9" }}
            >
              In a world full of noise, pressure, and unseen negativity,
              what you wear should do more than just look beautiful.
              <br /><br />

              <strong>SIVAAH</strong> is a premium 925 silver jewellery
              brand for those who believe in energy, protection, and
              intention — without compromising on style.
              <br /><br />

              Every design blends ancient meaning with modern minimalism,
              creating jewellery that looks premium, feels powerful,
              and carries purpose.
              <br /><br />

              We are crafting modern talismans in silver —
              designed to guard your vibe.
            </div>

            {/* DIVIDER */}
            <hr className="my-5" />

            {/* CONTACT */}
            <h3 className="fw-semibold mb-3 text-center">
              Get in Touch
            </h3>

            <div className="text-center small text-muted">
              <p className="mb-2">
                📧{" "}
                <a
                  href="mailto:infosivaah@gmail.com"
                  className="text-decoration-none"
                >
                  infosivaah@gmail.com
                </a>
              </p>

              <p className="mb-2">
                💬{" "}
                <a
                  href="https://wa.me/918090565000"
                  target="_blank"
                  className="text-decoration-none"
                >
                  +91 80905 65000
                </a>
              </p>

              <p className="mb-2">
                Faizabad Store: Chowk, 223, opposite Gun House, Rikabganj,
                Faizabad, Uttar Pradesh – 224001 · Open daily 11 AM – 8 PM
                <br />
                <a href={storeDirectionsUrl(STORES.faizabad)} target="_blank" rel="noopener noreferrer">Open Faizabad in Google Maps</a>
                {" · "}<Link href="/stores/faizabad">Faizabad store details</Link>
              </p>
              <p className="mb-0">
                Nawabganj Store: Shobha Complex, Nawabganj,
                Gonda, Uttar Pradesh – 271303 · Open daily 11 AM – 8 PM
                <br />
                <a href={storeDirectionsUrl(STORES.nawabganj)} target="_blank" rel="noopener noreferrer">Open Nawabganj in Google Maps</a>
                {" · "}<Link href="/stores/nawabganj">Nawabganj store details</Link>
              </p>
            </div>

            {/* STORE MAPS */}
            <div className="row mt-4 g-4">
              {[STORES.faizabad, STORES.nawabganj].map((store) => (
                <div className="col-md-6" key={store.slug}>
                  <h4 className="h6">{store.shortName} Store Map</h4>
                  <div className="rounded overflow-hidden">
                    <iframe
                      title={`SIVAAH ${store.shortName} store on Google Maps`}
                      src={storeMapEmbedUrl(store)}
                      width="100%"
                      height="260"
                      style={{ border: 0 }}
                      loading="lazy"
                    ></iframe>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>
    </>
  );
}
