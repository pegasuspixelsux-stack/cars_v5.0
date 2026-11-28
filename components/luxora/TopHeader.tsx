"use client";

import { Bell, ChevronDown, MapPin, UserRound } from "lucide-react";
import type { Location } from "./data";

type Props = {
  location: Location;
  unreadCount: number;
  onLocationClick: () => void;
  onNotificationsClick: () => void;
  onProfileClick: () => void;
};

export function TopHeader({ location, unreadCount, onLocationClick, onNotificationsClick, onProfileClick }: Props) {
  return (
    <header className="flex items-center justify-between gap-3 pt-[max(12px,env(safe-area-inset-top))]">
      <button
        type="button"
        onClick={onLocationClick}
        aria-haspopup="dialog"
        aria-label={`Ubicación actual: ${location}. Cambiar ubicación`}
        className="press flex h-11 min-w-0 items-center gap-1.5 rounded-full bg-surface-2 pr-3.5 pl-3 text-[14px] font-medium tracking-[-0.01em] text-ink"
      >
        <MapPin size={16} strokeWidth={2.25} aria-hidden className="shrink-0" />
        <span className="truncate">{location}</span>
        <ChevronDown size={15} strokeWidth={2.25} aria-hidden className="shrink-0 text-muted" />
      </button>

      <div className="flex shrink-0 items-center gap-2">
        <button
          type="button"
          onClick={onNotificationsClick}
          aria-haspopup="dialog"
          aria-label={unreadCount > 0 ? `Notificaciones, ${unreadCount} sin leer` : "Notificaciones"}
          className="press relative grid size-11 place-items-center rounded-full bg-surface-2 text-ink"
        >
          <Bell size={19} strokeWidth={2} aria-hidden />
          {unreadCount > 0 && (
            <span
              aria-hidden
              className="absolute top-[11px] right-[12px] size-2 rounded-full bg-[#FF3B30] ring-2 ring-surface-2"
            />
          )}
        </button>
        <button
          type="button"
          onClick={onProfileClick}
          aria-label="Perfil"
          className="press grid size-11 place-items-center rounded-full bg-gradient-to-b from-[#2A2A2A] to-ink text-white"
        >
          <UserRound size={19} strokeWidth={2} aria-hidden />
        </button>
      </div>
    </header>
  );
}
