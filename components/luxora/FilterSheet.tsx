"use client";

import { motion } from "motion/react";
import { BadgeCheck } from "lucide-react";
import { useState } from "react";
import { Sheet } from "./Sheet";
import { DEFAULT_FILTERS, PRICE_MAX, PRICE_MIN, PRICE_STEP, formatPrice, type Filters } from "./data";

type Props = {
  open: boolean;
  onClose: () => void;
  value: Filters;
  onApply: (f: Filters) => void;
  /** Live result count for a draft set of filters. */
  countFor: (f: Filters) => number;
};

const YEAR_OPTIONS: { label: string; value: number | null }[] = [
  { label: "Todos", value: null },
  { label: "2024+", value: 2024 },
  { label: "2025", value: 2025 },
];

export function FilterSheet({ open, onClose, value, onApply, countFor }: Props) {
  return (
    <Sheet open={open} onClose={onClose} title="Filtros">
      {/* Keyed body so each open starts from the applied filters */}
      <FilterBody key={String(open)} value={value} onApply={onApply} countFor={countFor} />
    </Sheet>
  );
}

function FilterBody({ value, onApply, countFor }: Omit<Props, "open" | "onClose">) {
  const [draft, setDraft] = useState<Filters>(value);
  const count = countFor(draft);
  const sliderValue = draft.maxPrice ?? PRICE_MAX;

  return (
    <div className="flex flex-col gap-7 pt-2">
      {/* Precio máximo */}
      <section aria-labelledby="price-label">
        <div className="flex items-baseline justify-between">
          <h3 id="price-label" className="text-[15px] font-semibold tracking-[-0.01em] text-ink">
            Precio máximo
          </h3>
          <output htmlFor="max-price" className="text-[15px] font-medium text-muted tabular-nums">
            {draft.maxPrice === null ? "Cualquier precio" : `Hasta ${formatPrice(draft.maxPrice)}`}
          </output>
        </div>
        <input
          id="max-price"
          type="range"
          min={PRICE_MIN}
          max={PRICE_MAX}
          step={PRICE_STEP}
          value={sliderValue}
          aria-labelledby="price-label"
          aria-valuetext={draft.maxPrice === null ? "Cualquier precio" : `Hasta ${draft.maxPrice} dólares`}
          onChange={(e) => {
            const n = Number(e.target.value);
            setDraft((d) => ({ ...d, maxPrice: n >= PRICE_MAX ? null : n }));
          }}
          className="mt-3 h-11 w-full cursor-pointer accent-ink"
        />
        <div className="flex justify-between text-[12px] text-muted tabular-nums" aria-hidden>
          <span>{formatPrice(PRICE_MIN)}</span>
          <span>{formatPrice(PRICE_MAX)}+</span>
        </div>
      </section>

      {/* Año del modelo — segmented control */}
      <section aria-labelledby="year-label">
        <h3 id="year-label" className="text-[15px] font-semibold tracking-[-0.01em] text-ink">
          Año del modelo
        </h3>
        <div role="radiogroup" aria-labelledby="year-label" className="mt-3 grid grid-cols-3 rounded-[14px] bg-surface p-1">
          {YEAR_OPTIONS.map((opt) => {
            const active = draft.minYear === opt.value;
            return (
              <button
                key={opt.label}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => setDraft((d) => ({ ...d, minYear: opt.value }))}
                className="relative h-11 rounded-[10px] text-[14px] font-semibold tabular-nums text-ink"
              >
                {active && (
                  <motion.span
                    layoutId="year-segment"
                    aria-hidden
                    className="absolute inset-0 rounded-[10px] bg-white shadow-[0_1px_3px_rgba(0,0,0,0.12),0_0_0_0.5px_rgba(0,0,0,0.04)]"
                    transition={{ type: "spring", bounce: 0.1, duration: 0.32 }}
                  />
                )}
                <span className="relative">{opt.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Verified only — the whole row is the switch for a generous target */}
      <button
        type="button"
        role="switch"
        aria-checked={draft.verifiedOnly}
        onClick={() => setDraft((d) => ({ ...d, verifiedOnly: !d.verifiedOnly }))}
        className="-mx-2 flex min-h-14 items-center gap-3 rounded-[14px] px-2 text-left"
      >
        <span className="grid size-9 shrink-0 place-items-center rounded-full bg-accent/10">
          <BadgeCheck size={20} fill="#007AFF" stroke="#fff" strokeWidth={2.25} aria-hidden />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-[15px] font-semibold tracking-[-0.01em] text-ink">Solo verificados</span>
          <span className="block text-[13px] text-muted">Autos inspeccionados y con historial verificado</span>
        </span>
        <span
          aria-hidden
          className={`relative h-[31px] w-[51px] shrink-0 rounded-full transition-colors duration-200 ${
            draft.verifiedOnly ? "bg-[#34C759]" : "bg-[#E5E5EA]"
          }`}
        >
          <span
            className={`absolute top-[2px] left-[2px] size-[27px] rounded-full bg-white shadow-[0_3px_8px_rgba(0,0,0,0.15),0_1px_1px_rgba(0,0,0,0.16)] transition-transform duration-200 ease-out-strong ${
              draft.verifiedOnly ? "translate-x-5" : "translate-x-0"
            }`}
          />
        </span>
      </button>

      <div className="flex gap-2.5 pt-1">
        <button
          type="button"
          onClick={() => setDraft(DEFAULT_FILTERS)}
          className="press h-12 rounded-[14px] bg-surface px-5 text-[15px] font-semibold text-ink"
        >
          Restablecer
        </button>
        <button
          type="button"
          onClick={() => onApply(draft)}
          disabled={count === 0}
          className="press h-12 flex-1 rounded-[14px] bg-ink text-[15px] font-semibold text-white tabular-nums disabled:bg-[#C7C7CC]"
        >
          {count === 0 ? "Ningún auto coincide" : `Ver ${count} ${count === 1 ? "auto" : "autos"}`}
        </button>
      </div>
    </div>
  );
}
