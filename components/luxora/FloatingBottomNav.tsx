"use client";

import { motion } from "motion/react";
import { CalendarDays, House, Map, UserRound, type LucideIcon } from "lucide-react";

export type Tab = "home" | "locations" | "appointments" | "profile";

export const TABS: { id: Tab; label: string; icon: LucideIcon }[] = [
  { id: "home", label: "Inicio", icon: House },
  { id: "locations", label: "Ubicaciones", icon: Map },
  { id: "appointments", label: "Visitas", icon: CalendarDays },
  { id: "profile", label: "Perfil", icon: UserRound },
];

type Props = {
  value: Tab;
  onChange: (t: Tab) => void;
};

export function FloatingBottomNav({ value, onChange }: Props) {
  return (
    <nav
      aria-label="Principal"
      className="pointer-events-none fixed inset-x-0 bottom-0 z-40 mx-auto max-w-[430px] px-2 pb-[calc(env(safe-area-inset-bottom)+8px)] sm:px-4 sm:pb-[calc(env(safe-area-inset-bottom)+12px)] lg:top-1.5 lg:bottom-auto lg:max-w-[460px] lg:pb-0"
    >
      <ul className="pointer-events-auto flex h-[64px] items-stretch lg:h-[58px] gap-1 rounded-[26px] border border-black/[0.06] bg-white/80 p-1.5 shadow-[0_10px_30px_-12px_rgba(0,0,0,0.22),0_1px_2px_rgba(0,0,0,0.04)] backdrop-blur-xl backdrop-saturate-150">
        {TABS.map(({ id, label, icon: Icon }) => {
          const active = id === value;
          return (
            <li key={id} className="flex flex-1">
              <button
                type="button"
                onClick={() => onChange(id)}
                aria-current={active ? "page" : undefined}
                className={`press relative flex w-full flex-col items-center justify-center gap-[3px] rounded-[20px] transition-colors duration-200 ${
                  active ? "text-accent" : "text-muted"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="tab-indicator"
                    aria-hidden
                    className="absolute inset-0 rounded-[20px] bg-accent/10"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  />
                )}
                <Icon size={21} strokeWidth={active ? 2.35 : 2} aria-hidden className="relative" />
                <span className="relative text-[10.5px] leading-none font-semibold tracking-[0.005em]">{label}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
