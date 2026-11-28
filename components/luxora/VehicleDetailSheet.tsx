"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { BadgeCheck, Check, Fuel, Gauge, Heart, MapPin, Star, Users, X, Zap } from "lucide-react";
import { useState } from "react";
import { Sheet } from "./Sheet";
import { formatPrice, formatRating, type Car } from "./data";

type Props = {
  car: Car | null;
  onClose: () => void;
  isFavorite: (id: string) => boolean;
  onToggleFavorite: (id: string) => void;
};

export function VehicleDetailSheet({ car, onClose, isFavorite, onToggleFavorite }: Props) {
  // Hold the last car so content stays put during the exit animation.
  const [shown, setShown] = useState<Car | null>(car);
  if (car && car !== shown) setShown(car);

  return (
    <Sheet open={car !== null} onClose={onClose} title={shown?.name ?? "Car details"} hideTitle>
      {shown && (
        <DetailBody
          key={shown.id}
          car={shown}
          onClose={onClose}
          favorite={isFavorite(shown.id)}
          onToggleFavorite={() => onToggleFavorite(shown.id)}
        />
      )}
    </Sheet>
  );
}

function DetailBody({
  car,
  onClose,
  favorite,
  onToggleFavorite,
}: {
  car: Car;
  onClose: () => void;
  favorite: boolean;
  onToggleFavorite: () => void;
}) {
  const [requested, setRequested] = useState(false);

  const specs = [
    { icon: Users, label: "Seats", value: String(car.seats) },
    { icon: Zap, label: "Power", value: `${car.horsepower} hp` },
    { icon: Gauge, label: "0–100", value: `${car.zeroToHundred.toFixed(1)} s` },
    { icon: Fuel, label: "Fuel", value: car.fuel },
  ];

  return (
    <div className="flex flex-col">
      <div className="relative aspect-[16/11] overflow-hidden rounded-[22px] bg-surface">
        <Image src={car.image} alt={car.name} fill sizes="(max-width: 430px) 100vw, 400px" className="object-cover" />
        <span aria-hidden className="absolute inset-0 rounded-[22px] ring-1 ring-black/[0.05] ring-inset" />
        <div className="absolute inset-x-0 top-0 flex justify-between p-1">
          <button
            type="button"
            onClick={onToggleFavorite}
            aria-pressed={favorite}
            aria-label={favorite ? "Remove from saved" : "Save car"}
            className="press grid size-11 place-items-center"
          >
            <span className="grid size-9 place-items-center rounded-full bg-white/90 backdrop-blur-md">
              <Heart
                size={18}
                strokeWidth={2.25}
                aria-hidden
                className={`transition-[color,fill] duration-200 ${favorite ? "fill-[#FF3B30] text-[#FF3B30]" : "fill-transparent text-ink"}`}
              />
            </span>
          </button>
          <button type="button" onClick={onClose} aria-label="Close" className="press grid size-11 place-items-center">
            <span className="grid size-9 place-items-center rounded-full bg-white/90 text-ink backdrop-blur-md">
              <X size={18} strokeWidth={2.5} aria-hidden />
            </span>
          </button>
        </div>
      </div>

      <div className="mt-4 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[13px] font-medium text-muted">
            {car.brand} · {car.category}
          </p>
          <p className="mt-0.5 text-[22px] leading-tight font-bold tracking-[-0.025em] text-ink">{car.name}</p>
        </div>
        {car.verified && (
          <span className="mt-1 flex shrink-0 items-center gap-1 rounded-full bg-accent/10 py-1 pr-2.5 pl-1.5 text-[12px] font-semibold text-accent">
            <BadgeCheck size={15} fill="#007AFF" stroke="#fff" strokeWidth={2.25} aria-hidden />
            Verified
          </span>
        )}
      </div>

      <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[13.5px] text-muted">
        <span className="flex items-center gap-1">
          <Star size={14} fill="#F5A623" stroke="#F5A623" aria-hidden />
          <span className="font-semibold text-ink tabular-nums">{formatRating(car.rating)}</span>
          <span className="tabular-nums">({car.reviews} trips)</span>
        </span>
        <span className="flex items-center gap-1">
          <MapPin size={14} strokeWidth={2.25} aria-hidden />
          {car.location}
        </span>
      </div>

      <dl className="mt-5 grid grid-cols-4 gap-2">
        {specs.map(({ icon: Icon, label, value }) => (
          <div key={label} className="flex flex-col items-center rounded-[16px] bg-surface-2 px-1 py-3 text-center">
            <Icon size={18} strokeWidth={2} aria-hidden className="text-ink" />
            <dt className="order-last text-[11.5px] text-muted">{label}</dt>
            <dd className="mt-1.5 text-[13.5px] font-semibold text-ink tabular-nums">{value}</dd>
          </div>
        ))}
      </dl>

      <p className="mt-5 text-[14.5px] leading-relaxed text-muted">
        {car.transmission} transmission, delivered fully detailed with a full tank. Free cancellation up to 24 hours
        before pickup.
      </p>

      <div className="mt-6 flex items-center gap-4">
        <p className="shrink-0">
          <span className="block text-[22px] leading-none font-bold tracking-[-0.02em] text-ink tabular-nums">
            {formatPrice(car.pricePerDay)}
          </span>
          <span className="mt-1 block text-[13px] text-muted">per day</span>
        </p>
        <button
          type="button"
          onClick={() => setRequested(true)}
          aria-live="polite"
          className={`press relative h-[52px] flex-1 overflow-hidden rounded-[16px] text-[16px] font-semibold text-white transition-colors duration-300 ${
            requested ? "bg-[#34C759]" : "bg-ink"
          }`}
        >
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={requested ? "sent" : "idle"}
              className="flex items-center justify-center gap-2"
              initial={{ opacity: 0, y: 8, filter: "blur(4px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -8, filter: "blur(4px)" }}
              transition={{ type: "spring", bounce: 0, duration: 0.3 }}
            >
              {requested ? (
                <>
                  <Check size={18} strokeWidth={2.75} aria-hidden />
                  Request sent
                </>
              ) : (
                "Reserve now"
              )}
            </motion.span>
          </AnimatePresence>
        </button>
      </div>
    </div>
  );
}
