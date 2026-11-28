"use client";

import Image from "next/image";
import { ArrowRight, MapPin } from "lucide-react";

type Props = {
  location: string;
  onBrowse: () => void;
};

/**
 * LUXORA promo banner: live text over a photo.
 * Phone: square, photo fills the card.
 * Tablet/desktop: same design widened — the photo sits on the right and its
 * sky continues across the card as a gradient behind the text.
 */
export function HeroBanner({ location, onBrowse }: Props) {
  return (
    <section
      aria-labelledby="hero-banner-title"
      className="relative mt-2 aspect-square w-full overflow-hidden rounded-[22px] bg-[#4F86C6] text-white sm:mt-6 sm:aspect-[2/1] sm:rounded-[28px] sm:bg-[linear-gradient(180deg,#5F89BC_0%,#3F6799_55%,#253E61_100%)] lg:aspect-[3/1]"
    >
      <div className="absolute inset-0 sm:left-auto sm:w-[58%] sm:[mask-image:linear-gradient(to_right,transparent,#000_40%)] lg:w-1/2">
        <Image
          src="/cars/hero-explore.webp"
          alt=""
          fill
          sizes="(max-width: 639px) 100vw, 600px"
          preload
          className="object-cover sm:object-[50%_85%]"
        />
      </div>

      {/* Scrims keep text legible against the sky and the road (phone) */}
      <span aria-hidden className="absolute inset-x-0 top-0 h-3/5 bg-gradient-to-b from-black/35 via-black/10 to-transparent sm:hidden" />
      <span aria-hidden className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/45 to-transparent sm:hidden" />
      <span aria-hidden className="absolute inset-0 rounded-[22px] ring-1 ring-black/[0.06] ring-inset sm:rounded-[28px]" />

      <div className="relative flex h-full flex-col p-5 sm:max-w-[56%] sm:justify-center sm:p-8 lg:p-12">
        <h2
          id="hero-banner-title"
          className="mt-1 text-[30px] leading-[1.05] font-extrabold tracking-[-0.03em] [text-shadow:0_1px_12px_rgba(0,0,0,0.18)] sm:mt-0 sm:text-[34px] lg:text-[48px]"
        >
          Descubrí nuestra
          <br />
          <span className="text-[#FFD27A]">nueva colección</span>
        </h2>
        <p className="mt-2.5 max-w-[230px] text-[13.5px] leading-snug text-white/90 sm:max-w-[300px] sm:text-[15px] lg:mt-4 lg:max-w-[360px] lg:text-[17px]">
          Autos de lujo, deportivos y SUVs seleccionados uno a uno: inspeccionados, verificados y listos para llevar.
        </p>

        <div className="mt-auto flex items-end justify-between gap-3 sm:mt-6 sm:items-center sm:justify-start sm:gap-5 lg:mt-8">
          <button
            type="button"
            onClick={onBrowse}
            className="press flex h-11 items-center gap-1.5 rounded-full bg-white pr-3.5 pl-4.5 text-[14px] font-semibold tracking-[-0.01em] text-ink shadow-[0_6px_20px_-8px_rgba(0,0,0,0.45)] lg:h-12 lg:pr-4 lg:pl-5 lg:text-[15px]"
          >
            Ver colección
            <ArrowRight size={16} strokeWidth={2.5} aria-hidden />
          </button>
          <p className="flex items-center gap-1 pb-3 text-[12px] font-medium text-white/90 sm:pb-0 lg:text-[13px]">
            <MapPin size={12} strokeWidth={2.5} aria-hidden />
            {location}
          </p>
        </div>
      </div>
    </section>
  );
}
