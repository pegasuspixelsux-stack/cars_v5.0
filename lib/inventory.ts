/**
 * Shared sales inventory model — used by the storefront, the car detail page
 * and the dealer dashboard. Everything here is a car FOR SALE.
 */
import { CATALOG, type Category, type Location } from "./catalog";
import type { CountryName } from "./countries";
import { SAMPLE_LOCATIONS, dealerNameOf } from "./locationsData";

export type VehicleStatus = "available" | "reserved" | "sold";

export type Vehicle = {
  id: string;
  make: string;
  model: string;
  trim: string;
  year: number;
  category: Category;
  price: number;
  mileage: number; // km
  engine: string;
  horsepower: number;
  transmission: string;
  drivetrain: string;
  fuel: string;
  exteriorColor: string;
  interiorColor: string;
  vin: string;
  stockNumber: string;
  status: VehicleStatus;
  /** false = hidden from the storefront (draft / unpublished) */
  published: boolean;
  verified: boolean;
  location: Location;
  /** Market the car is sold in */
  country: CountryName;
  city: string;
  /** Selling showroom (location id) and its public name */
  dealerId: string;
  dealerName: string;
  images: string[];
  imageFileIds?: string[];
  createdAt: Date;
};

export const VEHICLE_STATUS_LABEL: Record<VehicleStatus, string> = {
  available: "Disponible",
  reserved: "Reservado",
  sold: "Vendido",
};

export const vehicleTitle = (v: Pick<Vehicle, "make" | "model">) => `${v.make} ${v.model}`;

/** "{Year} {Make} {Model} {Trim}" (trim omitted when the model name already contains it). */
export function vehicleFullName(v: Pick<Vehicle, "year" | "make" | "model" | "trim">) {
  const trim = v.trim && !v.model.toLowerCase().includes(v.trim.toLowerCase()) ? ` ${v.trim}` : "";
  return `${v.year} ${v.make} ${v.model}${trim}`;
}

/** Descriptive image alt: "{Year} {Make} {Model} en {city}, {country} - {dealerName}". */
export const vehicleAlt = (v: Vehicle, photo?: number) =>
  `${v.year} ${v.make} ${v.model} en ${v.city || v.location}, ${v.country} - ${v.dealerName}${photo && photo > 1 ? ` (foto ${photo})` : ""}`;

/** Listed on the storefront: published and not sold. */
export const isListed = (v: Pick<Vehicle, "published" | "status">) => v.published !== false && v.status !== "sold";

/** Fixed reference time so sample data (and SSR) is deterministic. */
export const SAMPLE_NOW = new Date("2026-11-28T18:00:00+05:30");
const HOUR = 3_600_000;

type Spec = { price: number; trim: string; engine: string; drivetrain: string; colors: [string, string] };

/** Realistic sale specs per catalog model (2025 model year, USD). */
const SPECS: Record<string, Spec> = {
  "rolls-royce-wraith": { price: 345000, trim: "Black Badge", engine: "6.6L V12 twin-turbo", drivetrain: "RWD", colors: ["Arctic White / Black", "Black / Tan"] },
  "mercedes-amg-gt-r": { price: 162000, trim: "Coupe", engine: "4.0L V8 biturbo", drivetrain: "RWD", colors: ["Designo Magno Grey", "Black / Yellow stitch"] },
  "audi-rs6-avant": { price: 121000, trim: "Performance", engine: "4.0L V8 twin-turbo", drivetrain: "AWD", colors: ["Mythos Black", "Black Valcona"] },
  "bugatti-chiron": { price: 2990000, trim: "Sport", engine: "8.0L W16 quad-turbo", drivetrain: "AWD", colors: ["Glacier White", "Beluga Black"] },
  "lamborghini-aventador-s": { price: 417000, trim: "LP 740-4", engine: "6.5L V12", drivetrain: "AWD", colors: ["Arancio Atlas", "Nero Ade"] },
  laferrari: { price: 3500000, trim: "Hybrid", engine: "6.3L V12 hybrid", drivetrain: "RWD", colors: ["Rosso Corsa", "Nero"] },
  "mercedes-g-class": { price: 179000, trim: "G 63", engine: "4.0L V8 biturbo", drivetrain: "AWD", colors: ["Obsidian Silver", "Black Nappa"] },
  "range-rover-autobiography": { price: 168000, trim: "LWB", engine: "4.4L V8 twin-turbo", drivetrain: "AWD", colors: ["Santorini Black", "Ebony / Ivory"] },
  "range-rover-sport": { price: 96500, trim: "HSE Dynamic", engine: "3.0L I6 diésel", drivetrain: "AWD", colors: ["Santorini Black", "Ebony"] },
  "volvo-xc60": { price: 58900, trim: "T8 Polestar", engine: "2.0L I4 híbrido enchufable", drivetrain: "AWD", colors: ["Denim Blue", "Charcoal"] },
  "ford-expedition": { price: 78500, trim: "Platinum", engine: "3.5L V6 EcoBoost", drivetrain: "4WD", colors: ["Star White", "Ebony"] },
  "ford-explorer": { price: 52900, trim: "Platinum", engine: "3.0L V6 EcoBoost", drivetrain: "4WD", colors: ["Oxford White", "Sandstone"] },
  "porsche-911-gt3": { price: 189000, trim: "GT3", engine: "4.0L flat-6", drivetrain: "RWD", colors: ["Crayon", "Black / Guards Red"] },
  "ferrari-f8-tributo": { price: 276000, trim: "Tributo", engine: "3.9L V8 twin-turbo", drivetrain: "RWD", colors: ["Rosso Corsa", "Nero"] },
  "lamborghini-huracan-evo": { price: 248000, trim: "RWD", engine: "5.2L V10", drivetrain: "RWD", colors: ["Arancio Borealis", "Nero Ade"] },
  "mclaren-720s": { price: 299000, trim: "Performance", engine: "4.0L V8 twin-turbo", drivetrain: "RWD", colors: ["Silica White", "Carbon Black"] },
  "audi-r8-v10": { price: 158900, trim: "Performance", engine: "5.2L V10", drivetrain: "AWD", colors: ["Daytona Grey", "Black"] },
  "bmw-m4-competition": { price: 82400, trim: "Competition", engine: "3.0L I6 twin-turbo", drivetrain: "RWD", colors: ["Toronto Red", "Black Merino"] },
  "bmw-7-series": { price: 96800, trim: "740i M Sport", engine: "3.0L I6 turbo", drivetrain: "RWD", colors: ["Bernina Grey", "Cognac"] },
  "porsche-panamera": { price: 179500, trim: "Turbo S", engine: "4.0L V8 twin-turbo", drivetrain: "AWD", colors: ["Jet Black", "Black / Chalk"] },
  "bmw-m5-competition": { price: 109900, trim: "Competition", engine: "4.4L V8 twin-turbo", drivetrain: "AWD", colors: ["Brands Hatch Grey", "Black Merino"] },
  "audi-rs7-sportback": { price: 124900, trim: "Performance", engine: "4.0L V8 twin-turbo", drivetrain: "AWD", colors: ["Nardo Grey", "Black Valcona"] },
  "tesla-model-3": { price: 46900, trim: "Performance", engine: "Eléctrico, doble motor", drivetrain: "AWD", colors: ["Pearl White", "Black"] },
  "toyota-camry-xse": { price: 32400, trim: "V6", engine: "3.5L V6", drivetrain: "FWD", colors: ["Celestial Silver", "Black / Red"] },
};

const SOLD = new Set([2, 5, 9, 12, 15, 18, 22, 26, 29, 33, 37, 40, 44, 47]);
const RESERVED = new Set([7, 20, 31]);

function pseudoVin(seed: number) {
  const chars = "ABCDEFGHJKLMNPRSTUVWXYZ0123456789";
  let x = (seed + 1) * 2654435761;
  let out = "";
  for (let i = 0; i < 17; i++) {
    x = (x * 1103515245 + 12345) >>> 0;
    out += chars[x % chars.length];
  }
  return out;
}

function splitName(name: string, brand: string) {
  const make = name.startsWith(brand) || brand === "Land Rover" ? brand : name.split(" ")[0];
  const model = name.startsWith(make) ? name.slice(make.length).trim() : name;
  return { make, model: model || name };
}

/** Dealer/country fields for a showroom name (sample data). */
function dealerFields(locationName: string) {
  const loc = SAMPLE_LOCATIONS.find((l) => l.name === locationName) ?? SAMPLE_LOCATIONS[0];
  return { country: loc.country, city: loc.city, dealerId: loc.id, dealerName: dealerNameOf(loc) };
}

/** 48 sample vehicles: every catalog model in 2025 and 2024 model years. */
export const SAMPLE_VEHICLES: Vehicle[] = [2025, 2024].flatMap((year, yi) =>
  CATALOG.map((car, i) => {
    const n = yi * CATALOG.length + i;
    const spec = SPECS[car.id];
    const { make, model } = splitName(car.name, car.brand);
    const status = SOLD.has(n) ? "sold" : RESERVED.has(n) ? "reserved" : "available";
    return {
      id: `${car.id}-${year}`,
      make,
      model,
      trim: spec.trim,
      year,
      category: car.category,
      price: Math.round((spec.price * (yi ? 0.88 : 1)) / 100) * 100,
      mileage: yi ? 8000 + ((n * 3779) % 17000) : 600 + ((n * 1297) % 5200),
      engine: spec.engine,
      horsepower: car.horsepower,
      transmission: car.transmission,
      drivetrain: spec.drivetrain,
      fuel: car.fuel,
      exteriorColor: spec.colors[0].split(" / ")[0],
      interiorColor: spec.colors[1],
      vin: pseudoVin(n),
      stockNumber: `LX-${year}-${String(n + 1).padStart(3, "0")}`,
      status,
      published: true,
      verified: car.verified,
      location: car.location,
      ...dealerFields(car.location),
      images: [car.image],
      createdAt: new Date(SAMPLE_NOW.getTime() - n * 13 * HOUR - 2 * HOUR),
    } satisfies Vehicle;
  }),
);

// ── Formatting ──────────────────────────────────────────────────────────────
export const formatPrice = (n: number) => `US$ ${n.toLocaleString("es-UY")}`;
export const formatMileage = (km: number) => `${km.toLocaleString("es-UY")} km`;
