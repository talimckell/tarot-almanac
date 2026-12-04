"use client";

import { useEffect } from "react";

// Prototype "A", v2 — proximity response, no drift.
// The grid is STILL by default (no idle float, no parallax — nothing that moves on
// its own, so nothing to make you seasick). As the cursor passes, the cards within a
// small radius gently scale up, biggest nearest the pointer and easing out with
// distance, like a wake that follows your hand. Pure progressive enhancement layered
// on the real <a> grid: it only sets inline transforms, so markup/links/SEO are
// untouched. Fine-pointer + motion-allowed only; touch and prefers-reduced-motion get
// the plain static grid. Pauses when the tab is hidden.
export default function CardFieldMotion() {
  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;

    const cards = Array.from(
      document.querySelectorAll<HTMLElement>("[data-card-field] a"),
    );
    if (cards.length === 0) return;

    const RADIUS = 300; // px of influence — wide enough that a cluster responds, not one card
    const MAX = 0.12; // peak extra scale for a card right under the pointer

    // Document-space centers, cached (recomputed on resize). Cards never move now,
    // so this avoids per-frame getBoundingClientRect / layout thrash.
    let centers: Array<{ x: number; y: number }> = [];
    const measure = () => {
      centers = cards.map((card) => {
        const r = card.getBoundingClientRect();
        return {
          x: r.left + window.scrollX + r.width / 2,
          y: r.top + window.scrollY + r.height / 2,
        };
      });
    };
    measure();
    // Mount can fire before the final layout (fonts, reflow), which would leave the
    // cached centers shifted. Re-measure next frame, after settle, on load and resize.
    // Centers are document-space, so scrolling never invalidates them.
    requestAnimationFrame(measure);
    const settle = window.setTimeout(measure, 500);
    window.addEventListener("load", measure);
    window.addEventListener("resize", measure);

    const cur = cards.map(() => 1); // eased current scale per card
    let active = false;
    let clientX = 0;
    let clientY = 0;

    const onMove = (e: PointerEvent) => {
      active = true;
      clientX = e.clientX;
      clientY = e.clientY;
    };
    const onLeave = () => {
      active = false;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    window.addEventListener("blur", onLeave);

    let raf = 0;
    let running = true;

    const frame = () => {
      if (!running) return;
      const mx = clientX + window.scrollX;
      const my = clientY + window.scrollY;
      for (let i = 0; i < cards.length; i++) {
        let target = 1;
        if (active) {
          const c = centers[i];
          const dx = c.x - mx;
          const dy = c.y - my;
          const d = Math.hypot(dx, dy);
          if (d < RADIUS) {
            // linear falloff: 1 at the pointer, 0 at the radius edge — a gentle
            // gradient so the cluster around the cursor grows, biggest at center.
            const f = 1 - d / RADIUS;
            target = 1 + MAX * f;
          }
        }
        cur[i] += (target - cur[i]) * 0.2;
        const s = cur[i];
        if (s > 1.002) {
          cards[i].style.transform = `scale(${s.toFixed(3)})`;
          cards[i].style.zIndex = String(Math.round((s - 1) * 1000));
        } else {
          cards[i].style.transform = "";
          cards[i].style.zIndex = "";
        }
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    const onVis = () => {
      if (document.hidden) {
        running = false;
        cancelAnimationFrame(raf);
      } else if (!running) {
        running = true;
        raf = requestAnimationFrame(frame);
      }
    };
    document.addEventListener("visibilitychange", onVis);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      window.clearTimeout(settle);
      window.removeEventListener("load", measure);
      window.removeEventListener("resize", measure);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("blur", onLeave);
      document.removeEventListener("visibilitychange", onVis);
      cards.forEach((card) => {
        card.style.transform = "";
        card.style.zIndex = "";
      });
    };
  }, []);

  return null;
}
