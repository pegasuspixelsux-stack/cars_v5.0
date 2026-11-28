import { FinancingPage } from "@/components/luxora/FinancingPage";
import { breadcrumbLd, jsonLd, pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Financiación de autos de lujo: calculá tu cuota | LUXORA",
  description:
    "Calculá la cuota de tu próximo auto, elegí entrega inicial y plazo, y entregá tu usado como parte de pago. Financiación en Uruguay y Argentina.",
  path: "/financing",
});

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(breadcrumbLd([{ name: "Inicio", path: "/" }, { name: "Financiación", path: "/financing" }]))}
      />
      <FinancingPage />
    </>
  );
}
