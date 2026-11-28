"use client";

import { Bell, ChevronDown, MapPin } from "lucide-react";
import { BurgerMenu } from "./MenuDrawer";
import type { Location } from "./data";

type Props = {
  location: Location;
  unreadCount: number;
  onLocationClick: () => void;
  onNotificationsClick: () => void;
  /** Render the title as the page <h1> (Inicio tab); other tabs have their own h1. */
  titleIsH1?: boolean;
};

/**
 * Phone:   [burger]      Tu próximo auto      [pin][bell]   (title centred on screen, header sticky)
 * Tablet+: Tu próximo auto              [📍 Uruguay ⌄][bell][burger]
 */
export function TopHeader({ location, unreadCount, onLocationClick, onNotificationsClick, titleIsH1 = true }: Props) {
  const Title = titleIsH1 ? "h1" : "p";
  return (
    <header className="relative flex items-center justify-between gap-3 pt-[max(8px,env(safe-area-inset-top))] max-sm:sticky max-sm:top-0 max-sm:z-30 max-sm:-mx-2 max-sm:bg-white/90 max-sm:px-2 max-sm:pb-2 max-sm:backdrop-blur-xl max-sm:backdrop-saturate-150 sm:pt-[max(12px,env(safe-area-inset-top))]">
      {/* Phone only: burger on the left */}
      <div className="shrink-0 sm:hidden">
        <BurgerMenu />
      </div>

      <Title className="truncate text-[18px] leading-[1.15] font-extrabold tracking-[-0.025em] whitespace-nowrap text-ink max-sm:pointer-events-none max-sm:absolute max-sm:top-[max(8px,env(safe-area-inset-top))] max-sm:left-1/2 max-sm:flex max-sm:h-11 max-sm:-translate-x-1/2 max-sm:items-center min-[375px]:text-[20px] min-[430px]:text-[22px] sm:min-w-0 sm:text-[30px] xl:text-[34px]">
        Tu próximo auto
      </Title>

      <div className="flex shrink-0 items-center gap-1 sm:gap-2">
        <button
          type="button"
          onClick={onLocationClick}
          aria-haspopup="dialog"
          aria-label={`Ubicación actual: ${location}. Cambiar ubicación`}
          className="press grid size-11 place-items-center rounded-full bg-surface-2 text-[14px] font-medium tracking-[-0.01em] text-ink sm:flex sm:w-auto sm:items-center sm:gap-1.5 sm:pr-3.5 sm:pl-3"
        >
          <MapPin size={17} strokeWidth={2.25} aria-hidden className="shrink-0" />
          <span className="hidden max-w-[140px] truncate sm:inline">{location}</span>
          <ChevronDown size={15} strokeWidth={2.25} aria-hidden className="hidden shrink-0 text-muted sm:block" />
        </button>
        <button
          type="button"
          onClick={onNotificationsClick}
          aria-haspopup="dialog"
          aria-label={unreadCount > 0 ? `Notificaciones, ${unreadCount} sin leer` : "Notificaciones"}
          className="press relative grid size-11 shrink-0 place-items-center rounded-full bg-surface-2 text-ink"
        >
          <Bell size={19} strokeWidth={2} aria-hidden />
          {unreadCount > 0 && (
            <span aria-hidden className="absolute top-[11px] right-[12px] size-2 rounded-full bg-[#FF3B30] ring-2 ring-surface-2" />
          )}
        </button>
        {/* Tablet/desktop: burger on the right */}
        <div className="hidden shrink-0 sm:block">
          <BurgerMenu />
        </div>
      </div>
    </header>
  );
}
