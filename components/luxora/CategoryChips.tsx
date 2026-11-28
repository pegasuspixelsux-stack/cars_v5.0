"use client";

import { motion } from "motion/react";
import { useRef } from "react";
import { CATEGORY_FILTERS, type CategoryFilter } from "./data";

type Props = {
  value: CategoryFilter;
  onChange: (c: CategoryFilter) => void;
};

const INDICATOR_SPRING = { type: "spring", bounce: 0.12, duration: 0.38 } as const;

export function CategoryChips({ value, onChange }: Props) {
  const refs = useRef(new Map<CategoryFilter, HTMLButtonElement>());

  function select(c: CategoryFilter) {
    onChange(c);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    refs.current.get(c)?.scrollIntoView({ block: "nearest", inline: "nearest", behavior: reduce ? "auto" : "smooth" });
  }

  return (
    <motion.div
      layoutScroll
      role="group"
      aria-label="Categorías de autos"
      className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto scroll-px-5 px-5 sm:-mx-8 sm:scroll-px-8 sm:px-8 lg:mx-0 lg:scroll-px-0 lg:px-0"
    >
      {CATEGORY_FILTERS.map((c) => {
        const active = c === value;
        return (
          <button
            key={c}
            ref={(el) => {
              if (el) refs.current.set(c, el);
              else refs.current.delete(c);
            }}
            type="button"
            aria-pressed={active}
            onClick={() => select(c)}
            // 44px hit area around a 36px visual pill.
            className="press relative flex h-11 shrink-0 items-center rounded-full"
          >
            <span className="relative flex h-9 items-center rounded-full bg-surface px-4">
              {active && (
                <motion.span
                  layoutId="category-indicator"
                  aria-hidden
                  className="absolute inset-0 rounded-full bg-ink"
                  transition={INDICATOR_SPRING}
                />
              )}
              <span
                className={`relative text-[14px] font-medium tracking-[-0.01em] whitespace-nowrap transition-colors duration-200 ${
                  active ? "text-white" : "text-ink"
                }`}
              >
                {c}
              </span>
            </span>
          </button>
        );
      })}
    </motion.div>
  );
}
