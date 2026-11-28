"use client";

import Link from "next/link";
import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";
import { BurgerMenu } from "./MenuDrawer";
import { SiteFooter } from "./SiteFooter";

/** Shared storefront shell for content pages: header (logo + burger), page header, footer. */
export function PageShell({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow?: string;
  title: string;
  intro?: ReactNode;
  children: ReactNode;
}) {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-dvh bg-white">
        <header className="sticky top-0 z-40 border-b border-black/[0.06] bg-white/85 backdrop-blur-[12px]">
          <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-2 sm:px-6 lg:px-8">
            <Link href="/" className="flex h-11 items-center px-0 text-[18px] font-extrabold tracking-[0.08em] text-ink">
              LUXORA
            </Link>
            <div className="flex items-center gap-1">
              <Link href="/#catalog" className="press hidden h-11 items-center rounded-full px-4 text-[14.5px] font-medium text-ink hover:bg-surface-2 sm:flex">
                Ver autos
              </Link>
              <BurgerMenu />
            </div>
          </div>
        </header>

        <main className="mx-auto max-w-[1200px] px-2 pt-4 pb-[calc(env(safe-area-inset-bottom)+32px)] sm:px-6 sm:pt-12 lg:px-8">
          <div className="max-w-[720px]">
            {eyebrow && <p className="text-[12px] font-semibold tracking-[0.16em] text-muted uppercase sm:text-[13px]">{eyebrow}</p>}
            <h1 className="mt-1.5 text-[32px] leading-[1.1] font-extrabold tracking-[-0.03em] text-ink sm:text-[42px] lg:text-[48px]">{title}</h1>
            {intro && <div className="mt-2 sm:mt-3 text-[16px] leading-relaxed text-muted sm:text-[17px]">{intro}</div>}
          </div>
          <div className="mt-4 sm:mt-10">{children}</div>
          <SiteFooter />
        </main>
      </div>
    </MotionConfig>
  );
}

/** White card with the shared hairline border. */
export function Panel({ className = "", children }: { className?: string; children: ReactNode }) {
  return <div className={`rounded-[22px] border border-black/[0.06] bg-white ${className}`}>{children}</div>;
}
