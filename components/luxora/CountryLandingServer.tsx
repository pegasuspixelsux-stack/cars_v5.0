import { InventoryLanding } from "@/components/luxora/InventoryLanding";
import { countryByCode, makePath, type CountryCode } from "@/lib/countries";
import { getListedVehicles, getPublicLocations } from "@/lib/serverInventory";
import { autosLabel, clampDescription, groupByMake, inCountry, inventoryFacts, vehicleListLd } from "@/lib/seo";
import { breadcrumbLd, jsonLd, pageMetadata } from "@/lib/site";

export function countryMetadata(code: CountryCode) {
  const { name } = countryByCode(code);
  return pageMetadata({
    title: `Autos de lujo usados en venta en ${name} | LUXORA`,
    description: clampDescription(
      `Comprá autos de lujo, deportivos y SUVs usados en ${name}. Precios en US$, kilometraje real, inspección de 150 puntos y visitas al showroom con prueba de manejo.`,
    ),
    path: `/${code}`,
  });
}

/** /uy and /ar: featured vehicles, popular makes and showroom info for one market. */
export async function CountryLandingServer({ code }: { code: CountryCode }) {
  const { name } = countryByCode(code);
  const [all, locations] = await Promise.all([getListedVehicles(), getPublicLocations()]);
  const vehicles = inCountry(all, name);
  const facts = inventoryFacts(vehicles);
  const makes = groupByMake(vehicles);
  const showrooms = locations.filter((l) => l.country === name);
  const cities = [...new Set(showrooms.map((l) => l.city).filter(Boolean))].join(" y ");

  const intro = facts
    ? `${autosLabel(facts.count)} inspeccionados${cities ? ` en ${cities}` : ""}, ${facts.priceText}. Modelos ${facts.years}, con kilometraje real y precio en dólares.`
    : `Pronto vamos a publicar nuevos autos en ${name}.`;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbLd([{ name: "Inicio", path: "/" }, { name, path: `/${code}` }]))} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(vehicleListLd(`Autos en venta en ${name}`, `/${code}`, vehicles))} />
      <InventoryLanding
        scope={{ country: name }}
        initialVehicles={vehicles}
        eyebrow={name}
        title={`Autos de lujo en venta en ${name}`}
        intro={intro}
        breadcrumb={[{ name: "Inicio", href: "/" }, { name }]}
        chipsTitle="Marcas más buscadas"
        chips={makes.map((m) => ({ href: makePath(name, m.make), label: m.make, count: m.count }))}
        showrooms={showrooms}
      />
    </>
  );
}
