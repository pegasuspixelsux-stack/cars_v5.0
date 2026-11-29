"use client";

import Image from "next/image";
import Link from "next/link";
import { MotionConfig } from "motion/react";
import { ArrowLeft, BadgeCheck, CalendarDays, ChevronLeft, ChevronRight, MapPin, MessageCircle, ShieldCheck } from "lucide-react";
import { useRef, useState } from "react";
import { ikUrl } from "@/lib/imagekit";
import { formatMileage, formatPrice, isListed, vehicleAlt, vehicleTitle, VEHICLE_STATUS_LABEL, type Vehicle } from "@/lib/inventory";
import { countryPath, makePath } from "@/lib/countries";
import { useInventory } from "@/lib/useInventory";
import { ScheduleVisitSheet, type VisitMode } from "./ScheduleVisitSheet";
import { VehicleCard } from "./VehicleCard";
import { Breadcrumb } from "./PageShell";
import { BurgerMenu } from "./MenuDrawer";

const WHATSAPP = process.env.NEXT_PUBLIC_DEALER_WHATSAPP?.replace(/\D/g, "") ?? "";

export function CarDetail({ id, initialVehicles }: { id: string; initialVehicles?: Vehicle[] }) {
  const { vehicles, loading } = useInventory(initialVehicles);
  const [mode, setMode] = useState<VisitMode | null>(null);
  // Unpublished cars behave as unlisted on the storefront.
  const car = vehicles.find((v) => v.id === id && v.published !== false);

  if (loading) return <CarDetailSkeleton />;
  if (!car) {
    return (
      <Shell>
        <div className="flex min-h-[60dvh] flex-col items-center justify-center text-center">
          <h1 className="t-h1-detail">Este auto ya no está publicado</h1>
          <p className="mt-1 text-[14.5px] text-muted">Puede que ya se haya vendido. Mirá nuestros otros autos a la venta.</p>
          <Link href="/cars" className="press mt-5 flex h-11 items-center rounded-full bg-ink px-5 text-[14px] font-semibold text-white">
            Ver autos
          </Link>
        </div>
      </Shell>
    );
  }

  const sold = car.status === "sold";
  const similar = similarTo(car, vehicles);

  return (
    <MotionConfig reducedMotion="user">
      <Shell>
        <Breadcrumb
          items={[
            { name: "Inicio", href: "/" },
            { name: car.country, href: countryPath(car.country) },
            { name: car.make, href: makePath(car.country, car.make) },
            { name: `${car.year} ${vehicleTitle(car)}` },
          ]}
        />

        {/* Sold: no dead end — explain, offer similar cars and a "similar model" visit */}
        {sold && <SoldNotice car={car} similar={similar} onSimilarVisit={() => setMode("similar")} />}

        {/*
          One sale header (single <h1>): below the gallery on phones/tablets,
          moved into the sticky sidebar card on desktop via CSS grid placement.
        */}
        <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-x-10">
          <div className="min-w-0 lg:col-start-1 lg:row-start-1">
            <Gallery car={car} />
          </div>

          <div className="mt-2 sm:mt-5 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mt-0">
            <div className="lg:sticky lg:top-24 lg:rounded-[24px] lg:border lg:border-black/[0.06] lg:bg-white lg:p-6 lg:shadow-[0_10px_30px_-18px_rgba(0,0,0,0.25)]">
              <SaleHeader car={car} />
              <div className="mt-6 hidden flex-col gap-2.5 lg:flex">
                <Actions car={car} sold={sold} onOpen={setMode} />
              </div>
              <ul className="mt-6 hidden flex-col gap-2.5 border-t border-black/[0.06] pt-5 text-[13.5px] text-muted lg:flex">
                <li className="flex items-center gap-2"><ShieldCheck size={16} aria-hidden className="text-accent" /> Inspección de 150 puntos e historial verificado</li>
                <li className="flex items-center gap-2"><CalendarDays size={16} aria-hidden className="text-accent" /> Showroom abierto de lunes a sábado, 10:00–19:00</li>
                <li className="flex items-center gap-2"><MapPin size={16} aria-hidden className="text-accent" /> {car.location}</li>
              </ul>
            </div>
          </div>

          <div className="min-w-0 lg:col-start-1 lg:row-start-2">
            <Specs car={car} />

            <section aria-labelledby="about-title" className="mt-4 sm:mt-8">
              <h2 id="about-title" className="t-h2">Sobre este auto</h2>
              <p className="mt-2 max-w-[640px] text-[15px] leading-relaxed text-muted">
                Este {vehicleTitle(car)} {car.trim} {car.year} tiene {formatMileage(car.mileage)} y pasó nuestra inspección de 150
                puntos. Color exterior {car.exteriorColor}, interior {car.interiorColor}. Visitá nuestro showroom en {car.location} para
                verlo en persona y hacer una prueba de manejo.
              </p>
            </section>

            {similar.length > 0 && (
              <section aria-labelledby="similar-title" className="mt-4 sm:mt-10">
                <h2 id="similar-title" className="t-h2">También te puede interesar</h2>
                <ul className="mt-2 grid grid-cols-2 gap-x-2 gap-y-2 sm:mt-4 sm:gap-x-6 sm:gap-y-5 lg:gap-x-8">
                  {similar.map((v) => (
                    <li key={v.id} className="min-w-0">
                      <VehicleCard car={v} />
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        </div>

        {/* Mobile sticky action bar */}
        <div className="fixed inset-x-0 bottom-0 z-30 border-t border-black/[0.06] bg-white/90 px-2 pt-2 pb-[calc(env(safe-area-inset-bottom)+8px)] backdrop-blur-xl sm:px-6 sm:pt-3 lg:hidden">
          <div className="mx-auto flex max-w-[1200px] items-center gap-4">
            <p className="shrink-0">
              <span className="block text-[20px] leading-none font-bold tracking-[-0.02em] tabular-nums">{formatPrice(car.price)}</span>
              <span className="mt-1 block text-[12px] text-muted">{VEHICLE_STATUS_LABEL[car.status]}</span>
            </p>
            <button
              type="button"
              onClick={() => setMode(sold ? "similar" : "visit")}
              className="press h-[52px] flex-1 rounded-[16px] bg-ink text-[16px] font-semibold text-white disabled:bg-[#C7C7CC]"
            >
              {sold ? "Agendar visita por un similar" : "Agendar visita"}
            </button>
          </div>
        </div>

        <ScheduleVisitSheet car={car} mode={mode} onClose={() => setMode(null)} />
      </Shell>
    </MotionConfig>
  );
}

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-dvh bg-white">
      <header className="sticky top-0 z-40 border-b border-black/[0.06] bg-white/85 backdrop-blur-[12px]">
        <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-2 sm:px-6 lg:px-8">
          <Link href="/cars" className="press -ml-1 flex h-11 items-center gap-1.5 rounded-full px-3 text-[14.5px] font-medium hover:bg-surface">
            <ArrowLeft size={18} aria-hidden /> Autos a la venta
          </Link>
          <div className="flex items-center gap-1">
            <Link href="/" aria-label="LUXORA, inicio" className="hidden h-11 items-center px-2 text-[17px] font-extrabold tracking-[0.08em] sm:flex">LUXORA</Link>
            <BurgerMenu />
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-[1200px] px-2 pt-2 pb-[calc(env(safe-area-inset-bottom)+120px)] sm:px-6 sm:pt-6 lg:px-8 lg:pb-16">{children}</main>
    </div>
  );
}

/** Trim, unless the model name already includes it (e.g. "911 GT3" + "GT3"). */
function displayTrim(car: Vehicle) {
  return car.trim && !car.model.toLowerCase().includes(car.trim.toLowerCase()) ? car.trim : "";
}

function SaleHeader({ car }: { car: Vehicle }) {
  const tone =
    car.status === "available" ? "bg-[#2563EB]/10 text-[#1D4ED8]" : car.status === "reserved" ? "bg-[#D98C0F]/12 text-[#9A5F00]" : "bg-[#16A34A]/10 text-[#15803D]";
  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        <span className={`inline-flex h-6 items-center gap-1.5 rounded-full px-2.5 text-[12px] font-semibold ${tone}`}>
          <span aria-hidden className="size-1.5 rounded-full bg-current" />
          {VEHICLE_STATUS_LABEL[car.status]}
        </span>
        {car.verified && (
          <span className="inline-flex h-6 items-center gap-1 rounded-full bg-accent/10 pr-2.5 pl-1.5 text-[12px] font-semibold text-accent">
            <BadgeCheck size={15} fill="#007AFF" stroke="#fff" strokeWidth={2.25} aria-hidden /> Verificado
          </span>
        )}
      </div>
      {/* h1 = "{Year} {Make} {Model} {Trim}" (trim omitted when the model already contains it) */}
      <h1 className="t-h1-detail mt-2 sm:mt-3">
        <span className="block text-[13.5px] font-medium tracking-normal text-muted tabular-nums">
          {car.year} {car.make}
        </span>
        <span className="sr-only"> </span>
        {car.model}
        {displayTrim(car) && <span className="font-semibold text-muted"> {displayTrim(car)}</span>}
      </h1>
      <p className="mt-2 text-[30px] leading-none font-bold sm:mt-3 tracking-[-0.02em] tabular-nums">{formatPrice(car.price)}</p>
      <p className="mt-1.5 text-[13px] text-muted">Precio de venta · sin impuestos ni empadronamiento</p>
    </div>
  );
}

function Actions({ car, sold, onOpen }: { car: Vehicle; sold: boolean; onOpen: (m: VisitMode) => void }) {
  const waText = encodeURIComponent(`Hola, me interesa el ${vehicleTitle(car)} ${car.year} (${car.stockNumber}).`);
  return (
    <>
      <button
        type="button"
        onClick={() => onOpen(sold ? "similar" : "visit")}
        className="press h-[52px] rounded-[16px] bg-ink text-[16px] font-semibold text-white disabled:bg-[#C7C7CC]"
      >
        {sold ? "Agendar visita por un modelo similar" : "Agendar visita"}
      </button>
      {!sold && (
        <button type="button" onClick={() => onOpen("inquiry")} className="press h-12 rounded-[16px] bg-surface text-[15px] font-semibold text-ink">
          Consultar por este auto
        </button>
      )}
      {!sold && WHATSAPP && (
        <a
          href={`https://wa.me/${WHATSAPP}?text=${waText}`}
          target="_blank"
          rel="noopener noreferrer"
          className="press flex h-12 items-center justify-center gap-2 rounded-[16px] text-[15px] font-semibold text-[#128C7E] hover:bg-[#25D366]/10"
        >
          <MessageCircle size={18} aria-hidden /> Escribinos por WhatsApp
        </a>
      )}
    </>
  );
}

function Specs({ car }: { car: Vehicle }) {
  const rows: [string, string][] = [
    ["Kilometraje", formatMileage(car.mileage)],
    ["Año", String(car.year)],
    ["Motor", car.engine],
    ["Potencia", car.horsepower ? `${car.horsepower} HP` : "—"],
    ["Transmisión", car.transmission],
    ["Tracción", car.drivetrain],
    ["Combustible", car.fuel],
    ["Exterior", car.exteriorColor],
    ["Interior", car.interiorColor],
    ["VIN", car.vin || "—"],
    ["N.º de stock", car.stockNumber],
    ["Ubicación", car.location],
  ];
  return (
    <section aria-labelledby="specs-title" className="mt-4 sm:mt-8">
      <h2 id="specs-title" className="t-h2">Ficha técnica</h2>
      <dl className="mt-2 grid grid-cols-2 sm:mt-3 overflow-hidden rounded-[18px] border border-black/[0.06] sm:grid-cols-3">
        {rows.map(([label, value]) => (
          <div key={label} className="-mt-px -ml-px border-t border-l border-black/[0.06] px-4 py-3">
            <dt className="text-[12px] font-medium text-muted">{label}</dt>
            <dd className={`mt-0.5 truncate text-[14.5px] font-semibold tabular-nums ${label === "VIN" ? "font-mono text-[13px] tracking-tight" : ""}`} title={value}>
              {value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function Gallery({ car }: { car: Vehicle }) {
  const images = car.images.length ? car.images : [""];
  const scroller = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  function go(i: number) {
    const el = scroller.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: i * el.clientWidth, behavior: reduce ? "auto" : "smooth" });
  }

  return (
    <section aria-label="Fotos" aria-roledescription="carrusel">
      <div className="relative overflow-hidden rounded-[22px] bg-surface">
        <div
          ref={scroller}
          onScroll={(e) => setIndex(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
          className="no-scrollbar flex aspect-[4/3] snap-x snap-mandatory overflow-x-auto sm:aspect-[16/10]"
        >
          {images.map((src, i) => (
            <div key={`${src}-${i}`} className="relative h-full w-full shrink-0 snap-center" aria-roledescription="diapositiva" aria-label={`${i + 1} de ${images.length}`}>
              {src.startsWith("/") ? (
                <Image src={src} alt={vehicleAlt(car, i + 1)} fill preload={i === 0} sizes="(max-width: 1023px) 100vw, 780px" className="object-cover" />
              ) : src ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={ikUrl(src, { w: 1600, h: 1000, fo: "auto" })} alt={vehicleAlt(car, i + 1)} width={1600} height={1000} loading={i === 0 ? "eager" : "lazy"} fetchPriority={i === 0 ? "high" : "auto"} className="size-full object-cover" />
              ) : null}
            </div>
          ))}
        </div>
        <span aria-hidden className="pointer-events-none absolute inset-0 rounded-[22px] ring-1 ring-black/[0.05] ring-inset" />

        {images.length > 1 && (
          <>
            <button type="button" onClick={() => go(Math.max(0, index - 1))} disabled={index === 0} aria-label="Foto anterior" className="press absolute top-1/2 left-2 hidden size-11 -translate-y-1/2 place-items-center rounded-full bg-white/90 shadow disabled:opacity-0 sm:grid">
              <ChevronLeft size={20} aria-hidden />
            </button>
            <button type="button" onClick={() => go(Math.min(images.length - 1, index + 1))} disabled={index === images.length - 1} aria-label="Foto siguiente" className="press absolute top-1/2 right-2 hidden size-11 -translate-y-1/2 place-items-center rounded-full bg-white/90 shadow disabled:opacity-0 sm:grid">
              <ChevronRight size={20} aria-hidden />
            </button>
            <span className="absolute right-3 bottom-3 rounded-full bg-black/60 px-2 py-1 text-[11.5px] font-semibold text-white tabular-nums backdrop-blur-md">
              {index + 1} / {images.length}
            </span>
          </>
        )}
      </div>

      {images.length > 1 && (
        <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto" role="tablist" aria-label="Elegir foto">
          {images.map((src, i) => (
            <button
              key={`${src}-${i}`}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`Foto ${i + 1}`}
              onClick={() => go(i)}
              className={`relative h-14 w-[76px] shrink-0 overflow-hidden rounded-[10px] transition-opacity duration-150 ${i === index ? "ring-2 ring-ink" : "opacity-60 hover:opacity-100"}`}
            >
              {src.startsWith("/") ? (
                <Image src={src} alt="" fill sizes="76px" className="object-cover" />
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={ikUrl(src, { w: 152, h: 112, fo: "auto" })} alt="" className="size-full object-cover" />
              )}
            </button>
          ))}
        </div>
      )}
    </section>
  );
}

export function CarDetailSkeleton() {
  return (
    <div className="min-h-dvh bg-white">
      <div className="h-16 border-b border-black/[0.06]" />
      <div className="mx-auto max-w-[1200px] px-2 pt-2 sm:px-6 lg:px-8">
        <div className="aspect-[4/3] animate-pulse rounded-[22px] bg-surface motion-reduce:animate-none sm:aspect-[16/10] lg:w-[calc(100%-420px)]" />
        <div className="mt-5 h-8 w-2/3 animate-pulse rounded-[8px] bg-surface motion-reduce:animate-none" />
        <div className="mt-3 h-8 w-1/3 animate-pulse rounded-[8px] bg-surface motion-reduce:animate-none" />
      </div>
    </div>
  );
}

/** Similar listed cars: same make in the same country, then same category in the country, then same make elsewhere. */
function similarTo(car: Vehicle, vehicles: Vehicle[]) {
  const pool = vehicles.filter((v) => v.id !== car.id && isListed(v));
  const ranked = [
    ...pool.filter((v) => v.make === car.make && v.country === car.country),
    ...pool.filter((v) => v.category === car.category && v.country === car.country),
    ...pool.filter((v) => v.make === car.make),
    ...pool.filter((v) => v.category === car.category),
  ];
  return [...new Map(ranked.map((v) => [v.id, v])).values()].slice(0, 4);
}

function SoldNotice({ car, similar, onSimilarVisit }: { car: Vehicle; similar: Vehicle[]; onSimilarVisit: () => void }) {
  return (
    <section aria-labelledby="sold-title" className="mb-4 rounded-[22px] border border-black/[0.06] bg-surface-2 p-4 sm:mb-8 sm:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="inline-flex h-6 items-center gap-1.5 rounded-full bg-[#16A34A]/10 px-2.5 text-[12px] font-semibold text-[#15803D]">
            <span aria-hidden className="size-1.5 rounded-full bg-current" /> Vendido
          </p>
          <h2 id="sold-title" className="t-h2 mt-2">
            Vehículo vendido
          </h2>
          <p className="t-lead mt-1">
            Este {vehicleTitle(car)} ya tiene dueño. Te mostramos unidades similares disponibles en {car.country}, o agendá una visita y te
            ayudamos a encontrar uno igual.
          </p>
        </div>
        <button
          type="button"
          onClick={onSimilarVisit}
          className="press flex h-12 shrink-0 items-center justify-center rounded-[14px] bg-ink px-5 text-[15px] font-semibold text-white"
        >
          Agendar visita por un modelo similar
        </button>
      </div>
      {similar.length > 0 && (
        <ul className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-6">
          {similar.map((v) => (
            <li key={v.id} className="min-w-0">
              <VehicleCard car={v} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
