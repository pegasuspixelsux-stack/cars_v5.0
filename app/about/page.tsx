import type { Metadata } from "next";
import { AboutPage } from "@/components/luxora/AboutPage";

export const metadata: Metadata = { title: "Sobre nosotros — LUXORA" };

export default function Page() {
  return <AboutPage />;
}
