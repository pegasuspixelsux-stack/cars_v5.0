import type { MetadataRoute } from "next";
import { getAllVehicles } from "@/lib/serverInventory";
import { absoluteUrl } from "@/lib/site";

/** Public pages + every listed (published, not sold) vehicle. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const vehicles = await getAllVehicles();
  const listed = vehicles.filter((v) => v.published !== false && v.status !== "sold");
  const newest = listed.reduce<Date>((d, v) => (v.createdAt > d ? v.createdAt : d), new Date(0));
  const lastmod = newest.getTime() > 0 ? newest : new Date();

  const pages: MetadataRoute.Sitemap = [
    { url: absoluteUrl("/"), lastModified: lastmod, changeFrequency: "daily", priority: 1 },
    { url: absoluteUrl("/cars"), lastModified: lastmod, changeFrequency: "daily", priority: 0.9 },
    { url: absoluteUrl("/financing"), changeFrequency: "monthly", priority: 0.6 },
    { url: absoluteUrl("/about"), changeFrequency: "monthly", priority: 0.5 },
    { url: absoluteUrl("/contact"), changeFrequency: "monthly", priority: 0.6 },
  ];

  return [
    ...pages,
    ...listed.map((v) => ({
      url: absoluteUrl(`/cars/${v.id}`),
      lastModified: v.createdAt,
      changeFrequency: "weekly" as const,
      priority: 0.8,
      images: v.images.filter((i) => i).map((i) => (i.startsWith("/") ? absoluteUrl(i) : i)),
    })),
  ];
}
