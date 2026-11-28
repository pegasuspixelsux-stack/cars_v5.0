"use client";

import Link from "next/link";
import { AlertTriangle, ArrowRight, BadgeDollarSign, Car, CircleCheck, Database, Loader2, Users, type LucideIcon } from "lucide-react";
import { useMemo, useState, type ReactNode } from "react";
import { DonutChart } from "./DonutChart";
import { computeMetrics, formatCount, formatPct } from "./data";
import { useDealer } from "./DealerProvider";
import { LeadsTable, VehiclesTable } from "./tables";
import { Card, CardHeader, Skeleton } from "./ui";

export function Overview() {
  const { vehicles, leads, now, state, error, source, setLeadStage } = useDealer();
  const m = useMemo(() => computeMetrics(vehicles, leads, now), [vehicles, leads, now]);
  const loading = state === "loading";

  if (state === "error") return <ErrorState message={error} />;
  if (state === "ready" && source === "firestore" && vehicles.length === 0 && leads.length === 0) return <EmptyState />;

  return (
    <div className="flex flex-col gap-4">
      {/* A — KPIs */}
      <h2 className="sr-only">Indicadores</h2>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Kpi loading={loading} label="Autos en stock" value={m.total} unit="vehículos" icon={Car} tint="ink" context={`+${m.addedThisWeek} esta semana`} />
        <Kpi loading={loading} label="Disponibles para la venta" value={m.forSale} unit="autos" icon={CircleCheck} tint="blue" context={`${m.reserved} reservados · ${formatPct(m.forSalePct)} del stock`} />
        <Kpi loading={loading} label="Autos vendidos" value={m.sold} unit="unidades" icon={BadgeDollarSign} tint="green" context={`${formatPct(m.soldPct)} vendido`} />
        <Kpi loading={loading} label="Consultas activas" value={m.activeLeads} unit="en el embudo" icon={Users} tint="amber" context={`${m.newToday} nuevas hoy · ${m.upcomingVisits} visitas agendadas`} />
      </div>

      {/* B — Charts */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader id="chart-status" title="Disponibles vs. vendidos" />
          {loading ? (
            <ChartSkeleton />
          ) : (
            <DonutChart
              totalLabel="Autos en total"
              summary={`${m.available} disponibles, ${m.reserved} reservados y ${m.sold} vendidos de ${m.total} autos.`}
              segments={[
                { key: "available", label: "Disponible", value: m.available, color: "#2563EB", detail: "Publicados a la venta" },
                { key: "reserved", label: "Reservado", value: m.reserved, color: "#D98C0F", detail: "Con seña o reserva" },
                { key: "sold", label: "Vendido", value: m.sold, color: "#16A34A", detail: "Ventas cerradas" },
              ]}
            />
          )}
        </Card>
        <Card>
          <CardHeader id="chart-stages" title="Consultas por etapa" action={<ViewAll href="/dashboard/leads" label="Abrir embudo de ventas" />} />
          {loading ? (
            <ChartSkeleton />
          ) : (
            <DonutChart
              totalLabel="Consultas en total"
              summary={m.byStage.map((s) => `Paso ${s.step} ${s.label}: ${s.count}`).join(". ")}
              segments={m.byStage.map((s) => ({
                key: String(s.step),
                label: `${s.step}. ${s.label}`,
                value: s.count,
                color: s.color,
              }))}
            />
          )}
        </Card>
      </div>

      {/* C — Tables */}
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        <Card className="min-w-0 pb-2">
          <CardHeader id="latest-cars" title="Últimos autos a la venta" action={<ViewAll href="/dashboard/inventory" label="Ver todos los autos" />} />
          <VehiclesTable caption="Los 10 autos agregados más recientemente" vehicles={vehicles.slice(0, 10)} now={now} loading={loading} />
        </Card>
        <Card className="min-w-0 pb-2">
          <CardHeader id="latest-leads" title="Últimas consultas" action={<ViewAll href="/dashboard/leads" label="Ver todas las consultas" />} />
          <LeadsTable caption="Las 10 consultas más recientes" leads={leads.slice(0, 10)} now={now} loading={loading} onStageChange={(id, s) => void setLeadStage(id, s)} />
        </Card>
      </div>
    </div>
  );
}

const TINTS = {
  ink: "bg-black/[0.05] text-ink",
  blue: "bg-[#2563EB]/10 text-[#2563EB]",
  green: "bg-[#16A34A]/10 text-[#16A34A]",
  amber: "bg-[#D98C0F]/12 text-[#B87400]",
} as const;

function Kpi({
  label,
  value,
  unit,
  icon: Icon,
  tint,
  context,
  loading,
}: {
  label: string;
  value: number;
  unit: string;
  icon: LucideIcon;
  tint: keyof typeof TINTS;
  context: string;
  loading: boolean;
}) {
  return (
    <Card className="p-5">
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-[13.5px] font-medium text-muted">{label}</h3>
        <span className={`grid size-10 shrink-0 place-items-center rounded-[12px] ${TINTS[tint]}`}>
          <Icon size={19} strokeWidth={2.1} aria-hidden />
        </span>
      </div>
      {loading ? (
        <Skeleton className="mt-2 h-9 w-20" />
      ) : (
        <p className="mt-1 flex items-baseline gap-2">
          <span className="text-[34px] leading-none font-bold tracking-[-0.03em] text-ink tabular-nums">{formatCount(value)}</span>
          <span className="text-[13px] text-muted">{unit}</span>
        </p>
      )}
      <p className={`mt-4 inline-flex h-6 items-center rounded-full px-2.5 text-[12px] font-semibold tabular-nums ${TINTS[tint]}`}>
        {loading ? "—" : context}
      </p>
    </Card>
  );
}

function ViewAll({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      aria-label={label}
      className="press -mr-2 flex h-11 items-center gap-1 rounded-[10px] px-2 text-[13.5px] font-semibold text-[#2563EB] hover:bg-[#2563EB]/[0.06]"
    >
      Ver todo
      <ArrowRight size={15} strokeWidth={2.25} aria-hidden />
    </Link>
  );
}

function ChartSkeleton() {
  return (
    <div className="flex flex-col items-center gap-6 px-5 pt-2 pb-5 sm:flex-row">
      <Skeleton className="size-[188px] rounded-full" />
      <div className="flex w-full flex-col gap-3">
        <Skeleton className="h-5 w-full" />
        <Skeleton className="h-5 w-4/5" />
      </div>
    </div>
  );
}

function StateCard({ icon: Icon, title, children }: { icon: LucideIcon; title: string; children: ReactNode }) {
  return (
    <Card className="mx-auto flex max-w-lg flex-col items-center px-6 py-12 text-center">
      <span className="grid size-12 place-items-center rounded-full bg-surface text-ink">
        <Icon size={22} aria-hidden />
      </span>
      <h2 className="t-h2 mt-4">{title}</h2>
      {children}
    </Card>
  );
}

function ErrorState({ message }: { message: string | null }) {
  return (
    <StateCard icon={AlertTriangle} title="No se pudieron cargar los datos del panel">
      <p className="mt-1 text-[14px] text-muted">{message ?? "Revisá tu conexión y las reglas de Firestore."}</p>
      <button type="button" onClick={() => location.reload()} className="press mt-5 h-11 rounded-full bg-ink px-5 text-[14px] font-semibold text-white">
        Reintentar
      </button>
    </StateCard>
  );
}

export function EmptyState() {
  const { seedSampleData } = useDealer();
  const [status, setStatus] = useState<"idle" | "busy" | "error">("idle");
  return (
    <StateCard icon={Database} title="Todavía no hay autos ni consultas">
      <p className="mt-1 max-w-sm text-[14px] text-muted">
        Las colecciones <code className="text-ink">vehicles</code> y <code className="text-ink">leads</code> de Firestore están vacías.
        Cargá datos de ejemplo para explorar el panel: solo se escriben en colecciones vacías.
      </p>
      <button
        type="button"
        disabled={status === "busy"}
        onClick={async () => {
          setStatus("busy");
          try {
            await seedSampleData();
            setStatus("idle");
          } catch {
            setStatus("error");
          }
        }}
        className="press mt-5 flex h-11 items-center gap-2 rounded-full bg-ink px-5 text-[14px] font-semibold text-white disabled:opacity-70"
      >
        {status === "busy" && <Loader2 size={16} className="animate-spin" aria-hidden />}
        Cargar datos de ejemplo
      </button>
      {status === "error" && <p role="alert" className="mt-3 text-[13px] text-[#D70015]">No se pudieron cargar los datos. Revisá las reglas de Firestore.</p>}
    </StateCard>
  );
}
