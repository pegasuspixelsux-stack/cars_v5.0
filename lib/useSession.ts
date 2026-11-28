"use client";

import { useSyncExternalStore } from "react";
import { readSession, type Session } from "./session";

// Cookie-backed session for storefront UI (footer account card, Perfil tab).
let cache: { raw: string; session: Session | null } = { raw: "", session: null };

function snapshot(): Session | null {
  const raw = document.cookie;
  if (raw !== cache.raw) cache = { raw, session: readSession() };
  return cache.session;
}

function subscribe(cb: () => void) {
  // Cookies have no change event; re-check when the tab regains focus.
  window.addEventListener("focus", cb);
  document.addEventListener("visibilitychange", cb);
  return () => {
    window.removeEventListener("focus", cb);
    document.removeEventListener("visibilitychange", cb);
  };
}

/** Signed-in user (or null). Always null during SSR, so markup hydrates cleanly. */
export function useSessionUser(): Session | null {
  return useSyncExternalStore(subscribe, snapshot, () => null);
}
