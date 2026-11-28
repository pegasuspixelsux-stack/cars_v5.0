/** Plain (server-safe) location data + types. Client hooks live in lib/locations.ts. */

export type DealerLocation = {
  id: string;
  /** Display name used across the site, e.g. "Uruguay" */
  name: string;
  city: string;
  address: string;
  phone: string;
  hours: string;
  createdAt: Date;
};

export type LocationInput = Omit<DealerLocation, "id" | "createdAt">;

export const SAMPLE_LOCATIONS: DealerLocation[] = [
  { id: "uruguay", name: "Uruguay", city: "Montevideo", address: "", phone: "", hours: "Lun a sáb, 10:00–19:00", createdAt: new Date("2026-01-10T12:00:00Z") },
  { id: "argentina", name: "Argentina", city: "Buenos Aires", address: "", phone: "", hours: "Lun a sáb, 10:00–19:00", createdAt: new Date("2026-02-14T12:00:00Z") },
];

export const DEFAULT_LOCATION = SAMPLE_LOCATIONS[0].name;
