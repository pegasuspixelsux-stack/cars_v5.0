"use client";

import Image from "next/image";
import Link from "next/link";
import { BadgeCheck, MapPin } from "lucide-react";
import { ikUrl } from "@/lib/imagekit";
import { formatMileage, formatPrice, vehicleTitle, type Car } from "./data";
import { vehicleAlt } from "@/lib/inventory";

type Props = {
  car: Car;
  eager?: boolean;
};

export function VehicleCard({ car, eager }: Props) {
  const title = vehicleTitle(car);
  const src = car.images[0] ?? "";
  const remote = !src.startsWith("/");
  // Descriptive alt for image search (e.g. "2025 BMW Serie 7 a la venta en Argentina").
  const alt = vehicleAlt(car);
  const label = `${car.year} ${title}. ${formatPrice(car.price)}. ${formatMileage(car.mileage)}. ${car.location}${
    car.verified ? ". Verificado" : ""
  }${car.status === "reserved" ? ". Reservado" : ""}`;

  return (
    <Link
      href={`/cars/${car.id}`}
      aria-label={label}
      className="press group block w-full rounded-[18px] text-left focus-visible:outline-offset-4"
    >
      <span className="relative block aspect-[4/3] overflow-hidden rounded-[18px] bg-surface">
        {remote ? (
          // ImageKit delivery with f-auto/q-auto and a fixed crop box
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={ikUrl(src, { w: 640, h: 480, fo: "auto" })}
            alt={alt}
            width={640}
            height={480}
            loading={eager ? "eager" : "lazy"}
            fetchPriority={eager ? "high" : "auto"}
            className="absolute inset-0 size-full object-cover transition-transform duration-300 ease-out-strong group-hover:scale-[1.03]"
          />
        ) : (
          <Image
            src={src}
            alt={alt}
            fill
            sizes="(max-width: 1023px) 50vw, (max-width: 1279px) 33vw, 340px"
            loading={eager ? "eager" : "lazy"}
            fetchPriority={eager ? "high" : "auto"}
            className="object-cover transition-transform duration-300 ease-out-strong group-hover:scale-[1.03]"
          />
        )}
        <span aria-hidden className="absolute inset-0 rounded-[18px] ring-1 ring-black/[0.05] ring-inset" />

        {car.status === "reserved" ? (
          <span aria-hidden className="absolute top-2 left-2 rounded-full bg-[#D98C0F] px-2 py-[5px] text-[11px] leading-none font-semibold text-white">
            Reservado
          </span>
        ) : (
          car.verified && (
            <span aria-hidden className="absolute top-2 left-2 grid size-7 place-items-center rounded-full bg-white/90 backdrop-blur-md">
              <BadgeCheck size={18} fill="#007AFF" stroke="#fff" strokeWidth={2.25} />
            </span>
          )
        )}

        <span
          aria-hidden
          className="absolute top-2 right-2 rounded-full bg-[rgba(20,20,20,0.72)] px-2 py-[5px] text-[11px] leading-none font-semibold whitespace-nowrap text-white tabular-nums backdrop-blur-md"
        >
          {formatPrice(car.price)}
        </span>

        <span
          aria-hidden
          className="absolute bottom-2 left-2 rounded-full bg-white/90 px-2 py-[5px] text-[11px] leading-none font-semibold whitespace-nowrap text-ink tabular-nums backdrop-blur-md"
        >
          {car.year} · {formatMileage(car.mileage)}
        </span>
      </span>

      <span className="block px-0.5 pt-2 sm:pt-2.5 sm:pb-1">
        <h3 className="t-h3 truncate">{title}</h3>
        <span className="mt-1 flex items-center gap-1 text-[12.5px] leading-tight text-muted sm:text-[13.5px]">
          <MapPin size={12} strokeWidth={2.25} className="shrink-0" />
          <span className="truncate">{car.location}</span>
        </span>
      </span>
    </Link>
  );
}
