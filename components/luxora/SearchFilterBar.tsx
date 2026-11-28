"use client";

import { AnimatePresence, motion } from "motion/react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { useRef } from "react";

type Props = {
  query: string;
  onQueryChange: (q: string) => void;
  activeFilters: number;
  onFilterClick: () => void;
};

export function SearchFilterBar({ query, onQueryChange, activeFilters, onFilterClick }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <div className="flex items-center gap-2.5" role="search">
      <div className="relative flex h-12 min-w-0 flex-1 items-center rounded-[16px] bg-surface transition-shadow duration-200 focus-within:shadow-[0_0_0_2px_rgba(0,122,255,0.45)]">
        <Search size={18} strokeWidth={2.25} aria-hidden className="pointer-events-none absolute left-3.5 text-muted" />
        <input
          ref={inputRef}
          type="search"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Escape" && query) {
              e.preventDefault();
              onQueryChange("");
            }
          }}
          placeholder="Buscá autos..."
          aria-label="Buscar autos por nombre, marca o ubicación"
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
          enterKeyHint="search"
          // 16px keeps iOS Safari from zooming on focus.
          className="h-full w-full min-w-0 rounded-[16px] bg-transparent pr-11 pl-10 text-[16px] tracking-[-0.01em] text-ink outline-none placeholder:text-muted focus-visible:outline-none"
        />
        <AnimatePresence initial={false}>
          {query && (
            <motion.button
              key="clear"
              type="button"
              aria-label="Borrar búsqueda"
              onClick={() => {
                onQueryChange("");
                inputRef.current?.focus();
              }}
              className="absolute right-0 grid size-12 place-items-center"
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85, transition: { duration: 0.1 } }}
              transition={{ duration: 0.15, ease: [0.23, 1, 0.32, 1] }}
            >
              <span className="grid size-[18px] place-items-center rounded-full bg-muted-2 text-white">
                <X size={11} strokeWidth={3} aria-hidden />
              </span>
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      <button
        type="button"
        onClick={onFilterClick}
        aria-haspopup="dialog"
        aria-label={activeFilters > 0 ? `Filtros, ${activeFilters} activos` : "Filtros"}
        className="press relative grid size-12 shrink-0 place-items-center rounded-[16px] bg-ink text-white"
      >
        <SlidersHorizontal size={19} strokeWidth={2.25} aria-hidden />
        <AnimatePresence initial={false}>
          {activeFilters > 0 && (
            <motion.span
              key="count"
              aria-hidden
              className="absolute -top-1 -right-1 grid size-[18px] place-items-center rounded-full bg-accent text-[10.5px] font-semibold tabular-nums ring-2 ring-white"
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.6 }}
              transition={{ type: "spring", stiffness: 400, damping: 32 }}
            >
              {activeFilters}
            </motion.span>
          )}
        </AnimatePresence>
      </button>
    </div>
  );
}
