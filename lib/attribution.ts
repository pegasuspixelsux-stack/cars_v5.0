"use client";

/**
 * Lead attribution: remembers the first page a visitor landed on in this
 * browser session (plus UTM tags, if any) so leads can be traced back to the
 * pages and campaigns that generate appointments and sales.
 */
const KEY = "luxora:landing";

/** Call once per page load (see <AttributionTracker />). First landing wins for the session. */
export function rememberLanding() {
  try {
    if (sessionStorage.getItem(KEY)) return;
    sessionStorage.setItem(KEY, location.pathname + location.search);
  } catch {
    // storage unavailable (private mode) — attribution falls back to the current page
  }
}

export function getAttribution(): { landingPath: string; sourcePath: string } {
  const sourcePath = typeof location === "undefined" ? "" : location.pathname;
  let landingPath = "";
  try {
    landingPath = sessionStorage.getItem(KEY) ?? "";
  } catch {
    landingPath = "";
  }
  return { landingPath: (landingPath || sourcePath).slice(0, 300), sourcePath: sourcePath.slice(0, 300) };
}
