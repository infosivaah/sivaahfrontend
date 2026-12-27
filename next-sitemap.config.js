/** @type {import('next-sitemap').IConfig} */
const STATIC_PATHS = [
  "/gifts",
  "/silver-gifts-in-ayodhya",
  "/stores",
  "/stores/faizabad",
  "/stores/nawabganj",
  "/offline-policies",
  "/about",
  "/925-silver",
];

module.exports = {
  siteUrl: "https://www.sivaah.in",
  generateRobotsTxt: true,
  changefreq: "daily",
  priority: 0.7,
  sitemapSize: 5000,
  exclude: ["/main/*", "/checkout", "/cart", "/success", "/reviewform", "/alldesigns", "/verify/*", "/api/*"],
  additionalPaths: async (config) => {
    const staticPaths = STATIC_PATHS.map((loc) => ({
      loc,
      changefreq: "weekly",
      priority: loc.startsWith("/stores") ? 0.9 : 0.8,
      lastmod: new Date().toISOString(),
    }));
    try {
      const res = await fetch("https://sivaahbackend.onrender.com/api/products");
      const products = await res.json();
      const productPaths = (Array.isArray(products) ? products : [])
        .filter((product) => product.slug)
        .map((product) => ({
          loc: `/product/${product.slug}`,
          changefreq: "daily",
          priority: 0.9,
          lastmod: product.updatedAt || new Date().toISOString(),
        }));
      return [...staticPaths, ...productPaths];
    } catch {
      return staticPaths;
    }
  },
};
