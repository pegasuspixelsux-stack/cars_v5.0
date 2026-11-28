import { LuxoraHome } from "@/components/luxora/LuxoraHome";
import { getListedVehicles, getPublicLocations } from "@/lib/serverInventory";
import { absoluteUrl, jsonLd, pageMetadata, SITE } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Autos de lujo en venta en Uruguay y Argentina | LUXORA",
  description:
    "Comprá autos de lujo, deportivos y SUVs en Uruguay y Argentina. Inspección de 150 puntos, historial verificado, financiación y visitas al showroom.",
  path: "/",
});

export default async function Home() {
  // Server-rendered inventory so the grid is in the initial HTML for crawlers.
  const [vehicles, locations] = await Promise.all([getListedVehicles(), getPublicLocations()]);

  const organization = {
    "@context": "https://schema.org",
    "@type": "AutoDealer",
    "@id": absoluteUrl("/#dealer"),
    name: SITE.name,
    url: SITE.url,
    logo: absoluteUrl("/favicon.ico"),
    image: absoluteUrl(SITE.ogImage),
    description: SITE.description,
    areaServed: SITE.areaServed.map((name) => ({ "@type": "Country", name })),
    department: locations.map((l) => ({
      "@type": "AutoDealer",
      name: `${SITE.name} ${l.name}`,
      address: { "@type": "PostalAddress", addressLocality: l.city || undefined, addressCountry: l.name, streetAddress: l.address || undefined },
      telephone: l.phone || undefined,
    })),
  };
  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE.name,
    url: SITE.url,
    inLanguage: "es-UY",
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(organization)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(website)} />
      <LuxoraHome initialVehicles={vehicles} />
    </>
  );
}
