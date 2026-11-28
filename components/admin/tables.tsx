"use client";

import { formatMileage } from "@/lib/inventory";
import { TIME_SLOTS } from "@/lib/leads";
import { formatMoney, formatRelative, vehicleTitle, type Lead, type LeadStage, type Vehicle, type VehicleStatus } from "./data";
import { Pencil } from "lucide-react";
import { Skeleton, StageSelect, VehicleStatusBadge, VehicleThumb } from "./ui";

export const TH = "h-10 px-3 text-left text-[11.5px] font-semibold tracking-[0.06em] whitespace-nowrap text-muted uppercase first:pl-5 last:pr-5";
export const TD = "border-t border-black/[0.05] px-3 py-3 align-middle first:pl-5 last:pr-5";

export function VehiclesTable({
  vehicles,
  now,
  loading,
  caption,
  onStatusChange,
  onEdit,
}: {
  vehicles: Vehicle[];
  now: Date;
  loading?: boolean;
  caption: string;
  /** When provided, the status column becomes an inline selector. */
  onStatusChange?: (id: string, s: VehicleStatus) => void;
  /** When provided, each row gets an edit button. */
  onEdit?: (v: Vehicle) => void;
}) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[540px] border-collapse">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr>
            <th scope="col" className={TH}>Auto</th>
            <th scope="col" className={`${TH} text-right`}>Precio</th>
            <th scope="col" className={TH}>Estado</th>
            <th scope="col" className={`${TH} text-right`}>Agregado</th>
            {onEdit && (
              <th scope="col" className={TH}>
                <span className="sr-only">Acciones</span>
              </th>
            )}
          </tr>
        </thead>
        <tbody>
          {loading ? (
            <SkeletonRows cols={4} />
          ) : (
            vehicles.map((v) => (
              <tr key={v.id} className="transition-colors duration-150 hover:bg-black/[0.015]">
                <td className={`${TD} w-full max-w-0`}>
                  <div className="flex items-center gap-3">
                    <VehicleThumb src={v.images[0] ?? ""} size={48} />
                    <div className="min-w-0">
                      <p className="truncate text-[14px] font-semibold text-ink">
                        {v.year} {vehicleTitle(v)}
                      </p>
                      <p className="truncate text-[12.5px] text-muted tabular-nums">
                        {v.trim} · {formatMileage(v.mileage)}
                      </p>
                    </div>
                  </div>
                </td>
                <td className={`${TD} text-right text-[14px] font-semibold whitespace-nowrap text-ink tabular-nums`}>{formatMoney(v.price)}</td>
                <td className={TD}>
                  {onStatusChange ? (
                    <select
                      value={v.status}
                      aria-label={`Estado de ${vehicleTitle(v)} ${v.year}`}
                      onChange={(e) => onStatusChange(v.id, e.target.value as VehicleStatus)}
                      className="h-11 cursor-pointer rounded-[10px] bg-surface px-2.5 text-[13px] font-semibold"
                    >
                      <option value="available">Disponible</option>
                      <option value="reserved">Reservado</option>
                      <option value="sold">Vendido</option>
                    </select>
                  ) : (
                    <VehicleStatusBadge status={v.status} />
                  )}
                </td>
                <td className={`${TD} text-right text-[13px] whitespace-nowrap text-muted tabular-nums`}>
                  <time dateTime={v.createdAt.toISOString()}>{formatRelative(v.createdAt, now)}</time>
                </td>
                {onEdit && (
                  <td className={`${TD} !pl-0`}>
                    <button
                      type="button"
                      onClick={() => onEdit(v)}
                      aria-label={`Editar ${vehicleTitle(v)} ${v.year}`}
                      className="press grid size-11 place-items-center rounded-[10px] text-muted hover:bg-surface hover:text-ink"
                    >
                      <Pencil size={17} aria-hidden />
                    </button>
                  </td>
                )}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export function LeadsTable({
  leads,
  now,
  loading,
  caption,
  onStageChange,
}: {
  leads: Lead[];
  now: Date;
  loading?: boolean;
  caption: string;
  onStageChange: (id: string, s: LeadStage) => void;
}) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[500px] border-collapse">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr>
            <th scope="col" className={TH}>Cliente</th>
            <th scope="col" className={TH}>Auto de interés</th>
            <th scope="col" className={TH}>Etapa</th>
            <th scope="col" className={`${TH} text-right`}>Fecha</th>
          </tr>
        </thead>
        <tbody>
          {loading ? (
            <SkeletonRows cols={4} />
          ) : (
            leads.map((l) => (
              <tr key={l.id} className="transition-colors duration-150 hover:bg-black/[0.015]">
                <td className={TD}>
                  <p className="text-[14px] font-semibold whitespace-nowrap text-ink">{l.customerName}</p>
                  <p className="text-[12.5px] whitespace-nowrap text-muted tabular-nums">{l.phone}</p>
                </td>
                <td className={`${TD} w-full max-w-0`}>
                  <p className="truncate text-[13.5px] text-ink">{l.vehicleTitle}</p>
                  {l.vehiclePrice > 0 && <p className="text-[12.5px] text-muted tabular-nums">{formatMoney(l.vehiclePrice)}</p>}
                </td>
                <td className={TD}>
                  <StageSelect compact stage={l.stage} label={`Etapa de ${l.customerName}`} onChange={(s) => onStageChange(l.id, s)} />
                </td>
                <td className={`${TD} text-right text-[13px] whitespace-nowrap text-muted tabular-nums`}>
                  {l.appointmentDate && l.stage === "visit_scheduled" ? (
                    // Stacked (day / time slot) so long Spanish dates don't widen the column.
                    <time dateTime={l.appointmentDate.toISOString()} className="block leading-tight font-medium text-[#6D28D9]">
                      {l.appointmentDate.toLocaleDateString("es-UY", { weekday: "short", day: "numeric", month: "short" })}
                      <span className="block text-[12px] font-normal">{TIME_SLOTS.find((t) => t.id === l.appointmentSlot)?.label}</span>
                    </time>
                  ) : (
                    <time dateTime={l.createdAt.toISOString()}>{formatRelative(l.createdAt, now)}</time>
                  )}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

function SkeletonRows({ cols, rows = 6 }: { cols: number; rows?: number }) {
  return (
    <>
      {Array.from({ length: rows }, (_, r) => (
        <tr key={r}>
          {Array.from({ length: cols }, (_, c) => (
            <td key={c} className={TD}>
              <Skeleton className={c === 0 ? "h-9 w-40" : "h-4 w-16"} />
            </td>
          ))}
        </tr>
      ))}
    </>
  );
}
