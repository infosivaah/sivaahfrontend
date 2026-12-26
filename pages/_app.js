import '../styles/globals.css';
import 'bootstrap/dist/css/bootstrap.min.css';

import { CartProvider } from '../context/CartContext';
import Layout from '../components/layout/Layout';

import { DefaultSeo } from "next-seo";
import SEO from "../next-seo.config";

import { useEffect, useState } from "react";
import Router from "next/router";


export default function App({ Component, pageProps }) {

  const [loading, setLoading] = useState(false);

  useEffect(() => {

    import("bootstrap/dist/js/bootstrap.bundle.min.js");

    let showTimer = null;
    let hideTimer = null;

    const clearTimers = () => {
      if (showTimer) clearTimeout(showTimer);
      if (hideTimer) clearTimeout(hideTimer);
      showTimer = null;
      hideTimer = null;
    };

    // Single smooth transition: only show the bar if navigation takes
    // longer than 180ms (prefetched/fast navigations show no loader at
    // all), and never restart it for hash/same-page changes.
    const handleStart = (url) => {
      try {
        const next = new URL(url, window.location.origin);
        if (next.pathname === window.location.pathname && next.search === window.location.search) {
          return;
        }
      } catch {}
      clearTimers();
      showTimer = setTimeout(() => setLoading(true), 180);
    };

    const handleDone = () => {
      clearTimers();
      setLoading(false);
    };

    Router.events.on("routeChangeStart", handleStart);
    Router.events.on("routeChangeComplete", handleDone);
    Router.events.on("routeChangeError", handleDone);

    // Prefetch the shop (and gifts) once the browser is idle, so the
    // homepage -> shop click is a single instant transition. This also
    // warms the backend product API before the customer taps Shop.
    const prefetch = () => {
      Router.prefetch("/shop").catch(() => {});
      Router.prefetch("/gifts").catch(() => {});
    };
    let idleId = null;
    let timeoutId = null;
    if ("requestIdleCallback" in window) {
      idleId = window.requestIdleCallback(prefetch, { timeout: 3000 });
    } else {
      timeoutId = setTimeout(prefetch, 1200);
    }

    return () => {
      clearTimers();
      if (idleId !== null && "cancelIdleCallback" in window) {
        window.cancelIdleCallback(idleId);
      }
      if (timeoutId !== null) clearTimeout(timeoutId);
      Router.events.off("routeChangeStart", handleStart);
      Router.events.off("routeChangeComplete", handleDone);
      Router.events.off("routeChangeError", handleDone);
    };

  }, []);

  return (
    <>
      <div
        className={
          loading
            ? "sivaah-navigation-loader sivaah-navigation-loader-active"
            : "sivaah-navigation-loader"
        }
      />

      <CartProvider>
        <Layout>

          <DefaultSeo {...SEO} />

          <Component {...pageProps} />

        </Layout>
      </CartProvider>
    </>
  );
}