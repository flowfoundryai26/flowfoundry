import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
const projectRoot = dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  turbopack: { root: projectRoot },
  async redirects() {
    const routes = [
      ["/case-studies/:path*", "work"],
      ["/portfolio", "work"],
      ["/about", "about"],
      ["/services/web-design", "service-websites"],
      ["/services/:path*", "services"],
      ["/solutions/:path*", "services"],
      ["/industries/:path*", "industries"],
      ["/how-we-work", "process"],
      ["/responsible-automation", "approach"],
      ["/insights/:path*", "faq"],
      ["/authors/:path*", "founder"],
      ["/contact", "contact"],
      ["/thank-you", "contact"],
    ];
    const homeRedirects = routes.map(([source, anchor]) => ({
      source,
      destination: "/#" + anchor,
      permanent: true,
    }));
    return [
      { source: "/founder-led-program", destination: "/alliance", permanent: true },
      ...homeRedirects,
    ];
  },
};
export default nextConfig;
