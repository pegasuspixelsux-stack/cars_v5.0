/**
 * Server-side inventory reads for SSR/SSG, sitemap and JSON-LD, so vehicle
 * content is in the initial HTML for crawlers (client listeners take over after
 * hydration). Uses public Firestore reads when configured, otherwise samples.
 */
import { cacheLife } from "next/cache";
import { collection, doc, getDoc, getDocs, orderBy, query } from "firebase/firestore";
import { toVehicle } from "./vehicleConvert";
import { firestore, isFirebaseConfigured } from "./firebase";
import { SAMPLE_VEHICLES, isListed, type Vehicle } from "./inventory";
import { SAMPLE_LOCATIONS, countryOfLocation, type DealerLocation } from "./locationsData";

export async function getAllVehicles(): Promise<Vehicle[]> {
  "use cache";
  cacheLife("minutes"); // fresh listings for crawlers without hitting Firestore on every request
  if (!isFirebaseConfigured) return SAMPLE_VEHICLES;
  try {
    const snap = await getDocs(query(collection(firestore(), "vehicles"), orderBy("createdAt", "desc")));
    return snap.docs.map((d) => toVehicle(d.id, d.data()));
  } catch {
    return SAMPLE_VEHICLES;
  }
}

export async function getListedVehicles(): Promise<Vehicle[]> {
  return (await getAllVehicles()).filter(isListed);
}

/** A published vehicle (sold ones included, so their page can show "Vendido"). */
export async function getPublicVehicle(id: string): Promise<Vehicle | null> {
  "use cache";
  cacheLife("minutes"); // fresh listings for crawlers without hitting Firestore on every request
  if (!isFirebaseConfigured) return SAMPLE_VEHICLES.find((v) => v.id === id && v.published !== false) ?? null;
  try {
    const d = await getDoc(doc(firestore(), "vehicles", id));
    if (!d.exists()) return SAMPLE_VEHICLES.find((v) => v.id === id) ?? null;
    const v = toVehicle(d.id, d.data());
    return v.published === false ? null : v;
  } catch {
    return SAMPLE_VEHICLES.find((v) => v.id === id) ?? null;
  }
}

export async function getPublicLocations(): Promise<DealerLocation[]> {
  "use cache";
  cacheLife("minutes"); // fresh listings for crawlers without hitting Firestore on every request
  if (!isFirebaseConfigured) return SAMPLE_LOCATIONS;
  try {
    const snap = await getDocs(query(collection(firestore(), "locations"), orderBy("createdAt", "asc")));
    const list = snap.docs.map((d) => {
      const x = d.data();
      return { id: d.id, name: String(x.name ?? ""), country: countryOfLocation(x), city: String(x.city ?? ""), address: String(x.address ?? ""), phone: String(x.phone ?? ""), hours: String(x.hours ?? ""), createdAt: new Date() };
    });
    return list.length ? list : SAMPLE_LOCATIONS;
  } catch {
    return SAMPLE_LOCATIONS;
  }
}
