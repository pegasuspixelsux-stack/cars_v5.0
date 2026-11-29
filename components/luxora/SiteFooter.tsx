"use client";

import Link from "next/link";
import { BadgeCheck, Check, MapPin, ShieldCheck, Star } from "lucide-react";
import { useLocations } from "@/lib/locations";
import { countryPath } from "@/lib/countries";
import { AccountCard } from "./AccountCard";
import { CATEGORIES, type Category, type CategoryFilter, type Location } from "./data";
import { SITE_LINKS } from "./MenuDrawer";

/**
 * Storefront footer. On the homepage it receives category/location handlers
 * (buttons that filter the grid); on other pages it renders plain links.
 */
type Props = {
  category?: CategoryFilter;
  location?: Location;
  onCategory?: (c: Category) => void;
  onLocation?: (l: Location) => void;
  className?: string;
};

const PROMISES = [
  { icon: BadgeCheck, label: "Autos verificados" },
  { icon: ShieldCheck, label: "Inspección de 150 puntos" },
  { icon: Star, label: "Financiación disponible" },
];

export function SiteFooter({ category, location, onCategory, onLocation, className = "" }: Props) {
  const { locations } = useLocations();

  return (
    <footer className={`mt-2 rounded-[22px] bg-surface-2 px-5 pt-7 pb-6 sm:mt-14 sm:rounded-[28px] sm:px-8 sm:pt-9 lg:px-12 lg:pt-12 ${className}`}>
      <h2 className="sr-only">Información del sitio</h2>
      <div className="grid gap-8 sm:grid-cols-3 lg:grid-cols-[1.5fr_1fr_1fr_1fr] lg:gap-12">
        <div className="sm:col-span-3 lg:col-span-1">
          {/* Same wordmark as the top bar title */}
          <Link href="/" className="inline-flex min-h-11 items-center text-[22px] leading-[1.15] font-semibold tracking-[-0.03em] whitespace-nowrap text-ink sm:text-[26px]">
            Tu próximo auto
          </Link>
          <p className="text-[12px] font-semibold tracking-[0.16em] text-muted uppercase">Drive Luxury</p>
          <p className="mt-3 max-w-[340px] text-[14px] leading-relaxed text-muted">
            Autos de lujo, deportivos y SUVs a la venta en Uruguay y Argentina, todos inspeccionados y con historial verificado.
          </p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {PROMISES.map(({ icon: Icon, label }) => (
              <li key={label} className="flex h-9 items-center gap-1.5 rounded-full bg-white px-3 text-[13px] font-medium text-ink">
                <Icon size={15} strokeWidth={2.25} aria-hidden className="text-accent" />
                {label}
              </li>
            ))}
          </ul>
        </div>

        <FooterColumn title="LUXORA">
          {SITE_LINKS.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className={LINK}>
                {l.label}
              </Link>
            </li>
          ))}
        </FooterColumn>

        <FooterColumn title="Explorar">
          {CATEGORIES.map((c) =>
            onCategory ? (
              <FooterButton key={c} active={c === category} onClick={() => onCategory(c)}>
                {c}
              </FooterButton>
            ) : (
              <li key={c}>
                <Link href="/cars" className={LINK}>
                  {c}
                </Link>
              </li>
            ),
          )}
        </FooterColumn>

        <FooterColumn title="Países">
          {locations.map(({ id, name, country }) =>
            onLocation ? (
              <FooterButton key={id} active={name === location} onClick={() => onLocation(name)} icon>
                {name}
              </FooterButton>
            ) : (
              <li key={id}>
                <Link href={countryPath(country)} className={LINK}>
                  <MapPin size={14} strokeWidth={2.25} aria-hidden className="shrink-0" />
                  {name}
                </Link>
              </li>
            ),
          )}
        </FooterColumn>
      </div>

      {/* Account access lives here now (moved out of the top bar). */}
      <section aria-label="Cuenta" className="mt-6 sm:mt-8">
        <AccountCard />
      </section>

      <div className="mt-6 flex flex-col gap-1 border-t border-black/[0.07] pt-5 text-[12.5px] text-muted sm:flex-row sm:items-center sm:justify-between">
        <p className="tabular-nums">© 2026 LUXORA. Todos los derechos reservados.</p>
        <p>Los precios no incluyen impuestos, empadronamiento ni seguro.</p>
      </div>
    </footer>
  );
}

const LINK = "-mx-2 flex min-h-11 items-center gap-1.5 rounded-[10px] px-2 text-[14.5px] text-muted transition-colors duration-150 hover:text-ink";

function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <nav aria-label={title}>
      <h3 className="text-[13px] font-semibold tracking-[0.08em] text-ink uppercase">{title}</h3>
      <ul className="mt-2 flex flex-col">{children}</ul>
    </nav>
  );
}

function FooterButton({ active, onClick, icon, children }: { active: boolean; onClick: () => void; icon?: boolean; children: React.ReactNode }) {
  return (
    <li>
      <button
        type="button"
        onClick={onClick}
        aria-current={active ? "true" : undefined}
        className={`-mx-2 flex min-h-11 items-center gap-1.5 rounded-[10px] px-2 text-left text-[14.5px] transition-colors duration-150 hover:text-ink ${
          active ? "font-semibold text-ink" : "text-muted"
        }`}
      >
        {icon && <MapPin size={14} strokeWidth={2.25} aria-hidden className="shrink-0" />}
        {children}
        {active && <Check size={15} strokeWidth={2.5} aria-hidden className="text-accent" />}
      </button>
    </li>
  );
}
