"use client";

import { MotionConfig } from "motion/react";
import { HeroBanner } from "./HeroBanner";
import { FeaturedGrid } from "./FeaturedGrid";
import { SiteFooter } from "./SiteFooter";
import { BellRing, Check, ChevronRight, MapPin, Sparkles } from "lucide-react";
import { useCallback, useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { CategoryChips } from "./CategoryChips";
import {
  CATEGORIES,
  DEFAULT_FILTERS,
  activeFilterCount,
  matchesFilters,
  matchesQuery,
  type CategoryFilter,
  ALL_CARS,
  mixByCategory,
  HOME_LIMIT,
  inCategory,
  type Filters,
  type Location,
} from "./data";
import { FilterSheet } from "./FilterSheet";
import { FloatingBottomNav, TABS, type Tab } from "./FloatingBottomNav";
import { SearchFilterBar } from "./SearchFilterBar";
import { Sheet } from "./Sheet";
import { TopHeader } from "./TopHeader";
import { MyVisits } from "./MyVisits";
import { AccountCard } from "./AccountCard";
import { SITE_LINKS } from "./MenuDrawer";
import Link from "next/link";
import { useInventory } from "@/lib/useInventory";
import { isListed, type Vehicle } from "@/lib/inventory";
import { DEFAULT_LOCATION, useLocations } from "@/lib/locations";
import { VehicleGrid } from "./VehicleGrid";
import { InfoSections } from "./InfoSections";
import { OPEN_SECTION_EVENT } from "@/lib/infoSections";

const COLUMNS_KEY = "luxora:columns";
const readColumns = (): 1 | 2 => (localStorage.getItem(COLUMNS_KEY) === "1" ? 1 : 2);
const subscribeColumns = (cb: () => void) => {
  window.addEventListener(COLUMNS_KEY, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(COLUMNS_KEY, cb);
    window.removeEventListener("storage", cb);
  };
};

type OpenSheet = "filters" | "location" | "notifications" | null;

const NOTIFICATIONS = [
  { id: 1, title: "Fin de semana en el showroom", body: "Probá cualquier deportivo este sábado: agendá una visita para reservar tu horario.", time: "2 h" },
  { id: 2, title: "Recién llegado a Argentina", body: "Un Range Rover Autobiography 2025 ya está a la venta en nuestro showroom de Buenos Aires.", time: "1 d" },
];

export function LuxoraHome({ initialVehicles }: { initialVehicles?: Vehicle[] } = {}) {
  const [tab, setTab] = useState<Tab>("home");
  const [category, setCategory] = useState<CategoryFilter>(ALL_CARS);
  const [expandedFor, setExpandedFor] = useState<CategoryFilter | null>(null);
  const [query, setQuery] = useState("");
  const [filters, setFilters] = useState<Filters>(DEFAULT_FILTERS);
  const [location, setLocation] = useState<Location>(DEFAULT_LOCATION);
  const { locations } = useLocations();
  const [sheet, setSheet] = useState<OpenSheet>(null);
  const { vehicles } = useInventory(initialVehicles);
  // Sold cars stay in the dashboard but are not listed on the storefront.
  const forSale = useMemo(() => mixByCategory(vehicles.filter(isListed)), [vehicles]);
  const [unread, setUnread] = useState(NOTIFICATIONS.length);
  // Phone results layout (1 or 2 columns), remembered across visits.
  const columns = useSyncExternalStore(subscribeColumns, readColumns, () => 2 as const);
  const changeColumns = useCallback((c: 1 | 2) => {
    localStorage.setItem(COLUMNS_KEY, String(c));
    window.dispatchEvent(new Event(COLUMNS_KEY));
  }, []);

  const closeSheet = useCallback(() => setSheet(null), []);

  // Section links (Financiación, Contacto…) from another tab: switch to Inicio, where the
  // sections render, then replay the event once they've mounted.
  useEffect(() => {
    if (tab === "home") return;
    const onOpen = (e: Event) => {
      setTab("home");
      const { detail } = e as CustomEvent;
      requestAnimationFrame(() => window.dispatchEvent(new CustomEvent(OPEN_SECTION_EVENT, { detail })));
    };
    window.addEventListener(OPEN_SECTION_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_SECTION_EVENT, onOpen);
  }, [tab]);

  const countFor = useCallback(
    (f: Filters, cat: CategoryFilter = category) =>
      forSale.filter((c) => inCategory(c, cat) && matchesQuery(c, query) && matchesFilters(c, f)).length,
    [category, query, forSale],
  );

  // Cars in the chosen area surface first ("Nearby"), otherwise source order.
  const visible = useMemo(
    () =>
      forSale
        .filter((c) => inCategory(c, category) && matchesQuery(c, query) && matchesFilters(c, filters))
        .sort((a, b) => Number(b.location === location) - Number(a.location === location)),
    [forSale, category, query, filters, location],
  );

  const filterCount = activeFilterCount(filters);
  const expanded = expandedFor === category;
  const shown = expanded ? visible : visible.slice(0, HOME_LIMIT);

  const emptyState = useMemo(() => {
    const elsewhere = CATEGORIES.find((cat) => cat !== category && countFor(filters, cat) > 0);
    if (elsewhere) {
      return {
        hint: `No hay resultados en ${category} con estos filtros, pero sí en ${elsewhere}.`,
        actionLabel: `Ver ${elsewhere}`,
        onAction: () => setCategory(elsewhere),
      };
    }
    return {
      hint: "Probá con otra búsqueda o ajustá los filtros.",
      actionLabel: "Borrar búsqueda y filtros",
      onAction: () => {
        setQuery("");
        setFilters(DEFAULT_FILTERS);
      },
    };
  }, [category, filters, countFor]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="@container min-h-dvh bg-white">
        {/* Same single-column layout at every size; the column widens on tablet/desktop */}
        <div className="relative mx-auto w-full max-w-[1440px]">
          <div>
            <main className="px-2 pb-[calc(env(safe-area-inset-bottom)+112px)] sm:px-6 sm:pb-32 lg:px-8 lg:pb-16">
              <TopHeader
                location={location}
                unreadCount={unread}
                titleIsH1={tab === "home"}
                onHero={tab === "home"}
                onLocationClick={() => setSheet("location")}
                onNotificationsClick={() => {
                  setSheet("notifications");
                  setUnread(0);
                }}
              />

              {tab === "home" ? (
                <>
                  {/* Desktop: full-width hero; text top-left, boxed 3×3 "Destacados" on the right */}
                  <HeroBanner location={location} onBrowse={scrollToResults} aside={<FeaturedGrid cars={forSale} />} />

                  {/*
                    Phone: wrapper is display:contents so the search bar's sticky containing block is <main>,
                    letting it stay pinned under the sticky top bar while the page scrolls.
                    Desktop: search takes half the row, category pills share the other half.
                  */}
                  <div className="max-sm:contents sm:mt-6 lg:flex lg:items-center lg:gap-6">
                    <div className="mt-2 max-sm:sticky max-sm:top-[calc(max(8px,env(safe-area-inset-top))+52px)] max-sm:z-20 max-sm:pb-2 max-sm:-mx-2 max-sm:bg-white/90 max-sm:px-2 max-sm:backdrop-blur-xl max-sm:backdrop-saturate-150 sm:mt-0 lg:w-1/2 lg:shrink-0">
                      <SearchFilterBar
                        query={query}
                        onQueryChange={setQuery}
                        activeFilters={filterCount}
                        onFilterClick={() => setSheet("filters")}
                        columns={columns}
                        onColumnsChange={changeColumns}
                      />
                    </div>

                    <div className="-mt-1 sm:mt-3 lg:mt-0 lg:min-w-0 lg:flex-1">
                      <CategoryChips value={category} onChange={setCategory} />
                    </div>
                  </div>

                  <section id="catalog" aria-labelledby="results-title" className="mt-1 scroll-mt-2 sm:mt-6 sm:scroll-mt-4 lg:scroll-mt-24">
                    <div className="mb-2 flex items-baseline justify-between sm:mb-4">
                      <h2 id="results-title" className="t-h2">
                        {category === ALL_CARS ? "Selección exclusiva" : `Selección exclusiva · ${category}`}
                      </h2>
                      <p aria-live="polite" className="text-[13px] font-medium text-muted tabular-nums sm:text-[14px]">
                        {visible.length} {visible.length === 1 ? "auto" : "autos"}
                      </p>
                    </div>
                    <VehicleGrid cars={shown} emptyState={emptyState} columns={columns} />
                    {visible.length > shown.length && (
                      <div className="mt-2 flex justify-center sm:mt-8">
                        <button
                          type="button"
                          onClick={() => setExpandedFor(category)}
                          className="press h-11 rounded-full bg-surface px-5 text-[14px] font-semibold text-ink tabular-nums"
                        >
                          Ver los {visible.length} autos
                        </button>
                      </div>
                    )}
                  </section>

                  <InfoSections />
                </>
              ) : (
                tab === "appointments" ? (
                  <MyVisits onBrowse={() => setTab("home")} />
                ) : tab === "profile" ? (
                  <ProfileTab />
                ) : (
                  <TabPlaceholder tab={tab} onBack={() => setTab("home")} />
                )
              )}

              <SiteFooter
                category={category}
                location={location}
                onCategory={(c) => {
                  setTab("home");
                  setCategory(c);
                  scrollToResults();
                }}
                onLocation={(l) => {
                  setLocation(l);
                  setTab("home");
                  scrollToResults();
                }}
              />
            </main>
          </div>

          <FloatingBottomNav value={tab} onChange={setTab} glass={tab === "home"} />

          <FilterSheet
            open={sheet === "filters"}
            onClose={closeSheet}
            value={filters}
            countFor={countFor}
            onApply={(f) => {
              setFilters(f);
              setSheet(null);
            }}
          />

          <Sheet open={sheet === "location"} onClose={closeSheet} title="Elegí una ubicación">
            <div role="radiogroup" aria-label="Ubicación" className="-mx-2 flex flex-col">
              {locations.map(({ id, name: loc, city }) => {
                const active = loc === location;
                const count = forSale.filter((c) => c.location === loc).length;
                return (
                  <button
                    key={id}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => {
                      setLocation(loc);
                      setSheet(null);
                    }}
                    className="flex min-h-14 items-center gap-3 rounded-[14px] px-2 text-left transition-colors duration-150 hover:bg-surface-2"
                  >
                    <span className="grid size-9 shrink-0 place-items-center rounded-full bg-surface text-ink">
                      <MapPin size={17} strokeWidth={2.25} aria-hidden />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[15px] font-semibold tracking-[-0.01em] text-ink">{loc}</span>
                      <span className="block text-[13px] text-muted tabular-nums">
                        {city ? `${city} · ` : ""}
                        {count} {count === 1 ? "auto" : "autos"} a la venta
                      </span>
                    </span>
                    {active && <Check size={20} strokeWidth={2.5} aria-hidden className="text-accent" />}
                  </button>
                );
              })}
            </div>
          </Sheet>

          <Sheet open={sheet === "notifications"} onClose={closeSheet} title="Notificaciones">
            <ul className="flex flex-col gap-2">
              {NOTIFICATIONS.map((n) => (
                <li key={n.id} className="flex gap-3 rounded-[16px] bg-surface-2 p-3.5">
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-white text-ink">
                    {n.id === 1 ? <Sparkles size={17} aria-hidden /> : <BellRing size={17} aria-hidden />}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <p className="text-[15px] font-semibold tracking-[-0.01em] text-ink">{n.title}</p>
                      <p className="text-[12px] text-muted tabular-nums">{n.time}</p>
                    </div>
                    <p className="mt-0.5 text-[13.5px] leading-snug text-muted">{n.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Sheet>

        </div>
      </div>
    </MotionConfig>
  );
}

function scrollToResults() {
  // Wait a frame so a tab switch has rendered the grid first.
  requestAnimationFrame(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById("results-title")?.scrollIntoView({ block: "start", behavior: reduce ? "auto" : "smooth" });
  });
}

function ProfileTab() {
  return (
    <section aria-labelledby="profile-title" className="mt-2 sm:mt-8">
      <h1 id="profile-title" className="t-h1-page">Perfil</h1>
      <p className="mt-1 text-[14.5px] text-muted">Tu cuenta y accesos rápidos.</p>
      <div className="mt-2 max-w-[560px] sm:mt-5">
        <AccountCard />
      </div>
      <nav aria-label="Accesos rápidos" className="mt-2 max-w-[560px] sm:mt-4">
        <ul className="overflow-hidden rounded-[18px] border border-black/[0.06] bg-white">
          {SITE_LINKS.map(({ href, label, description, icon: Icon }) => (
            <li key={href} className="border-t border-black/[0.05] first:border-t-0">
              <Link href={href} className="flex min-h-14 items-center gap-3 px-4 py-2 transition-colors duration-150 hover:bg-surface-2">
                <Icon size={19} aria-hidden className="shrink-0 text-ink" />
                <span className="min-w-0 flex-1">
                  <span className="block text-[15.5px] font-semibold">{label}</span>
                  <span className="block truncate text-[13px] text-muted">{description}</span>
                </span>
                <ChevronRight size={18} aria-hidden className="shrink-0 text-muted-2" />
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  );
}

function TabPlaceholder({ tab, onBack }: { tab: Exclude<Tab, "home" | "appointments" | "profile">; onBack: () => void }) {
  const { label, icon: Icon } = TABS.find((t) => t.id === tab)!;
  return (
    <section aria-labelledby="tab-title" className="flex min-h-[60dvh] flex-col items-center justify-center text-center">
      <span className="grid size-14 place-items-center rounded-full bg-surface text-ink">
        <Icon size={24} strokeWidth={2} aria-hidden />
      </span>
      <h1 id="tab-title" className="t-h1-page mt-4">
        {label}
      </h1>
      <p className="mt-1 max-w-[260px] text-[14.5px] leading-snug text-muted">
        Esta sección está en camino. Mientras tanto, explorá los autos en Inicio.
      </p>
      <button
        type="button"
        onClick={onBack}
        className="press mt-5 h-11 rounded-full bg-ink px-5 text-[14px] font-semibold text-white"
      >
        Volver al inicio
      </button>
    </section>
  );
}
