import { Info, Landmark, MessageCircle, type LucideIcon } from "lucide-react";

/**
 * On phones the secondary pages live as collapsible sections below the grid on the
 * homepage and the catalog. Their standalone routes stay up (direct visits, desktop, SEO).
 */
export type InfoSectionId = "financiacion" | "nosotros" | "contacto";

export const INFO_SECTIONS: { id: InfoSectionId; path: string; label: string; description: string; icon: LucideIcon }[] = [
  { id: "financiacion", path: "/financing", label: "Financiación", description: "Calculá tu cuota y entregá tu auto", icon: Landmark },
  { id: "nosotros", path: "/about", label: "Sobre nosotros", description: "Showrooms, inspecciones y publicaciones", icon: Info },
  { id: "contacto", path: "/contact", label: "Contacto", description: "Showrooms, WhatsApp y visitas", icon: MessageCircle },
];

/** Pages that render the sections below their grid. */
export const SECTION_HOSTS = ["/", "/cars"];

/** CustomEvent<{ id: InfoSectionId }>: open + scroll to a section on the current page. */
export const OPEN_SECTION_EVENT = "luxora:open-section";

export const isPhone = () => window.matchMedia("(max-width: 639px)").matches;

export const sectionForPath = (path: string) => INFO_SECTIONS.find((s) => s.path === path);

export function openSection(id: InfoSectionId) {
  window.dispatchEvent(new CustomEvent(OPEN_SECTION_EVENT, { detail: { id } }));
}
