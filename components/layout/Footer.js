import Link from "next/link";
import { FaInstagram, FaFacebookF, FaWhatsapp, FaEnvelope } from "react-icons/fa";
import { STORES, storeDirectionsUrl, storeMapEmbedUrl } from "../../lib/stores";

export default function Footer() {
  return (
    <footer className="footer-wrapper mt-5">
      <div className="container py-5">
        <div className="row g-4">

          {/* BRAND */}
          <div className="col-md-4">
            <img
              src="/logo.png"
              alt="SIVAAH"
              style={{ height: 42 }}
            />

            <p className="footer-desc mt-3">
              Jewellery crafted with intention, protection,
              and meaning — designed to elevate your
              energy and everyday style.
            </p>
          </div>

          {/* LINKS */}
          <div className="col-md-2">
            <h6 className="footer-title">Explore</h6>
            <ul className="list-unstyled footer-links mt-3">
              <li>
                <Link href="/about">About Us</Link>
              </li>
              <li>
                <Link href="/shop">Shop</Link>
              </li>
              <li>
                <Link href="/gifts">Gifts</Link>
              </li>
              <li>
                <Link href="/offline-policies">Exchange &amp; Plating Policies</Link>
              </li>
              <li>
                <Link href="/925-silver">925 Silver Guide</Link>
              </li>
              <li>
                <Link href="/stores">Our Stores</Link>
              </li>
              <li>
                <Link href="/stores/faizabad">Faizabad Store</Link>
              </li>
              <li>
                <Link href="/stores/nawabganj">Nawabganj Store</Link>
              </li>
            </ul>
          </div>

          {/* TRUST */}
          <div className="col-md-3">
            <h6 className="footer-title">Trust &amp; Policies</h6>
            <ul className="list-unstyled footer-links mt-3">
              <li>
                <a
                  href="https://drive.google.com/file/d/1mSgugNo3NaSU8HXgN_hrIRuKGsKJkAL2/view?usp=sharing"
                  target="_blank"
                >
                  GST Certificate
                </a>
              </li>
              <li>
                <Link href="/offline-policies">Silver Exchange Policy</Link>
              </li>
              <li>
                <Link href="/offline-policies">6-Month Plating Warranty</Link>
              </li>
              <li className="footer-desc">
                92.5% Sterling Silver. Real Weight. Transparent Pricing.
              </li>
            </ul>
          </div>

          {/* CONTACT */}
          <div className="col-md-3">
            <h6 className="footer-title">Get in Touch</h6>

            <ul className="list-unstyled footer-links mt-3">
              {/* Email */}
              <li>
                <FaEnvelope className="me-2" />
                <a href="mailto:infosivaah@gmail.com">
                  infosivaah@gmail.com
                </a>
              </li>

              {/* WhatsApp */}
              <li className="mt-2">
                <FaWhatsapp className="me-2" />
                <a
                  href="https://wa.me/918090565000"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  +91 80905 65000
                </a>
              </li>

              {/* Instagram */}
              <li className="mt-2">
                <FaInstagram className="me-2" />
                <a
                  href="https://www.instagram.com/sivaah.in?igsh=d3VuZ21jcWNkbXph"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Instagram
                </a>
              </li>

              {/* Facebook */}
              <li className="mt-2">
                <FaFacebookF className="me-2" />
                <a
                  href="https://www.facebook.com/share/1ECXUJp7cJ/?mibextid=wwXIfr"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Facebook
                </a>
              </li>

              <li className="mt-3">
                <strong><Link href="/stores/faizabad">Faizabad Outlet</Link></strong>
                <br />
                Chowk, 223, opposite Gun House,
                <br />
                Rikabganj, Faizabad,
                <br />
                Uttar Pradesh 224001
                <br />
                Open daily 11 AM – 8 PM
                <br />
                <a href="tel:+918090565000">+91 80905 65000</a>
                <br />
                <a href={storeDirectionsUrl(STORES.faizabad)} target="_blank" rel="noopener noreferrer">Faizabad on Google Maps</a>
              </li>

              <li className="mt-3">
                <strong><Link href="/stores/nawabganj">Nawabganj</Link></strong>
                <br />
                Shobha Complex, Nawabganj,
                <br />
                Gonda, Uttar Pradesh 271303
                <br />
                Open daily 11 AM – 8 PM
                <br />
                <a href="tel:+918090565000">+91 80905 65000</a>
                <br />
                <a href={storeDirectionsUrl(STORES.nawabganj)} target="_blank" rel="noopener noreferrer">Nawabganj on Google Maps</a>
              </li>
            </ul>
          </div>

        </div>

        {/* STORE MAPS */}
        <div className="row mt-4 g-4">
          {[STORES.faizabad, STORES.nawabganj].map((store) => (
            <div className="col-md-6" key={store.slug}>
              <h6 className="footer-title">{store.shortName} Store Map</h6>
              <div className="footer-map mt-3">
                <iframe
                  title={`SIVAAH ${store.shortName} store on Google Maps`}
                  src={storeMapEmbedUrl(store)}
                  loading="lazy"
                />
              </div>
              <p className="mt-2">
                <a href={storeDirectionsUrl(store)} target="_blank" rel="noopener noreferrer">
                  Open {store.shortName} in Google Maps
                </a>
              </p>
            </div>
          ))}
        </div>

        {/* BOTTOM */}
        <div className="footer-bottom mt-4 pt-3">
          <p>
            © {new Date().getFullYear()} SIVAAH — Destroy Negativity With Style
          </p>
        </div>
      </div>
    </footer>
  );
}
