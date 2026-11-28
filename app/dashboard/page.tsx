import type { Metadata } from "next";
import { Overview } from "@/components/admin/Overview";

export const metadata: Metadata = { title: "Resumen" };

export default function Page() {
  return <Overview />;
}
