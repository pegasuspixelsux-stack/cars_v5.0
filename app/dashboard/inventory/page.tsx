import type { Metadata } from "next";
import { InventoryPage } from "@/components/admin/pages";

export const metadata: Metadata = { title: "Inventario" };

export default function Page() {
  return <InventoryPage />;
}
