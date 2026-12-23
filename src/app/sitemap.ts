import type { MetadataRoute } from "next";
import { business } from "@/lib/config";
import { languages, routes, href } from "@/lib/routes";
export default function sitemap(): MetadataRoute.Sitemap {
  if (!business.siteUrl) return [];
  return languages.flatMap(lang => routes.map(route => ({ url: business.siteUrl + href(lang, route) })));
}
