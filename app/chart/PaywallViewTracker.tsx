"use client";

import { useEffect, useRef } from "react";
import { trackFormSubmit } from "@/lib/analytics";

// Instrumentation (2026-11-25): fires once when the chart paywall (#unlock, which
// carries the $12 price + Buy) actually scrolls into view. Lets the funnel separate
// "never saw the price" (scrolled off above the paywall — the suspected main leak,
// since on mobile the paywall sits ~3.5 screens down) from "saw $12 and didn't buy"
// (a real price/desire objection). Renders only in the locked preview (!unlocked);
// on a paid view #unlock doesn't exist, so the observer never attaches and it no-ops.
// Uses the SAME trigger as StickyUnlockBar's hide logic, so "saw the paywall" means
// the same thing in both places. Device-agnostic (the sticky bar's own observer is
// mobile-only), so desktop previewers are counted too.
export default function PaywallViewTracker() {
  const firedRef = useRef(false);

  useEffect(() => {
    const paywall = document.getElementById("unlock");
    if (!paywall || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting) && !firedRef.current) {
          firedRef.current = true;
          trackFormSubmit("chart_buy_cta_viewed");
          io.disconnect();
        }
      },
      // Match StickyUnlockBar: count the paywall as "reached" once its top edge is
      // 35% up from the bottom of the viewport.
      { rootMargin: "0px 0px -35% 0px" },
    );
    io.observe(paywall);
    return () => io.disconnect();
  }, []);

  return null;
}
