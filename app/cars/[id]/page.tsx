import type { Metadata } from "next";
import { Suspense } from "react";
import { CarDetail, CarDetailSkeleton } from "@/components/luxora/CarDetail";
import { SAMPLE_VEHICLES, formatPrice, vehicleTitle } from "@/lib/inventory";

export function generateStaticParams() {
  return SAMPLE_VEHICLES.map((v) => ({ id: v.id }));
}

export async function generateMetadata({ params }: PageProps<"/cars/[id]">): Promise<Metadata> {
  const { id } = await params;
  const v = SAMPLE_VEHICLES.find((x) => x.id === id);
  if (!v) return { title: "Auto a la venta — LUXORA" };
  return {
    title: `${v.year} ${vehicleTitle(v)} — ${formatPrice(v.price)} | LUXORA`,
    description: `${vehicleTitle(v)} ${v.trim} ${v.year} a la venta en ${v.location}. Agendá una visita para verlo en persona.`,
  };
}

// Not async: params are awaited inside the Suspense boundary so the shell stays static.
export default function CarPage({ params }: PageProps<"/cars/[id]">) {
  return (
    <Suspense fallback={<CarDetailSkeleton />}>
      {params.then(({ id }) => (
        <CarDetail id={id} />
      ))}
    </Suspense>
  );
}
