import { CatalogPage } from "@/components/luxora/CatalogPage";
import { vehicleTitle } from "@/lib/inventory";
import { getListedVehicles } from "@/lib/serverInventory";
import { absoluteUrl, breadcrumbLd, jsonLd, pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Catálogo de autos de lujo y deportivos en venta | LUXORA",
  description:
    "Explorá autos de lujo, SUVs, deportivos y sedanes a la venta en Uruguay y Argentina, con precios en US$, kilometraje real y fichas técnicas completas.",
  path: "/cars",
});

export default async function Page() {
  const vehicles = await getListedVehicles();
  const itemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Autos a la venta",
    numberOfItems: vehicles.length,
    itemListElement: vehicles.map((v, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: absoluteUrl(`/cars/${v.id}`),
      name: `${v.year} ${vehicleTitle(v)} ${v.trim}`.trim(),
    })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbLd([{ name: "Inicio", path: "/" }, { name: "Catálogo", path: "/cars" }]))} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(itemList)} />
      <CatalogPage initialVehicles={vehicles} />
    </>
  );
}
