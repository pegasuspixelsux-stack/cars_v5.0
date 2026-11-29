"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { SECTION_HOSTS, isPhone, openSection, sectionForPath } from "@/lib/infoSections";

/**
 * Phones only: any click on a link to /financing, /about or /contact (menu, footer, in-page
 * buttons) opens that page's collapsible section instead — in place on the homepage/catalog,
 * otherwise by navigating to `/#<section>`. Runs in the capture phase, ahead of next/link.
 */
export function SectionLinkRouter() {
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || !isPhone()) return;
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a || a.target === "_blank") return;
      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      const section = sectionForPath(url.pathname);
      if (!section) return;

      e.preventDefault();
      e.stopPropagation();
      openSection(section.id); // also closes the menu drawer
      if (SECTION_HOSTS.includes(pathname)) {
        history.replaceState(null, "", `#${section.id}`);
      } else {
        router.push(`/#${section.id}`);
      }
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [pathname, router]);

  return null;
}
