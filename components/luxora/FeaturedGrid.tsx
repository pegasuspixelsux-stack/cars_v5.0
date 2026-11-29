"use client";

import Image from "next/image";
import Link from "next/link";
import { ikUrl } from "@/lib/imagekit";
import { vehicleAlt } from "@/lib/inventory";
import { formatPrice, vehicleTitle, type Car } from "./data";

/** Desktop-only "Destacados": a compact 3×3 grid that sits beside the hero. */
export function FeaturedGrid({ cars }: { cars: Car[] }) {
  if (cars.length === 0) return null;
  return (
    <section aria-labelledby="featured-title" className="hidden min-w-0 flex-col lg:flex">
      <h2 id="featured-title" className="t-h2 mb-3">
        Destacados
      </h2>
      <ul className="grid flex-1 grid-cols-3 gap-3">
        {cars.slice(0, 9).map((car) => {
          const src = car.images[0] ?? "";
          const title = vehicleTitle(car);
          return (
            <li key={car.id} className="min-w-0">
              <Link
                href={`/cars/${car.id}`}
                aria-label={`${car.year} ${title}. ${formatPrice(car.price)}`}
                className="press group block rounded-[14px] focus-visible:outline-offset-4"
              >
                <span className="relative block aspect-[4/3] overflow-hidden rounded-[14px] bg-surface">
                  {src.startsWith("/") ? (
                    <Image
                      src={src}
                      alt={vehicleAlt(car)}
                      fill
                      sizes="(max-width: 1279px) 16vw, 220px"
                      className="object-cover transition-transform duration-300 ease-out-strong group-hover:scale-[1.03]"
                    />
                  ) : (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={ikUrl(src, { w: 440, h: 330, fo: "auto" })}
                      alt={vehicleAlt(car)}
                      width={440}
                      height={330}
                      loading="lazy"
                      className="absolute inset-0 size-full object-cover transition-transform duration-300 ease-out-strong group-hover:scale-[1.03]"
                    />
                  )}
                  <span aria-hidden className="absolute inset-0 rounded-[14px] ring-1 ring-black/[0.05] ring-inset" />
                  <span
                    aria-hidden
                    className="absolute top-1.5 right-1.5 rounded-full bg-[rgba(20,20,20,0.72)] px-1.5 py-[4px] text-[10.5px] leading-none font-semibold whitespace-nowrap text-white tabular-nums backdrop-blur-md"
                  >
                    {formatPrice(car.price)}
                  </span>
                </span>
                <span className="block truncate px-0.5 pt-1.5 text-[13.5px] font-semibold tracking-[-0.01em] text-ink">
                  {title}
                </span>
                <span className="block px-0.5 text-[12px] text-muted tabular-nums">{car.year}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
