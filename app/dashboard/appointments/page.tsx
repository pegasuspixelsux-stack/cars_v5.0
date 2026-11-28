import type { Metadata } from "next";
import { AppointmentsPage } from "@/components/admin/pages";

export const metadata: Metadata = { title: "Visitas" };

export default function Page() {
  return <AppointmentsPage />;
}
