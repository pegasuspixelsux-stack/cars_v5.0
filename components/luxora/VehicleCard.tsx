"use client";

import Image from "next/image";
import { BadgeCheck, MapPin, Star } from "lucide-react";
import { formatPrice, formatRating, type Car } from "./data";

type Props = {
  car: Car;
  eager?: boolean;
  onSelect: (car: Car) => void;
};

export function VehicleCard({ car, eager, onSelect }: Props) {
  const label = `${car.name}. ${formatPrice(car.pricePerDay)} per day. Rated ${formatRating(car.rating)}. ${car.location}${
    car.verified ? ". Verified host" : ""
  }`;

  return (
    <button
      type="button"
      onClick={() => onSelect(car)}
      aria-haspopup="dialog"
      aria-label={label}
      className="press group block w-full rounded-[18px] text-left focus-visible:outline-offset-4"
    >
      <span className="relative block aspect-[4/3] overflow-hidden rounded-[18px] bg-surface">
        <Image
          src={car.image}
          alt=""
          fill
          sizes="(max-width: 430px) 50vw, 200px"
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : "auto"}
          className="object-cover transition-transform duration-300 ease-out-strong group-hover:scale-[1.03]"
        />
        {/* Hairline inner border keeps light photos from bleeding into the canvas */}
        <span aria-hidden className="absolute inset-0 rounded-[18px] ring-1 ring-black/[0.05] ring-inset" />

        {car.verified && (
          <span
            aria-hidden
            className="absolute top-2 left-2 grid size-7 place-items-center rounded-full bg-white/90 backdrop-blur-md"
          >
            <BadgeCheck size={18} fill="#007AFF" stroke="#fff" strokeWidth={2.25} />
          </span>
        )}

        <span
          aria-hidden
          className="absolute top-2 right-2 rounded-full bg-[rgba(20,20,20,0.72)] px-2 py-[5px] text-[11px] leading-none font-semibold whitespace-nowrap text-white tabular-nums backdrop-blur-md"
        >
          {formatPrice(car.pricePerDay)} / Day
        </span>

        <span
          aria-hidden
          className="absolute bottom-2 left-2 flex items-center gap-1 rounded-full bg-white/90 px-2 py-[5px] text-[11.5px] leading-none font-semibold text-ink tabular-nums backdrop-blur-md"
        >
          <Star size={11} fill="#F5A623" stroke="#F5A623" strokeWidth={1.5} />
          {formatRating(car.rating)}
        </span>
      </span>

      <span aria-hidden className="block px-0.5 pt-2.5 pb-1">
        <span className="block truncate text-[15px] leading-tight font-semibold tracking-[-0.015em] text-ink">
          {car.name}
        </span>
        <span className="mt-1 flex items-center gap-1 text-[12.5px] leading-tight text-muted">
          <MapPin size={12} strokeWidth={2.25} className="shrink-0" />
          <span className="truncate">{car.location}</span>
        </span>
      </span>
    </button>
  );
}
