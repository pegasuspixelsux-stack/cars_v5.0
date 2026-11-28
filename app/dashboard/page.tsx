import type { Metadata } from "next";
import { Overview } from "@/components/admin/Overview";

export const metadata: Metadata = { title: { absolute: "Resumen | Panel LUXORA" } };

export default function Page() {
  return <Overview />;
}
