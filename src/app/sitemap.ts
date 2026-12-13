import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/founder-led-program", "/careers", "/privacy", "/terms"].map((path) => ({
    url: SITE.url + path,
  }));
}
