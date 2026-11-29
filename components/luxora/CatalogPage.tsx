"use client";

import { useMemo, useState } from "react";
import { isListed, type Vehicle } from "@/lib/inventory";
import { useInventory } from "@/lib/useInventory";
import { CategoryChips } from "./CategoryChips";
import { ALL_CARS, inCategory, mixByCategory, type CategoryFilter } from "./data";
import { PageShell } from "./PageShell";
import { VehicleGrid } from "./VehicleGrid";
import { InfoSections } from "./InfoSections";

export function CatalogPage({ initialVehicles }: { initialVehicles: Vehicle[] }) {
  const { vehicles } = useInventory(initialVehicles);
  const [category, setCategory] = useState<CategoryFilter>(ALL_CARS);
  const listed = useMemo(() => mixByCategory(vehicles.filter(isListed)), [vehicles]);
  const shown = listed.filter((v) => inCategory(v, category));

  return (
    <PageShell
      eyebrow="Catálogo"
      title="Autos de lujo a la venta"
      intro={`${listed.length} autos inspeccionados y con historial verificado en nuestros showrooms de Uruguay y Argentina.`}
      breadcrumb={[{ name: "Inicio", href: "/" }, { name: "Catálogo" }]}
    >
      <CategoryChips value={category} onChange={setCategory} />
      <section aria-labelledby="catalog-results" className="mt-2 sm:mt-6">
        <div className="mb-2 flex items-baseline justify-between sm:mb-4">
          <h2 id="catalog-results" className="t-h2">
            {category === ALL_CARS ? "Todos los autos" : category}
          </h2>
          <p aria-live="polite" className="text-[13px] font-medium text-muted tabular-nums sm:text-[14px]">
            {shown.length} {shown.length === 1 ? "auto" : "autos"}
          </p>
        </div>
        <VehicleGrid
          cars={shown}
          emptyState={{ hint: "No hay autos en esta categoría por ahora.", actionLabel: "Ver todos", onAction: () => setCategory(ALL_CARS) }}
        />
      </section>

      <InfoSections />
    </PageShell>
  );
}
