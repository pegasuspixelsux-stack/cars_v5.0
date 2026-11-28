"use client";

import { collection, onSnapshot, orderBy, query } from "firebase/firestore";
import { useEffect, useState } from "react";
import { toVehicle } from "./vehicleConvert";
import { firestore, isFirebaseConfigured } from "./firebase";
import { SAMPLE_VEHICLES, type Vehicle } from "./inventory";
import { useDemoVehicles } from "./demoVehicles";

/**
 * Public storefront inventory. Live Firestore `vehicles` when configured
 * (requires public read in firestore.rules), otherwise the sample inventory.
 */
/** `initial` = server-rendered vehicles (SSR/SEO); used until the live listener reports. */
export function useInventory(initial?: Vehicle[]): { vehicles: Vehicle[]; loading: boolean; error: string | null } {
  const demo = useDemoVehicles();
  const [live, setLive] = useState<Vehicle[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isFirebaseConfigured) return;
    return onSnapshot(
      query(collection(firestore(), "vehicles"), orderBy("createdAt", "desc")),
      (snap) => setLive(snap.docs.map((d) => toVehicle(d.id, d.data()))),
      (e) => setError(e.message),
    );
  }, []);

  if (!isFirebaseConfigured) return { vehicles: demo, loading: false, error: null };
  // Fall back to samples if the live read fails (e.g. rules not deployed yet).
  if (error) return { vehicles: SAMPLE_VEHICLES, loading: false, error };
  if (live === null && initial) return { vehicles: initial, loading: false, error: null };
  return { vehicles: live ?? [], loading: live === null, error: null };
}
