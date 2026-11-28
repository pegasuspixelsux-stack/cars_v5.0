import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/cars", "/financing", "/about", "/contact"],
        disallow: ["/dashboard", "/login", "/api"],
      },
    ],
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
