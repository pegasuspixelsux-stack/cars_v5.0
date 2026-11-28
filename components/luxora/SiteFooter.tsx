"use client";

import Link from "next/link";
import { ArrowRight, BadgeCheck, Check, MapPin, ShieldCheck, Star } from "lucide-react";
import { CATEGORIES, type Category, type CategoryFilter, type Location } from "./data";

type Props = {
  locations: string[];
  category: CategoryFilter;
  location: Location;
  onCategory: (c: Category) => void;
  onLocation: (l: Location) => void;
};

const PROMISES = [
  { icon: BadgeCheck, label: "Autos verificados" },
  { icon: ShieldCheck, label: "Inspección de 150 puntos" },
  { icon: Star, label: "Financiación disponible" },
];

export function SiteFooter({ locations, category, location, onCategory, onLocation }: Props) {
  return (
    <footer className="mt-10 rounded-[22px] bg-surface-2 px-5 pt-7 pb-6 sm:mt-14 sm:rounded-[28px] sm:px-8 sm:pt-9 lg:px-12 lg:pt-12">
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:gap-12">
        <div className="sm:col-span-2 lg:col-span-1">
          <p className="text-[20px] font-extrabold tracking-[0.08em] text-ink">LUXORA</p>
          <p className="mt-0.5 text-[12px] font-semibold tracking-[0.16em] text-muted uppercase">Drive Luxury</p>
          <p className="mt-3 max-w-[340px] text-[14px] leading-relaxed text-muted">
            Autos de lujo, deportivos y SUVs a la venta en Uruguay y Argentina, todos inspeccionados y con historial verificado.
          </p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {PROMISES.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="flex h-9 items-center gap-1.5 rounded-full bg-white px-3 text-[13px] font-medium text-ink"
              >
                <Icon size={15} strokeWidth={2.25} aria-hidden className="text-accent" />
                {label}
              </li>
            ))}
          </ul>
        </div>

        <FooterColumn title="Explorar">
          {CATEGORIES.map((c) => (
            <FooterLink key={c} active={c === category} onClick={() => onCategory(c)}>
              {c}
            </FooterLink>
          ))}
        </FooterColumn>

        <FooterColumn title="Ubicaciones">
          {locations.map((l) => (
            <FooterLink key={l} active={l === location} onClick={() => onLocation(l)} icon>
              {l}
            </FooterLink>
          ))}
        </FooterColumn>

        <FooterColumn title="Cuenta">
          <li>
            <Link
              href="/login"
              className="press mt-1 inline-flex h-11 items-center gap-1.5 rounded-full bg-ink pr-4 pl-5 text-[14px] font-semibold text-white"
            >
              Iniciar sesión
              <ArrowRight size={15} strokeWidth={2.5} aria-hidden />
            </Link>
          </li>
          <li className="mt-2 text-[13.5px] leading-snug text-muted">Panel del concesionario y consultas.</li>
        </FooterColumn>
      </div>

      <div className="mt-8 flex flex-col gap-1 border-t border-black/[0.07] pt-5 text-[12.5px] text-muted sm:flex-row sm:items-center sm:justify-between">
        <p className="tabular-nums">© 2026 LUXORA. Todos los derechos reservados.</p>
        <p>Los precios no incluyen impuestos, empadronamiento ni seguro.</p>
      </div>
    </footer>
  );
}

function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <nav aria-label={title}>
      <h2 className="text-[13px] font-semibold tracking-[0.08em] text-ink uppercase">{title}</h2>
      <ul className="mt-2 flex flex-col">{children}</ul>
    </nav>
  );
}

function FooterLink({
  active,
  onClick,
  icon,
  children,
}: {
  active: boolean;
  onClick: () => void;
  icon?: boolean;
  children: React.ReactNode;
}) {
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
