/** Server-safe SEO helpers: schema.org builders and inventory summaries. */
import { slugify, type CountryName } from "./countries";
import { formatMileage, formatPrice, vehicleFullName, type Vehicle } from "./inventory";
import { absoluteUrl, SITE } from "./site";

const imageUrl = (src: string) => (src.startsWith("/") ? absoluteUrl(src) : src);

/** schema.org Car + Offer, mirroring the visible page content. */
export function carLd(v: Vehicle, withContext = true) {
  const url = absoluteUrl(`/cars/${v.id}`);
  const availability =
    v.status === "sold" ? "https://schema.org/SoldOut" : v.status === "reserved" ? "https://schema.org/LimitedAvailability" : "https://schema.org/InStock";
  return {
    ...(withContext ? { "@context": "https://schema.org" } : {}),
    "@type": "Car",
    "@id": `${url}#vehicle`,
    name: vehicleFullName(v),
    url,
    image: v.images.filter(Boolean).map(imageUrl),
    brand: { "@type": "Brand", name: v.make },
    model: v.model,
    vehicleConfiguration: v.trim || undefined,
    vehicleModelDate: String(v.year),
    bodyType: v.category,
    mileageFromOdometer: { "@type": "QuantitativeValue", value: v.mileage, unitCode: "KMT" },
    vehicleTransmission: v.transmission || undefined,
    fuelType: v.fuel || undefined,
    driveWheelConfiguration: v.drivetrain || undefined,
    vehicleEngine: v.engine ? { "@type": "EngineSpecification", name: v.engine } : undefined,
    color: v.exteriorColor || undefined,
    vehicleInteriorColor: v.interiorColor || undefined,
    vehicleIdentificationNumber: v.vin || undefined,
    sku: v.stockNumber,
    itemCondition: "https://schema.org/UsedCondition",
    offers: {
      "@type": "Offer",
      url,
      price: v.price,
      priceCurrency: "USD",
      availability,
      itemCondition: "https://schema.org/UsedCondition",
      areaServed: { "@type": "Country", name: v.country },
      seller: {
        "@type": "AutoDealer",
        name: v.dealerName,
        address: { "@type": "PostalAddress", addressLocality: v.city || undefined, addressCountry: v.country },
      },
    },
  };
}

/** ItemList of Car/Offer entries for inventory listing pages. */
export function vehicleListLd(name: string, path: string, vehicles: Vehicle[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    url: absoluteUrl(path),
    numberOfItems: vehicles.length,
    itemListElement: vehicles.map((v, i) => ({ "@type": "ListItem", position: i + 1, item: carLd(v, false) })),
  };
}

export type ModelGroup = { model: string; slug: string; count: number };
export type MakeGroup = { make: string; slug: string; count: number; models: ModelGroup[] };

/** Makes (most cars first) with their models, for internal links. */
export function groupByMake(vehicles: Vehicle[]): MakeGroup[] {
  const map = new Map<string, MakeGroup>();
  for (const v of vehicles) {
    const slug = slugify(v.make);
    const g = map.get(slug) ?? { make: v.make, slug, count: 0, models: [] };
    g.count++;
    const mslug = slugify(v.model);
    const m = g.models.find((x) => x.slug === mslug);
    if (m) m.count++;
    else g.models.push({ model: v.model, slug: mslug, count: 1 });
    map.set(slug, g);
  }
  return [...map.values()]
    .map((g) => ({ ...g, models: g.models.sort((a, b) => b.count - a.count || a.model.localeCompare(b.model)) }))
    .sort((a, b) => b.count - a.count || a.make.localeCompare(b.make));
}

/** Concise, factual summary for listing pages (price, year and mileage ranges). */
export function inventoryFacts(vehicles: Vehicle[]) {
  if (vehicles.length === 0) return null;
  const prices = vehicles.map((v) => v.price);
  const years = vehicles.map((v) => v.year);
  const km = vehicles.map((v) => v.mileage);
  const minYear = Math.min(...years);
  const maxYear = Math.max(...years);
  const range = (a: string, b: string) => (a === b ? a : `de ${a} a ${b}`);
  const priceFrom = formatPrice(Math.min(...prices));
  const priceTo = formatPrice(Math.max(...prices));
  const kmFrom = formatMileage(Math.min(...km));
  const kmTo = formatMileage(Math.max(...km));
  return {
    count: vehicles.length,
    priceFrom,
    priceTo,
    /** "de US$ 158.000 a US$ 179.500" or "US$ 166.300" */
    priceText: range(priceFrom, priceTo),
    years: minYear === maxYear ? String(minYear) : `${minYear}–${maxYear}`,
    kmFrom,
    kmTo,
    /** "de 4.443 km a 17.497 km" or "8.044 km" */
    kmText: range(kmFrom, kmTo),
  };
}

export const autosLabel = (n: number) => `${n} ${n === 1 ? "auto" : "autos"}`;

/** Keep meta descriptions within ~155 chars on a word boundary. */
export function clampDescription(d: string, max = 155) {
  return d.length <= max ? d : `${d.slice(0, max - 1).replace(/\s+\S*$/, "")}…`;
}

export const inCountry = (vehicles: Vehicle[], country: CountryName) => vehicles.filter((v) => v.country === country);

export { SITE };
