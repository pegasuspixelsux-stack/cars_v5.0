"use client";

import { motion, useReducedMotion } from "motion/react";
import { useState, type ReactNode } from "react";

export type DonutSegment = { key: string; label: string; value: number; color: string; detail?: ReactNode };

type Props = {
  segments: DonutSegment[];
  totalLabel: string;
  /** Accessible summary for screen readers. */
  summary: string;
};

const SIZE = 200;
const R = 78;
const STROKE = 26;
const C = 2 * Math.PI * R;
const GAP = 3; // px gap between segments

/**
 * Lightweight SVG donut. Hovering/focusing a segment or legend row highlights
 * it and shows its value + share in the center (the tooltip).
 */
export function DonutChart({ segments, totalLabel, summary }: Props) {
  const reduce = useReducedMotion();
  const [active, setActive] = useState<string | null>(null);
  const total = segments.reduce((s, x) => s + x.value, 0);
  const activeSeg = segments.find((s) => s.key === active) ?? null;
  const pct = (v: number) => (total ? (v / total) * 100 : 0);
  const fmt = (v: number) => `${pct(v).toLocaleString("es-UY", { minimumFractionDigits: 1, maximumFractionDigits: 1 })} %`;

  const gap = segments.filter((x) => x.value > 0).length > 1 ? GAP : 0;
  const lengths = segments.map((s) => (total ? (s.value / total) * C : 0));
  const arcs = segments.map((s, i) => ({
    ...s,
    len: Math.max(0, lengths[i] - gap),
    offset: lengths.slice(0, i).reduce((a, b) => a + b, 0),
  }));

  return (
    <div className="flex flex-col items-center gap-6 px-5 pt-2 pb-5 sm:flex-row sm:items-center sm:gap-8">
      <div className="relative size-[188px] shrink-0">
        <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className="size-full -rotate-90" role="img" aria-label={summary}>
          <circle cx={SIZE / 2} cy={SIZE / 2} r={R} fill="none" stroke="rgba(0,0,0,0.05)" strokeWidth={STROKE} />
          {arcs.map((a) =>
            a.value > 0 ? (
              <motion.circle
                key={a.key}
                cx={SIZE / 2}
                cy={SIZE / 2}
                r={R}
                fill="none"
                stroke={a.color}
                strokeWidth={STROKE}
                strokeDashoffset={-a.offset}
                initial={reduce ? false : { strokeDasharray: `0 ${C}` }}
                animate={{
                  strokeDasharray: `${a.len} ${C - a.len}`,
                  opacity: active && active !== a.key ? 0.28 : 1,
                }}
                transition={{ strokeDasharray: { duration: 0.7, ease: [0.23, 1, 0.32, 1] }, opacity: { duration: 0.15 } }}
                style={{ pointerEvents: "stroke", cursor: "default" }}
                onPointerEnter={() => setActive(a.key)}
                onPointerLeave={() => setActive(null)}
              />
            ) : null,
          )}
        </svg>
        {/* Center callout doubles as the hover tooltip */}
        <div aria-hidden className="pointer-events-none absolute inset-0 grid place-items-center text-center">
          <div>
            <p className="text-[30px] leading-none font-bold tracking-[-0.03em] text-ink tabular-nums">
              {activeSeg ? activeSeg.value : total}
            </p>
            <p className="mt-1.5 text-[12.5px] font-medium text-muted">{activeSeg ? activeSeg.label : totalLabel}</p>
            {activeSeg && (
              <p className="mt-0.5 text-[12px] font-semibold text-ink tabular-nums">{fmt(activeSeg.value)}</p>
            )}
          </div>
        </div>
      </div>

      <ul className="flex w-full flex-col gap-1">
        {segments.map((s) => (
          <li key={s.key}>
            <button
              type="button"
              onPointerEnter={() => setActive(s.key)}
              onPointerLeave={() => setActive(null)}
              onFocus={() => setActive(s.key)}
              onBlur={() => setActive(null)}
              aria-label={`${s.label}: ${s.value} (${fmt(s.value)})`}
              className={`flex min-h-11 w-full items-center gap-3 rounded-[12px] px-3 py-2 text-left transition-colors duration-150 ${
                active === s.key ? "bg-surface" : ""
              }`}
            >
              <span aria-hidden className="size-2.5 shrink-0 rounded-full" style={{ background: s.color }} />
              <span className="min-w-0 flex-1">
                <span className="block text-[14px] font-medium text-ink">{s.label}</span>
                {s.detail && <span className="block text-[12px] text-muted tabular-nums">{s.detail}</span>}
              </span>
              <span className="text-[14px] font-semibold text-ink tabular-nums">{s.value}</span>
              <span className="w-14 text-right text-[13px] text-muted tabular-nums">{fmt(s.value)}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
