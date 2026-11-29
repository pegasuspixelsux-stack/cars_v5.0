"use client";

import Image from "next/image";
import type { ReactNode } from "react";
import { ArrowRight, MapPin } from "lucide-react";

type Props = {
  location: string;
  onBrowse: () => void;
  /** Desktop only: boxed content shown in the right column over the photo. */
  aside?: ReactNode;
};

/**
 * LUXORA promo banner: live text over a photo.
 * Phone: 4:5, edge to edge, rounded bottom corners only; slides up under the transparent header.
 * Tablet: same design widened — the photo sits on the right and its sky
 * continues across the card as a gradient behind the text.
 * Desktop (lg+): full-bleed band whose gradient follows the photo's sky/road tones; left column photo fades into the
 * background (same size, no box) with the text inset top-left; the `aside` sits in a white box on the right.
 */
export function HeroBanner({ location, onBrowse, aside }: Props) {
  return (
    <section
      aria-labelledby="hero-banner-title"
      className="relative mt-0 aspect-square w-full overflow-hidden rounded-[22px] max-sm:-mx-2 max-sm:-mt-[calc(max(8px,env(safe-area-inset-top))+52px)] max-sm:aspect-[4/5] max-sm:w-[calc(100%+16px)] max-sm:rounded-t-none bg-[#4F86C6] text-white sm:mt-6 sm:aspect-[2/1] sm:rounded-[28px] sm:bg-[linear-gradient(180deg,#5F89BC_0%,#3F6799_55%,#253E61_100%)] lg:-mt-[68px] lg:ml-[calc(50%-50cqw)] lg:aspect-auto lg:w-[100cqw] lg:max-w-none lg:rounded-none lg:bg-[linear-gradient(180deg,#6A8DBD_0%,#8CA8D1_25%,#AFC6E3_45%,#C9D6E6_60%,#8B97A8_82%,#6F7C8E_100%)]"
    >
      <div className="absolute inset-0 sm:left-auto sm:w-[58%] sm:[mask-image:linear-gradient(to_right,transparent,#000_40%)] lg:hidden">
        <Image
          src="/cars/hero-explore.webp"
          alt=""
          fill
          sizes="(max-width: 639px) 100vw, (max-width: 1023px) 58vw, 50vw"
          preload
          className="object-cover sm:object-[50%_85%] lg:object-center"
        />
      </div>

      {/* Scrims keep text legible against the sky and the road (phone) */}
      <span
        aria-hidden
        className="absolute inset-x-0 top-0 h-[70%] bg-gradient-to-b from-black/55 via-black/30 to-transparent sm:hidden"
      />
      <span
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/45 to-transparent sm:hidden"
      />
      <span
        aria-hidden
        className="absolute inset-0 rounded-[22px] ring-1 ring-black/[0.06] ring-inset max-sm:rounded-t-none sm:rounded-[28px] lg:hidden"
      />

      {/* lg: the band slides up under the transparent sticky header (68px), so the top padding adds it back */}
      {/* lg: two columns aligned to the page container (max 1440px, 32px gutters) */}
      <div className="relative h-full lg:mx-auto lg:grid lg:max-w-[1440px] lg:grid-cols-2 lg:gap-6 lg:px-8 lg:pt-[108px] lg:pb-10">
        <div className="flex h-full flex-col p-5 max-sm:pt-[calc(max(8px,env(safe-area-inset-top))+52px+16px)] sm:max-w-[56%] sm:justify-center sm:p-8 lg:relative lg:min-h-[480px] lg:max-w-none lg:justify-start lg:p-10">
          {/* Desktop: the photo fills the column and fades out only near its edges (two intersected linear masks), so the car stays fully visible */}
          <div aria-hidden className="absolute inset-0 hidden [mask-image:linear-gradient(to_right,transparent,#000_12%,#000_88%,transparent),linear-gradient(to_bottom,transparent,#000_28%,#000_90%,transparent)] [mask-composite:intersect] lg:block">
            <Image
              src="/cars/hero-explore.webp"
              alt=""
              fill
              sizes="(max-width: 639px) 100vw, (max-width: 1023px) 58vw, 50vw"
              className="object-cover"
            />
          </div>
          {/* Desktop: soft glow behind the text, above the photo. Oversized box so the
              ellipse fades to transparent before any edge (the band clips the overflow). */}
          <span
            aria-hidden
            className="pointer-events-none absolute -top-[200px] -left-[200px] hidden h-[calc(100%+200px)] w-[calc(100%+200px)] bg-[radial-gradient(ellipse_45%_40%_at_400px_330px,rgba(28,50,86,0.6)_0%,rgba(28,50,86,0.32)_45%,transparent_100%)] lg:block"
          />
          <h2
            id="hero-banner-title"
            className="relative mt-1 font-display text-[30px] leading-[1.08] font-semibold tracking-[-0.035em] [text-shadow:0_1px_12px_rgba(0,0,0,0.18)] lg:[text-shadow:0_2px_18px_rgba(20,40,70,0.45)] sm:mt-0 sm:text-[34px] lg:text-[48px]"
          >
            Descubrí nuestra
            <br />
            <span className="text-[#FFD27A]">nueva colección</span>
          </h2>
          <p className="relative mt-2.5 max-w-[230px] text-[13.5px] leading-snug text-white/90 sm:max-w-[300px] lg:[text-shadow:0_1px_10px_rgba(20,40,70,0.5)] sm:text-[15px] lg:mt-4 lg:max-w-[360px] lg:text-[17px]">
            Autos de lujo, deportivos y SUVs seleccionados uno a uno:
            inspeccionados, verificados y listos para llevar.
          </p>

          <div className="relative mt-auto flex items-end justify-between gap-3 sm:mt-6 sm:items-center sm:justify-start sm:gap-5 lg:mt-8">
            <button
              type="button"
              onClick={onBrowse}
              className="press flex h-11 items-center gap-1.5 rounded-full bg-white pr-3.5 pl-4.5 text-[14px] font-semibold tracking-[-0.01em] text-ink shadow-[0_6px_20px_-8px_rgba(0,0,0,0.45)] lg:h-12 lg:pr-4 lg:pl-5 lg:text-[15px]"
            >
              Ver colección
              <ArrowRight size={16} strokeWidth={2.5} aria-hidden />
            </button>
            <p className="flex items-center gap-1 pb-3 text-[12px] font-medium text-white/90 sm:pb-0 lg:text-[14px] lg:font-semibold lg:text-white lg:[text-shadow:0_1px_8px_rgba(20,40,70,0.6)]">
              <MapPin size={12} strokeWidth={2.5} aria-hidden />
              {location}
            </p>
          </div>

        </div>
        {aside && (
          <div className="relative hidden rounded-[24px] bg-white p-5 text-ink shadow-[0_20px_50px_-20px_rgba(0,0,0,0.5)] lg:block">
            {aside}
          </div>
        )}
      </div>
    </section>
  );
}
