import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/alliance", "/careers", "/privacy", "/terms"].map((path) => ({
    url: SITE.url + path,
  }));
}
