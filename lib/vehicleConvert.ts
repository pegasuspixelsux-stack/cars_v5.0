import { Timestamp, type DocumentData } from "firebase/firestore";
import type { Vehicle } from "./inventory";
import { isCountryName } from "./countries";
import { slugify } from "./countries";

/** Firestore → typed helpers shared by server (SSR/sitemap) and client code. */
export function toDate(v: unknown): Date {
  if (v instanceof Timestamp) return v.toDate();
  if (v instanceof Date) return v;
  return new Date(typeof v === "string" || typeof v === "number" ? v : Date.now());
}

export const str = (v: unknown) => (typeof v === "string" ? v : "");
export const num = (v: unknown) => (typeof v === "number" ? v : Number(v) || 0);

export function toVehicle(id: string, d: DocumentData): Vehicle {
  return {
    id,
    make: str(d.make),
    model: str(d.model),
    trim: str(d.trim),
    year: num(d.year),
    category: d.category,
    price: num(d.price),
    mileage: num(d.mileage),
    engine: str(d.engine),
    horsepower: num(d.horsepower),
    transmission: str(d.transmission),
    drivetrain: str(d.drivetrain),
    fuel: str(d.fuel),
    exteriorColor: str(d.exteriorColor),
    interiorColor: str(d.interiorColor),
    vin: str(d.vin),
    stockNumber: str(d.stockNumber),
    status: d.status === "sold" ? "sold" : d.status === "reserved" ? "reserved" : "available",
    published: d.published !== false,
    verified: Boolean(d.verified),
    location: typeof d.location === "string" && d.location ? d.location : "Uruguay",
    // Older documents only have `location` (which was the country name).
    country: isCountryName(d.country) ? d.country : isCountryName(d.location) ? d.location : "Uruguay",
    city: str(d.city),
    dealerId: str(d.dealerId) || slugify(str(d.location) || "uruguay"),
    dealerName: str(d.dealerName) || `LUXORA ${str(d.city) || str(d.location) || "Uruguay"}`,
    images: Array.isArray(d.images) ? d.images.filter((x: unknown) => typeof x === "string") : [],
    imageFileIds: Array.isArray(d.imageFileIds) ? d.imageFileIds : [],
    createdAt: toDate(d.createdAt),
  };
}
