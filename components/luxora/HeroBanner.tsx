"use client";

import Image from "next/image";
import { ArrowRight, MapPin } from "lucide-react";

type Props = {
  onBrowse: () => void;
};

/** Square LUXORA promo banner: live text over a photo. */
export function HeroBanner({ onBrowse }: Props) {
  return (
    <section
      aria-labelledby="hero-banner-title"
      className="relative mt-5 aspect-square w-full overflow-hidden rounded-[22px] bg-[#4F86C6] text-white"
    >
      <Image
        src="/cars/hero-explore.webp"
        alt=""
        fill
        sizes="(max-width: 430px) 100vw, 390px"
        preload
        className="object-cover"
      />
      {/* Scrims keep text legible against the sky and the road */}
      <span aria-hidden className="absolute inset-x-0 top-0 h-3/5 bg-gradient-to-b from-black/35 via-black/10 to-transparent" />
      <span aria-hidden className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/45 to-transparent" />
      <span aria-hidden className="absolute inset-0 rounded-[22px] ring-1 ring-black/[0.06] ring-inset" />

      <div className="relative flex h-full flex-col p-5">
        <h2
          id="hero-banner-title"
          className="mt-1 text-[30px] leading-[1.05] font-extrabold tracking-[-0.03em] [text-shadow:0_1px_12px_rgba(0,0,0,0.18)]"
        >
          Explore Our Latest
          <br />
          <span className="text-[#FFD27A]">Collection</span>
        </h2>
        <p className="mt-2.5 max-w-[230px] text-[13.5px] leading-snug text-white/90">
          Hand-picked luxury, sports and SUV rentals — delivered to your door.
        </p>

        <div className="mt-auto flex items-end justify-between gap-3">
          <button
            type="button"
            onClick={onBrowse}
            className="press flex h-11 items-center gap-1.5 rounded-full bg-white pr-3.5 pl-4.5 text-[14px] font-semibold tracking-[-0.01em] text-ink shadow-[0_6px_20px_-8px_rgba(0,0,0,0.45)]"
          >
            Browse collection
            <ArrowRight size={16} strokeWidth={2.5} aria-hidden />
          </button>
          <p className="flex items-center gap-1 pb-3 text-[12px] font-medium text-white/90">
            <MapPin size={12} strokeWidth={2.5} aria-hidden />
            Kochi, Kerala
          </p>
        </div>
      </div>
    </section>
  );
}
