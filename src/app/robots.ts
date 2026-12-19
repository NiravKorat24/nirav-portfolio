import type { MetadataRoute } from "next";
import { personal } from "@/data/personal";
import { absoluteUrl } from "@/lib/utils";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: absoluteUrl(personal.siteUrl, "/sitemap.xml"),
  };
}
