"use client";

import Link from "next/link";
import { ArrowRight, BadgeCheck, Building2, ClipboardCheck, FileSearch, MapPin, Users } from "lucide-react";
import { useLocations } from "@/lib/locations";
import { useInventory } from "@/lib/useInventory";
import { isListed } from "@/lib/inventory";
import { PageShell, Panel } from "./PageShell";

export function AboutPage() {
  return (
    <PageShell
      breadcrumb={[{ name: "Inicio", href: "/" }, { name: "Sobre nosotros" }]}
      eyebrow="Sobre nosotros"
      title="Autos de lujo, comprados con confianza"
      intro="LUXORA reúne autos de lujo, deportivos y SUVs a la venta en una red de showrooms en Uruguay y Argentina. Cada auto se inspecciona antes de publicarse, para que puedas elegir con tranquilidad."
    >
      <AboutContent />
    </PageShell>
  );
}

/** Figures, showrooms and process: shared by /about and the phone section on home/catalog. */
export function AboutContent() {
  const { vehicles } = useInventory();
  const { locations } = useLocations();
  const forSale = vehicles.filter(isListed).length;
  const verified = vehicles.filter((v) => isListed(v) && v.verified).length;

  return (
    <>
      {/* Live figures from the catalog */}
      <dl className="grid grid-cols-3 gap-2 sm:gap-6 lg:gap-8">
        {[
          { label: "Autos a la venta", value: forSale },
          { label: "Verificados", value: verified },
          { label: "Showrooms", value: locations.length },
        ].map(({ label, value }) => (
          <Panel key={label} className="p-4 sm:p-6">
            <dd className="text-[30px] leading-none font-bold tracking-[-0.03em] tabular-nums sm:text-[40px]">{value}</dd>
            <dt className="mt-2 text-[13px] font-medium text-muted sm:text-[14px]">{label}</dt>
          </Panel>
        ))}
      </dl>

      <section aria-labelledby="values-title" className="mt-4 sm:mt-12">
        <h2 id="values-title" className="t-h2">Cómo trabajamos</h2>
        <ul className="mt-2 sm:mt-5 grid gap-2 sm:grid-cols-2 sm:gap-6 lg:gap-8">
          {[
            { icon: ClipboardCheck, title: "Inspección de 150 puntos", body: "Motor, transmisión, frenos, carrocería, interior y electrónica: revisamos cada auto antes de publicarlo." },
            { icon: FileSearch, title: "Historial verificado", body: "Controlamos documentación, kilometraje y titularidad para que sepas exactamente qué estás comprando." },
            { icon: Users, title: "Concesionarios y particulares", body: "Publicamos autos de concesionarios y de particulares; todos pasan por el mismo proceso de verificación." },
            { icon: Building2, title: "Red de showrooms", body: "Podés ver, probar y cerrar la compra en persona en cualquiera de nuestros showrooms." },
          ].map(({ icon: Icon, title, body }) => (
            <li key={title}>
              <Panel className="flex h-full gap-4 p-5 sm:p-6">
                <span className="grid size-11 shrink-0 place-items-center rounded-[14px] bg-ink text-white">
                  <Icon size={20} aria-hidden />
                </span>
                <div>
                  <h3 className="t-h3">{title}</h3>
                  <p className="mt-1 text-[14.5px] leading-relaxed text-muted">{body}</p>
                </div>
              </Panel>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="network-title" className="mt-4 sm:mt-12">
        <h2 id="network-title" className="t-h2">Nuestros showrooms</h2>
        <ul className="mt-2 sm:mt-5 grid gap-2 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-8">
          {locations.map((l) => {
            const count = vehicles.filter((v) => v.location === l.name && isListed(v)).length;
            return (
              <li key={l.id}>
                <Panel className="flex items-center gap-4 p-5">
                  <span className="grid size-11 shrink-0 place-items-center rounded-[14px] bg-surface text-ink">
                    <MapPin size={20} aria-hidden />
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="t-h3">{l.name}</h3>
                    <p className="text-[13.5px] text-muted tabular-nums">
                      {l.city ? `${l.city} · ` : ""}
                      {count} {count === 1 ? "auto" : "autos"} a la venta
                    </p>
                  </div>
                  <BadgeCheck size={20} fill="#007AFF" stroke="#fff" strokeWidth={2.25} aria-hidden />
                </Panel>
              </li>
            );
          })}
        </ul>
      </section>

      <div className="mt-4 flex flex-col gap-2 sm:mt-12 sm:flex-row sm:gap-3">
        <Link href="/cars" className="press flex h-12 items-center justify-center gap-2 rounded-full bg-ink px-6 text-[15px] font-semibold text-white">
          Ver el catálogo <ArrowRight size={16} aria-hidden />
        </Link>
        <Link href="/contact" className="press flex h-12 items-center justify-center rounded-full bg-surface px-6 text-[15px] font-semibold text-ink">
          Contactanos
        </Link>
      </div>
    </>
  );
}
