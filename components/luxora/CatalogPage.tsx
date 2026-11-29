"use client";

import { MotionConfig } from "motion/react";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { isListed, type Vehicle } from "@/lib/inventory";
import { DEFAULT_LOCATION } from "@/lib/locations";
import { useInventory } from "@/lib/useInventory";
import { AdvancedSearch, DEFAULT_ADVANCED, type AdvancedQuery } from "./AdvancedSearch";
import { CategoryChips } from "./CategoryChips";
import { ALL_CARS, inCategory, matchesQuery, mixByCategory, type CategoryFilter, type Location } from "./data";
import { FloatingBottomNav, PENDING_TAB_KEY } from "./FloatingBottomNav";
import { LocationSheet, NOTIFICATIONS, NotificationsSheet } from "./HeaderSheets";
import { InfoSections } from "./InfoSections";
import { Breadcrumb } from "./PageShell";
import { SiteFooter } from "./SiteFooter";
import { TopHeader } from "./TopHeader";
import { VehicleGrid } from "./VehicleGrid";

export function CatalogPage({ initialVehicles }: { initialVehicles: Vehicle[] }) {
  const router = useRouter();
  const { vehicles } = useInventory(initialVehicles);
  const [category, setCategory] = useState<CategoryFilter>(ALL_CARS);
  const [search, setSearch] = useState<AdvancedQuery>(DEFAULT_ADVANCED);
  const [location, setLocation] = useState<Location>(DEFAULT_LOCATION);
  const [sheet, setSheet] = useState<"location" | "notifications" | null>(null);
  const [unread, setUnread] = useState(NOTIFICATIONS.length);

  const listed = useMemo(() => mixByCategory(vehicles.filter(isListed)), [vehicles]);
  const makes = useMemo(() => [...new Set(listed.map((v) => v.make))].sort((a, b) => a.localeCompare(b, "es")), [listed]);
  const years = useMemo(() => [...new Set(listed.map((v) => v.year))].sort((a, b) => b - a), [listed]);
  const locations = useMemo(() => [...new Set(listed.map((v) => v.location))].sort(), [listed]);

  const shown = useMemo(() => {
    const s = search;
    const out = listed.filter(
      (v) =>
        inCategory(v, category) &&
        matchesQuery(v, s.query) &&
        (!s.make || v.make === s.make) &&
        (s.maxPrice === null || v.price <= s.maxPrice) &&
        (s.minYear === null || v.year >= s.minYear) &&
        (!s.location || v.location === s.location) &&
        (!s.verifiedOnly || v.verified),
    );
    switch (s.sort) {
      case "newest":
        return out.sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt));
      case "price-asc":
        return out.sort((a, b) => a.price - b.price);
      case "price-desc":
        return out.sort((a, b) => b.price - a.price);
      case "year-desc":
        return out.sort((a, b) => b.year - a.year);
      case "km-asc":
        return out.sort((a, b) => a.mileage - b.mileage);
      default:
        // Relevance: cars at the chosen location first, like the homepage.
        return out.sort((a, b) => Number(b.location === location) - Number(a.location === location));
    }
  }, [listed, category, search, location]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="@container min-h-dvh bg-white">
        <div className="relative mx-auto w-full max-w-[1440px]">
          <main className="px-2 pb-[calc(env(safe-area-inset-bottom)+112px)] sm:px-6 sm:pb-32 lg:px-8 lg:pb-16">
            {/* Same top bar as the homepage (title is not the h1 here) */}
            <TopHeader
              location={location}
              unreadCount={unread}
              titleIsH1={false}
              onLocationClick={() => setSheet("location")}
              onNotificationsClick={() => {
                setSheet("notifications");
                setUnread(0);
              }}
            />

            <div className="mt-1 sm:mt-4">
              <Breadcrumb items={[{ name: "Inicio", href: "/" }, { name: "Catálogo" }]} />
              <p className="mt-1 text-[12px] font-semibold tracking-[0.16em] text-muted uppercase sm:text-[13px]">Catálogo</p>
              <h1 className="t-h1-page mt-1 max-w-[22ch]">Autos de lujo a la venta</h1>
              <p className="t-lead mt-2 sm:mt-3">
                {listed.length} autos inspeccionados y con historial verificado en nuestros showrooms de Uruguay y Argentina.
              </p>
            </div>

            <div className="mt-4 sm:mt-8">
              <AdvancedSearch
                value={search}
                onChange={setSearch}
                makes={makes}
                years={years}
                locations={locations}
                resultCount={shown.length}
              />
            </div>

            <div className="mt-2 sm:mt-4">
              <CategoryChips value={category} onChange={setCategory} />
            </div>

            <section aria-labelledby="catalog-results" className="mt-1 sm:mt-4">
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
                emptyState={{
                  hint: "Ningún auto coincide con esta búsqueda.",
                  actionLabel: "Borrar búsqueda y filtros",
                  onAction: () => {
                    setSearch(DEFAULT_ADVANCED);
                    setCategory(ALL_CARS);
                  },
                }}
              />
            </section>

            <InfoSections />
            <SiteFooter />
          </main>
        </div>

        {/* Same nav as the homepage; its tabs live on "/", so selecting one goes there. */}
        <FloatingBottomNav
          value={null}
          onChange={(t) => {
            if (t !== "home") sessionStorage.setItem(PENDING_TAB_KEY, t);
            router.push("/");
          }}
        />

        <LocationSheet open={sheet === "location"} onClose={() => setSheet(null)} value={location} onChange={setLocation} cars={listed} />
        <NotificationsSheet open={sheet === "notifications"} onClose={() => setSheet(null)} />
      </div>
    </MotionConfig>
  );
}
