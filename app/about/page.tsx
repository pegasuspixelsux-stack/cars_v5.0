import { AboutPage } from "@/components/luxora/AboutPage";
import { breadcrumbLd, jsonLd, pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Sobre LUXORA: autos inspeccionados en Uruguay y Argentina",
  description:
    "Conocé LUXORA: showrooms en Uruguay y Argentina, inspección de 150 puntos, historial verificado y autos de concesionarios y de particulares en venta.",
  path: "/about",
});

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(breadcrumbLd([{ name: "Inicio", path: "/" }, { name: "Sobre nosotros", path: "/about" }]))}
      />
      <AboutPage />
    </>
  );
}
