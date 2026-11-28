import { vehicleTitle, type Vehicle } from "@/lib/inventory";

export { CATEGORIES, CATALOG, type Category, type Location, type CatalogModel } from "@/lib/catalog";
import { CATEGORIES, type Category } from "@/lib/catalog";

export const ALL_CARS = "Todos" as const;
export type CategoryFilter = Category | typeof ALL_CARS;
export const CATEGORY_FILTERS: CategoryFilter[] = [ALL_CARS, ...CATEGORIES];

/** How many cars the homepage grid shows before "Show all". */
export const HOME_LIMIT = 12;

/** Storefront card/listing type: a car for sale. */
export type Car = Vehicle;

export function inCategory(car: Car, filter: CategoryFilter) {
  return filter === ALL_CARS || car.category === filter;
}

/** Round-robin across categories so "All Cars" opens with a varied mix. */
export function mixByCategory(cars: Car[]): Car[] {
  const byCat = CATEGORIES.map((c) => cars.filter((car) => car.category === c));
  const out: Car[] = [];
  for (let i = 0; out.length < cars.length; i++) for (const list of byCat) if (list[i]) out.push(list[i]);
  return out;
}

// Sale-price filter range (USD)
export const PRICE_MIN = 30000;
export const PRICE_MAX = 500000;
export const PRICE_STEP = 5000;

export type Filters = {
  /** null = no limit */
  maxPrice: number | null;
  minYear: number | null;
  verifiedOnly: boolean;
};

export const DEFAULT_FILTERS: Filters = { maxPrice: null, minYear: null, verifiedOnly: false };

export function activeFilterCount(f: Filters) {
  return Number(f.maxPrice !== null) + Number(f.minYear !== null) + Number(f.verifiedOnly);
}

export function matchesQuery(car: Car, query: string) {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  return [vehicleTitle(car), car.trim, String(car.year), car.location, car.category].some((s) => s.toLowerCase().includes(q));
}

export function matchesFilters(car: Car, f: Filters) {
  if (f.maxPrice !== null && car.price > f.maxPrice) return false;
  if (f.minYear !== null && car.year < f.minYear) return false;
  if (f.verifiedOnly && !car.verified) return false;
  return true;
}

export { formatPrice, formatMileage, vehicleTitle } from "@/lib/inventory";
