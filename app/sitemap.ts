import type { MetadataRoute } from "next";
import { siteUrl } from "@/content/profile";
import { studies } from "@/content/work";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", ...studies.map((item) => `/work/${item.slug}`)].map((path) => ({
    url: new URL(path, siteUrl).href,
  }));
}
