import { notFound } from "next/navigation";
import { InventoryLanding } from "@/components/luxora/InventoryLanding";
import { countryByCode, countryPath, isCountryCode, makePath, modelPath, slugify, type CountryCode } from "@/lib/countries";
import type { Vehicle } from "@/lib/inventory";
import { getListedVehicles, getPublicLocations } from "@/lib/serverInventory";
import { autosLabel, clampDescription, groupByMake, inCountry, inventoryFacts, vehicleListLd } from "@/lib/seo";
import { breadcrumbLd, jsonLd, pageMetadata } from "@/lib/site";

type Scope = { country: string; make: string; model?: string };

/** Resolve slugs to the real (display) names and the matching listed vehicles. */
async function resolve({ country, make, model }: Scope) {
  if (!isCountryCode(country)) return null;
  const c = countryByCode(country);
  const inMarket = inCountry(await getListedVehicles(), c.name);
  const byMake = inMarket.filter((v) => slugify(v.make) === make);
  if (byMake.length === 0) return null;
  const makeName = byMake[0].make;
  if (!model) return { code: country as CountryCode, country: c.name, makeName, modelName: null, vehicles: byMake, byMake };
  const byModel = byMake.filter((v) => slugify(v.model) === model);
  if (byModel.length === 0) return null;
  return { code: country as CountryCode, country: c.name, makeName, modelName: byModel[0].model, vehicles: byModel, byMake };
}

/** Every country/make (and make/model) pair that currently has cars for sale. */
export async function makeModelParams(withModel: boolean) {
  const out = new Map<string, Scope>();
  for (const v of await getListedVehicles()) {
    const country = v.country === "Argentina" ? "ar" : "uy";
    const s: Scope = { country, make: slugify(v.make), ...(withModel ? { model: slugify(v.model) } : {}) };
    out.set(JSON.stringify(s), s);
  }
  return [...out.values()];
}

export async function makeModelMetadata(scope: Scope) {
  const r = await resolve(scope);
  if (!r) return { title: { absolute: "Página no encontrada | LUXORA" }, robots: { index: false, follow: true } };
  const label = r.modelName ? `${r.makeName} ${r.modelName}` : r.makeName;
  const facts = inventoryFacts(r.vehicles)!;
  const path = r.modelName ? modelPath(r.country, r.makeName, r.modelName) : makePath(r.country, r.makeName);
  const title = `${label} usados en venta en ${r.country} | LUXORA`;
  return pageMetadata({
    title: title.length <= 60 ? title : `${label} en venta en ${r.country} | LUXORA`,
    description: clampDescription(
      `${autosLabel(facts.count)} ${label} en venta en ${r.country}: ${facts.count === 1 ? "modelo" : "modelos"} ${facts.years}, ${facts.priceText}, ${facts.kmText}. Inspección de 150 puntos y visita al showroom.`,
    ),
    path,
    image: r.vehicles[0]?.images[0],
  });
}

export async function MakeModelServer({ scope }: { scope: Scope }) {
  const r = await resolve(scope);
  if (!r) notFound();
  const locations = await getPublicLocations();
  const label = r.modelName ? `${r.makeName} ${r.modelName}` : r.makeName;
  const facts = inventoryFacts(r.vehicles)!;
  const path = r.modelName ? modelPath(r.country, r.makeName, r.modelName) : makePath(r.country, r.makeName);
  const cities = [...new Set(r.vehicles.map((v) => v.city).filter(Boolean))].join(" y ");

  const intro =
    `${autosLabel(facts.count)} ${label} ${facts.count === 1 ? "disponible" : "disponibles"} en ${r.country}` +
    `${cities ? ` (${cities})` : ""}: ${facts.count === 1 ? "modelo" : "modelos"} ${facts.years}, ${facts.priceText}, ${facts.kmText}. ` +
    `Cada unidad pasa nuestra inspección de 150 puntos; agendá una visita para verla y probarla.`;

  const makes = groupByMake(r.byMake);
  const models = makes[0]?.models ?? [];
  const otherMakes = groupByMake(inCountry(await getListedVehicles(), r.country)).filter((m) => m.slug !== slugify(r.makeName));

  const crumbs = [
    { name: "Inicio", path: "/" },
    { name: r.country, path: countryPath(r.country) },
    { name: r.makeName, path: makePath(r.country, r.makeName) },
    ...(r.modelName ? [{ name: r.modelName, path }] : []),
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbLd(crumbs))} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(vehicleListLd(`${label} en venta en ${r.country}`, path, r.vehicles))} />
      <InventoryLanding
        scope={{ country: r.country, makeSlug: slugify(r.makeName), modelSlug: r.modelName ? slugify(r.modelName) : undefined }}
        initialVehicles={r.vehicles as Vehicle[]}
        eyebrow={`${r.makeName} · ${r.country}`}
        title={`${label} en venta en ${r.country}`}
        intro={intro}
        breadcrumb={crumbs.map((c, i) => ({ name: c.name, href: i < crumbs.length - 1 ? c.path : undefined }))}
        chipsTitle={r.modelName ? undefined : `Modelos de ${r.makeName}`}
        chips={r.modelName ? undefined : models.map((m) => ({ href: modelPath(r.country, r.makeName, m.model), label: m.model, count: m.count }))}
        showrooms={locations.filter((l) => l.country === r.country)}
        related={
          r.modelName
            ? {
                title: `Otros ${r.makeName} en ${r.country}`,
                links: models.filter((m) => m.slug !== slugify(r.modelName!)).map((m) => ({ href: modelPath(r.country, r.makeName, m.model), label: m.model, count: m.count })),
              }
            : { title: `Otras marcas en ${r.country}`, links: otherMakes.map((m) => ({ href: makePath(r.country, m.make), label: m.make, count: m.count })) }
        }
      />
    </>
  );
}

export { countryByCode };
