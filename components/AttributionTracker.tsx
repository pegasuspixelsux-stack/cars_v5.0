"use client";

import { useEffect } from "react";
import { rememberLanding } from "@/lib/attribution";

/** Records the visitor's landing page for lead attribution (renders nothing). */
export function AttributionTracker() {
  useEffect(() => {
    rememberLanding();
  }, []);
  return null;
}
