"use client";

import { ChevronDown } from "lucide-react";

export const FAQS: { q: string; a: string }[] = [
  {
    q: "¿Los autos están inspeccionados?",
    a: "Sí. Antes de publicarse, cada auto pasa una inspección de 150 puntos y verificamos su historial. Los autos con el sello azul están verificados.",
  },
  {
    q: "¿Puedo ver y probar un auto antes de comprarlo?",
    a: "Claro. Desde la ficha de cualquier auto podés agendar una visita: elegís el showroom, el día y el horario, y te esperamos para verlo y probarlo.",
  },
  {
    q: "¿Ofrecen financiación?",
    a: "Sí. Con la calculadora de Financiación obtenés una cuota estimada; después armamos el plan con la entidad financiera que más te convenga. La tasa, el plazo y la aprobación dependen de la entidad.",
  },
  {
    q: "¿Puedo entregar mi auto como parte de pago?",
    a: "Sí. Lo inspeccionamos en el showroom y te hacemos una oferta, que se descuenta del precio del auto que elijas.",
  },
  {
    q: "¿Puedo reservar un auto?",
    a: "Sí, consultanos para reservarlo. Mientras está reservado, aparece con la etiqueta «Reservado» en el catálogo.",
  },
  {
    q: "¿En qué países están?",
    a: "Tenemos showrooms en Uruguay y Argentina. Podés filtrar el catálogo por ubicación para ver los autos disponibles en cada uno.",
  },
  {
    q: "¿Cómo me comunico con ustedes?",
    a: "Por WhatsApp, llamando a tu showroom más cercano o con el formulario de Contacto. Te respondemos a la brevedad.",
  },
];

/** FAQ accordion: native <details>, so it works without JS and is keyboard accessible. */
export function FaqContent() {
  return (
    <ul className="flex flex-col gap-2">
      {FAQS.map(({ q, a }) => (
        <li key={q}>
          <details className="group rounded-[18px] bg-white">
            <summary className="flex min-h-14 cursor-pointer list-none items-center gap-3 px-4 py-3 [&::-webkit-details-marker]:hidden">
              <span className="min-w-0 flex-1 text-[15px] leading-snug font-semibold tracking-[-0.01em] text-ink">{q}</span>
              <ChevronDown size={18} aria-hidden className="shrink-0 text-muted transition-transform duration-200 group-open:rotate-180" />
            </summary>
            <p className="px-4 pb-4 text-[14px] leading-relaxed text-muted">{a}</p>
          </details>
        </li>
      ))}
    </ul>
  );
}
