"use client";

import { MotionConfig, motion } from "motion/react";
import { HeroBanner } from "./HeroBanner";
import { BellRing, Check, MapPin, Sparkles } from "lucide-react";
import { useCallback, useMemo, useState } from "react";
import { CategoryChips } from "./CategoryChips";
import {
  CARS,
  CATEGORIES,
  DEFAULT_FILTERS,
  LOCATIONS,
  activeFilterCount,
  matchesFilters,
  matchesQuery,
  type Car,
  type Category,
  type Filters,
  type Location,
} from "./data";
import { FilterSheet } from "./FilterSheet";
import { FloatingBottomNav, TABS, type Tab } from "./FloatingBottomNav";
import { SearchFilterBar } from "./SearchFilterBar";
import { Sheet } from "./Sheet";
import { TopHeader } from "./TopHeader";
import { VehicleDetailSheet } from "./VehicleDetailSheet";
import { VehicleGrid } from "./VehicleGrid";

type OpenSheet = "filters" | "location" | "notifications" | null;

const NOTIFICATIONS = [
  { id: 1, title: "Weekend offer", body: "15% off all Sports Cars booked for Saturday pickup.", time: "2h" },
  { id: 2, title: "New in Kakkanad", body: "A Range Rover Autobiography is now available near you.", time: "1d" },
];

export function LuxoraHome() {
  const [tab, setTab] = useState<Tab>("home");
  const [category, setCategory] = useState<Category>("Luxury Cars");
  const [query, setQuery] = useState("");
  const [filters, setFilters] = useState<Filters>(DEFAULT_FILTERS);
  const [location, setLocation] = useState<Location>("Kochi, Kerala");
  const [sheet, setSheet] = useState<OpenSheet>(null);
  const [selected, setSelected] = useState<Car | null>(null);
  const [favorites, setFavorites] = useState<ReadonlySet<string>>(() => new Set());
  const [unread, setUnread] = useState(NOTIFICATIONS.length);

  const closeSheet = useCallback(() => setSheet(null), []);
  const closeDetail = useCallback(() => setSelected(null), []);

  const countFor = useCallback(
    (f: Filters, cat: Category = category) =>
      CARS.filter((c) => c.category === cat && matchesQuery(c, query) && matchesFilters(c, f)).length,
    [category, query],
  );

  // Cars in the chosen area surface first ("Nearby"), otherwise source order.
  const visible = useMemo(
    () =>
      CARS.filter((c) => c.category === category && matchesQuery(c, query) && matchesFilters(c, filters)).sort(
        (a, b) => Number(b.location === location) - Number(a.location === location),
      ),
    [category, query, filters, location],
  );

  const filterCount = activeFilterCount(filters);

  const emptyState = useMemo(() => {
    const elsewhere = CATEGORIES.find((cat) => cat !== category && countFor(filters, cat) > 0);
    if (elsewhere) {
      return {
        hint: `Nothing in ${category} for these settings, but ${elsewhere} has matches.`,
        actionLabel: `Show ${elsewhere}`,
        onAction: () => setCategory(elsewhere),
      };
    }
    return {
      hint: "Try a different search or loosen your filters.",
      actionLabel: "Clear search & filters",
      onAction: () => {
        setQuery("");
        setFilters(DEFAULT_FILTERS);
      },
    };
  }, [category, filters, countFor]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-dvh sm:flex sm:items-center sm:justify-center sm:p-6">
        {/* Device frame: full-bleed on phones, a 430px card on larger screens */}
        <div className="relative mx-auto min-h-dvh w-full max-w-[430px] bg-white sm:h-[min(932px,calc(100dvh-48px))] sm:min-h-0 sm:overflow-hidden sm:rounded-[40px] sm:shadow-[0_0_0_1px_rgba(0,0,0,0.05),0_40px_80px_-30px_rgba(0,0,0,0.35)]">
          <motion.div data-scroll-root layoutScroll className="no-scrollbar sm:h-full sm:overflow-y-auto">
            <main className="px-5 pb-[calc(env(safe-area-inset-bottom)+112px)]">
              <TopHeader
                location={location}
                unreadCount={unread}
                onLocationClick={() => setSheet("location")}
                onNotificationsClick={() => {
                  setSheet("notifications");
                  setUnread(0);
                }}
                onProfileClick={() => setTab("profile")}
              />

              {tab === "home" ? (
                <>
                  <section aria-labelledby="hero-title" className="mt-6">
                    <p className="text-[12px] font-semibold tracking-[0.16em] text-muted uppercase">
                      Luxora · Drive Luxury
                    </p>
                    <h1
                      id="hero-title"
                      className="mt-1.5 text-[28px] leading-[1.15] font-extrabold tracking-[-0.025em] text-ink"
                    >
                      Discover Your Next Car
                    </h1>
                  </section>

                  <HeroBanner
                    onBrowse={() => {
                      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
                      document
                        .getElementById("results-title")
                        ?.scrollIntoView({ block: "start", behavior: reduce ? "auto" : "smooth" });
                    }}
                  />

                  <div className="mt-5">
                    <SearchFilterBar
                      query={query}
                      onQueryChange={setQuery}
                      activeFilters={filterCount}
                      onFilterClick={() => setSheet("filters")}
                    />
                  </div>

                  <div className="mt-3">
                    <CategoryChips value={category} onChange={setCategory} />
                  </div>

                  <section aria-labelledby="results-title" className="mt-4">
                    <div className="mb-3 flex items-baseline justify-between">
                      <h2 id="results-title" className="text-[18px] font-semibold tracking-[-0.015em] text-ink">
                        Nearby {category}
                      </h2>
                      <p aria-live="polite" className="text-[13px] font-medium text-muted tabular-nums">
                        {visible.length} {visible.length === 1 ? "car" : "cars"}
                      </p>
                    </div>
                    <VehicleGrid cars={visible} onSelect={setSelected} emptyState={emptyState} />
                  </section>
                </>
              ) : (
                <TabPlaceholder tab={tab} onBack={() => setTab("home")} />
              )}
            </main>
          </motion.div>

          <FloatingBottomNav value={tab} onChange={setTab} />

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

          <Sheet open={sheet === "location"} onClose={closeSheet} title="Choose location">
            <div role="radiogroup" aria-label="Location" className="-mx-2 flex flex-col">
              {LOCATIONS.map((loc) => {
                const active = loc === location;
                const count = CARS.filter((c) => c.location === loc).length;
                return (
                  <button
                    key={loc}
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
                      <span className="block text-[13px] text-muted tabular-nums">{count} cars available</span>
                    </span>
                    {active && <Check size={20} strokeWidth={2.5} aria-hidden className="text-accent" />}
                  </button>
                );
              })}
            </div>
          </Sheet>

          <Sheet open={sheet === "notifications"} onClose={closeSheet} title="Notifications">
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

          <VehicleDetailSheet
            car={selected}
            onClose={closeDetail}
            isFavorite={(id) => favorites.has(id)}
            onToggleFavorite={(id) =>
              setFavorites((prev) => {
                const next = new Set(prev);
                if (next.has(id)) next.delete(id);
                else next.add(id);
                return next;
              })
            }
          />
        </div>
      </div>
    </MotionConfig>
  );
}

function TabPlaceholder({ tab, onBack }: { tab: Exclude<Tab, "home">; onBack: () => void }) {
  const { label, icon: Icon } = TABS.find((t) => t.id === tab)!;
  return (
    <section aria-labelledby="tab-title" className="flex min-h-[60dvh] flex-col items-center justify-center text-center">
      <span className="grid size-14 place-items-center rounded-full bg-surface text-ink">
        <Icon size={24} strokeWidth={2} aria-hidden />
      </span>
      <h1 id="tab-title" className="mt-4 text-[22px] font-bold tracking-[-0.025em] text-ink">
        {label}
      </h1>
      <p className="mt-1 max-w-[260px] text-[14.5px] leading-snug text-muted">
        This section is on its way. Explore cars on Home in the meantime.
      </p>
      <button
        type="button"
        onClick={onBack}
        className="press mt-5 h-11 rounded-full bg-ink px-5 text-[14px] font-semibold text-white"
      >
        Back to Home
      </button>
    </section>
  );
}
