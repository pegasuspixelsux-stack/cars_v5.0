import type { Metadata } from "next";
import { ContactPage } from "@/components/luxora/ContactPage";

export const metadata: Metadata = { title: "Contacto — LUXORA" };

export default function Page() {
  return <ContactPage />;
}
