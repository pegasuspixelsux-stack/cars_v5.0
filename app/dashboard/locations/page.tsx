import type { Metadata } from "next";
import { LocationsPage } from "@/components/admin/LocationsPage";

export const metadata: Metadata = { title: "Ubicaciones" };

export default function Page() {
  return <LocationsPage />;
}
