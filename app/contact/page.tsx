import { ContactPage } from "@/components/luxora/ContactPage";
import { breadcrumbLd, jsonLd, pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Contacto y showrooms en Uruguay y Argentina | LUXORA",
  description:
    "Contactá a LUXORA: showrooms en Montevideo y Buenos Aires, consultas por WhatsApp y teléfono, y visitas agendadas para ver y probar autos de lujo.",
  path: "/contact",
});

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(breadcrumbLd([{ name: "Inicio", path: "/" }, { name: "Contacto", path: "/contact" }]))}
      />
      <ContactPage />
    </>
  );
}
