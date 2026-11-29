import type { Metadata } from "next";
import { Suspense } from "react";
import { CarDetail, CarDetailSkeleton } from "@/components/luxora/CarDetail";
import { formatMileage, formatPrice, vehicleAlt, vehicleTitle, type Vehicle } from "@/lib/inventory";
import { getAllVehicles, getListedVehicles, getPublicVehicle } from "@/lib/serverInventory";
import { breadcrumbLd, jsonLd, pageMetadata, SITE } from "@/lib/site";
import { carLd } from "@/lib/seo";
import { countryPath, makePath } from "@/lib/countries";

/** Prerender every published car (sold ones keep a page that shows "Vendido"). */
export async function generateStaticParams() {
  return (await getAllVehicles()).filter((v) => v.published !== false).map((v) => ({ id: v.id }));
}

const trimLabel = (v: Vehicle) => (v.trim && !v.model.toLowerCase().includes(v.trim.toLowerCase()) ? v.trim : "");

function seoTitle(v: Vehicle) {
  const full = `${v.year} ${vehicleTitle(v)} ${trimLabel(v)}`.replace(/\s+/g, " ").trim();
  const withSuffix = (t: string) => `${t} en venta | ${SITE.name}`;
  // Aim for 50–60 chars: add the showroom when it fits; drop the trim, then the suffix wording, if too long.
  const withPlace = `${full} en venta en ${v.country} | ${SITE.name}`;
  if (withPlace.length <= 60) return withPlace;
  if (withSuffix(full).length <= 60) return withSuffix(full);
  const short = `${v.year} ${vehicleTitle(v)}`;
  return withSuffix(short).length <= 60 ? withSuffix(short) : `${short} | ${SITE.name}`;
}

function seoDescription(v: Vehicle) {
  const name = `${v.year} ${vehicleTitle(v)} ${trimLabel(v)}`.replace(/\s+/g, " ").trim();
  const parts = [
    `${name} ${v.status === "sold" ? "vendido" : "a la venta"} en ${v.city ? `${v.city}, ` : ""}${v.country}`,
    `${formatMileage(v.mileage)}, ${v.transmission.toLowerCase()}, ${v.fuel.toLowerCase()}`,
    `${formatPrice(v.price)}. Inspección de 150 puntos. Agendá tu visita.`,
  ];
  let d = `${parts[0]}: ${parts[1]}. ${parts[2]}`;
  // Pad short descriptions toward 140–155 chars with a true, visible-page fact.
  if (d.length < 140 && `${d} Financiación disponible.`.length <= 155) d = `${d} Financiación disponible.`;
  if (d.length > 155) d = `${parts[0]}: ${parts[1]}. ${formatPrice(v.price)}.`;
  return d.length > 155 ? `${d.slice(0, 152).replace(/\s+\S*$/, "")}…` : d;
}


export async function generateMetadata({ params }: PageProps<"/cars/[id]">): Promise<Metadata> {
  const { id } = await params;
  const v = await getPublicVehicle(id);
  if (!v) return { title: { absolute: `Auto no disponible | ${SITE.name}` }, robots: { index: false, follow: true } };
  const meta = pageMetadata({
    title: v.status === "sold" ? `${v.year} ${vehicleTitle(v)} vendido | ${SITE.name}` : seoTitle(v),
    description: seoDescription(v),
    path: `/cars/${v.id}`,
    image: v.images[0] ?? SITE.ogImage,
    imageAlt: vehicleAlt(v),
  });
  // Sold cars keep a helpful page (no 404 dead end) but drop out of the index; links stay followable.
  return v.status === "sold" ? { ...meta, robots: { index: false, follow: true } } : meta;
}

// Not async: params are awaited inside the Suspense boundary so the shell stays static.
export default function CarPage({ params }: PageProps<"/cars/[id]">) {
  return (
    <Suspense fallback={<CarDetailSkeleton />}>
      {params.then(({ id }) => (
        <CarRoute id={id} />
      ))}
    </Suspense>
  );
}

async function CarRoute({ id }: { id: string }) {
  const [vehicle, listed] = await Promise.all([getPublicVehicle(id), getListedVehicles()]);
  // Server-rendered vehicle + similar cars so content, price and specs are in the initial HTML.
  const initial = vehicle ? [vehicle, ...listed.filter((v) => v.id !== vehicle.id)] : listed;

  return (
    <>
      {vehicle && (
        <>
          <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(carLd(vehicle))} />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={jsonLd(
              breadcrumbLd([
                { name: "Inicio", path: "/" },
                { name: vehicle.country, path: countryPath(vehicle.country) },
                { name: vehicle.make, path: makePath(vehicle.country, vehicle.make) },
                { name: `${vehicle.year} ${vehicleTitle(vehicle)}`, path: `/cars/${vehicle.id}` },
              ]),
            )}
          />
        </>
      )}
      <CarDetail id={id} initialVehicles={initial} />
    </>
  );
}
