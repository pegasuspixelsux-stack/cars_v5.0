"use client";

import Link from "next/link";
import { ArrowRight, BadgeCheck, CarFront, FileCheck2, Handshake } from "lucide-react";
import { useId, useMemo, useState } from "react";
import { formatPrice } from "@/lib/inventory";
import { PageShell, Panel } from "./PageShell";

const TERMS = [12, 24, 36, 48, 60];

/** Standard amortised monthly payment. */
function monthlyPayment(principal: number, annualRatePct: number, months: number) {
  if (principal <= 0 || months <= 0) return 0;
  const r = annualRatePct / 100 / 12;
  if (r === 0) return principal / months;
  return (principal * r) / (1 - Math.pow(1 + r, -months));
}

const usd = (n: number) => formatPrice(Math.round(n));

export function FinancingPage() {
  return (
    <PageShell
      breadcrumb={[{ name: "Inicio", href: "/" }, { name: "Financiación" }]}
      eyebrow="Financiación"
      title="Tu próximo auto, en cuotas"
      intro="Calculá una cuota estimada, entregá tu auto actual como parte de pago y coordiná la financiación con nuestro equipo en el showroom."
    >
      <FinancingContent />
    </PageShell>
  );
}

/** Calculator + "Cómo funciona": shared by /financing and the phone section on home/catalog. */
export function FinancingContent() {
  const ids = { price: useId(), down: useId(), rate: useId(), trade: useId() };
  const [price, setPrice] = useState(95000);
  const [downPct, setDownPct] = useState(30);
  const [tradeIn, setTradeIn] = useState(0);
  const [months, setMonths] = useState(36);
  const [rate, setRate] = useState(9.9);

  const { down, financed, payment, total } = useMemo(() => {
    const down = Math.round((price * downPct) / 100);
    const financed = Math.max(0, price - down - tradeIn);
    const payment = monthlyPayment(financed, rate, months);
    return { down, financed, payment, total: payment * months };
  }, [price, downPct, tradeIn, months, rate]);

  const field = "h-12 w-full rounded-[14px] bg-surface px-4 text-[16px] text-ink tabular-nums outline-none focus:shadow-[0_0_0_2px_rgba(0,122,255,0.45)]";

  return (
    <>
      <div className="grid gap-2 sm:gap-6 lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-8">
        {/* Estimator */}
        <Panel className="p-5 sm:p-7">
          <h2 className="t-h2">Calculadora de cuotas</h2>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <label htmlFor={ids.price} className="flex flex-col gap-1.5 text-[13.5px] font-semibold">
              Precio del auto (US$)
              <input id={ids.price} type="number" inputMode="numeric" min={0} step={500} value={price} onChange={(e) => setPrice(Math.max(0, Number(e.target.value)))} className={field} />
            </label>
            <label htmlFor={ids.trade} className="flex flex-col gap-1.5 text-[13.5px] font-semibold">
              Tu auto como parte de pago (US$)
              <input id={ids.trade} type="number" inputMode="numeric" min={0} step={500} value={tradeIn} onChange={(e) => setTradeIn(Math.max(0, Number(e.target.value)))} className={field} />
            </label>

            <div className="sm:col-span-2">
              <div className="flex items-baseline justify-between">
                <label htmlFor={ids.down} className="text-[13.5px] font-semibold">Entrega inicial</label>
                <output htmlFor={ids.down} className="text-[14px] font-medium text-muted tabular-nums">
                  {downPct} % · {usd(down)}
                </output>
              </div>
              <input
                id={ids.down}
                type="range"
                min={10}
                max={70}
                step={5}
                value={downPct}
                onChange={(e) => setDownPct(Number(e.target.value))}
                aria-valuetext={`${downPct} por ciento, ${usd(down)}`}
                className="mt-2 h-11 w-full cursor-pointer accent-ink"
              />
            </div>

            <fieldset className="sm:col-span-2">
              <legend className="mb-2 text-[13.5px] font-semibold">Plazo</legend>
              <div role="radiogroup" aria-label="Plazo en meses" className="grid grid-cols-5 gap-1 rounded-[14px] bg-surface p-1">
                {TERMS.map((t) => (
                  <button
                    key={t}
                    type="button"
                    role="radio"
                    aria-checked={months === t}
                    onClick={() => setMonths(t)}
                    className={`h-11 rounded-[10px] text-[14px] font-semibold tabular-nums transition-colors duration-150 ${
                      months === t ? "bg-white text-ink shadow-[0_1px_3px_rgba(0,0,0,0.12)]" : "text-muted hover:text-ink"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
              <p className="mt-1.5 text-[12.5px] text-muted">Meses</p>
            </fieldset>

            <label htmlFor={ids.rate} className="flex flex-col gap-1.5 text-[13.5px] font-semibold sm:col-span-2 sm:max-w-[240px]">
              Tasa anual referencial (%)
              <input id={ids.rate} type="number" inputMode="decimal" min={0} max={60} step={0.1} value={rate} onChange={(e) => setRate(Math.max(0, Number(e.target.value)))} className={field} />
            </label>
          </div>
        </Panel>

        {/* Result */}
        <div className="flex flex-col gap-2 sm:gap-4">
          <Panel className="p-5 sm:p-7 lg:sticky lg:top-24">
            <p className="text-[13.5px] font-medium text-muted">Cuota mensual estimada</p>
            <p aria-live="polite" className="mt-1 text-[40px] leading-none font-bold tracking-[-0.03em] text-ink tabular-nums">
              {usd(payment)}
            </p>
            <p className="mt-1 text-[13px] text-muted tabular-nums">{months} cuotas</p>
            <dl className="mt-5 grid gap-2.5 border-t border-black/[0.06] pt-4 text-[14px]">
              <Row label="Precio del auto" value={usd(price)} />
              <Row label="Entrega inicial" value={`− ${usd(down)}`} />
              {tradeIn > 0 && <Row label="Parte de pago" value={`− ${usd(tradeIn)}`} />}
              <Row label="Monto a financiar" value={usd(financed)} strong />
              <Row label="Total en cuotas" value={usd(total)} />
            </dl>
            <Link
              href="/contact"
              className="press mt-6 flex h-[52px] items-center justify-center gap-2 rounded-[16px] bg-ink text-[16px] font-semibold text-white"
            >
              Consultar financiación <ArrowRight size={17} aria-hidden />
            </Link>
            <p className="mt-3 text-[12px] leading-snug text-muted">
              Cálculo orientativo con amortización francesa. No constituye una oferta de crédito; la tasa, el plazo y la aprobación
              dependen de la entidad financiera.
            </p>
          </Panel>
        </div>
      </div>

      <section aria-labelledby="how-title" className="mt-4 sm:mt-12">
        <h2 id="how-title" className="t-h2">Cómo funciona</h2>
        <ol className="mt-2 sm:mt-5 grid gap-2 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4 lg:gap-8">
          {[
            { icon: CarFront, title: "Elegí tu auto", body: "Encontrá el auto en el catálogo y agendá una visita para verlo y probarlo." },
            { icon: Handshake, title: "Tasamos tu usado", body: "Si entregás tu auto, lo inspeccionamos en el showroom y te damos una oferta." },
            { icon: FileCheck2, title: "Armamos el plan", body: "Definimos entrega, plazo y cuota con la entidad financiera que mejor te convenga." },
            { icon: BadgeCheck, title: "Te lo llevás", body: "Firmás, hacemos el empadronamiento y te entregamos el auto listo para manejar." },
          ].map(({ icon: Icon, title, body }, i) => (
            <li key={title}>
              <Panel className="h-full p-5">
                <span className="grid size-10 place-items-center rounded-[12px] bg-surface text-ink">
                  <Icon size={19} aria-hidden />
                </span>
                <p className="mt-4 text-[12px] font-semibold text-muted tabular-nums">Paso {i + 1}</p>
                <h3 className="t-h3 mt-0.5">{title}</h3>
                <p className="mt-1 text-[14px] leading-relaxed text-muted">{body}</p>
              </Panel>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}

function Row({ label, value, strong }: { label: string; value: string; strong?: boolean }) {
  return (
    <div className="flex items-baseline justify-between gap-4">
      <dt className="text-muted">{label}</dt>
      <dd className={`tabular-nums ${strong ? "font-semibold text-ink" : "text-ink"}`}>{value}</dd>
    </div>
  );
}
