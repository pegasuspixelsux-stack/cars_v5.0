import type { Metadata } from "next";
import { FinancingPage } from "@/components/luxora/FinancingPage";

export const metadata: Metadata = { title: "Financiación — LUXORA" };

export default function Page() {
  return <FinancingPage />;
}
