"use client";

import { useEffect } from "react";

// Prototype "A": a gentle floating-card enhancement for the /tarot grid.
// Layered ON TOP of the real, server-rendered <a> grid as pure progressive
// enhancement — it only sets inline transforms on existing card links, so the
// markup, the links, and SEO are untouched. Three subtle motions, all composited:
//   - idle drift      (each card breathes on its own slow sine)
//   - cursor parallax (the whole field leans toward the pointer, by card depth)
//   - hover lift       (a card rises + scales as you reach for it — "pick me")
// Runs only on fine pointers with motion allowed, so touch/mobile and anyone with
// prefers-reduced-motion get the plain static grid. Kept deliberately small in
// amplitude to stay in the site's calm, engraved register (not a kinetic playground).
export default function CardFieldMotion() {
  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;

    const cards = Array.from(
      document.querySelectorAll<HTMLElement>("[data-card-field] a"),
    );
    if (cards.length === 0) return;

    // Stable per-card motion params for this mount.
    const p = cards.map(() => ({
      depthX: 3 + Math.random() * 5, // px of cursor parallax
      depthY: 3 + Math.random() * 5,
      amp: 2 + Math.random() * 3, // px of idle float
      period: 5200 + Math.random() * 4200, // ms per float cycle
      phase: Math.random() * Math.PI * 2,
      hover: 0, // target lift (0/1)
      lift: 0, // eased lift
    }));

    // Pointer, normalized to viewport center (-1..1), eased toward target.
    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;
    const onMove = (e: PointerEvent) => {
      tx = (e.clientX / window.innerWidth) * 2 - 1;
      ty = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    const cleanups: Array<() => void> = [];
    cards.forEach((card, i) => {
      const on = () => {
        p[i].hover = 1;
      };
      const off = () => {
        p[i].hover = 0;
      };
      card.addEventListener("pointerenter", on);
      card.addEventListener("pointerleave", off);
      card.style.willChange = "transform";
      cleanups.push(() => {
        card.removeEventListener("pointerenter", on);
        card.removeEventListener("pointerleave", off);
      });
    });

    let raf = 0;
    let running = true;
    const start = performance.now();

    const frame = (now: number) => {
      if (!running) return;
      cx += (tx - cx) * 0.06;
      cy += (ty - cy) * 0.06;
      const t = now - start;
      for (let i = 0; i < cards.length; i++) {
        const c = p[i];
        c.lift += (c.hover - c.lift) * 0.15;
        const floatY = Math.sin((t / c.period) * Math.PI * 2 + c.phase) * c.amp;
        const x = cx * c.depthX;
        const y = cy * c.depthY + floatY + c.lift * -8;
        const scale = 1 + c.lift * 0.05;
        cards[i].style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) scale(${scale.toFixed(3)})`;
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    // Pause the loop when the tab is hidden, to spend no cycles in the background.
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
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("visibilitychange", onVis);
      cleanups.forEach((fn) => fn());
      cards.forEach((card) => {
        card.style.transform = "";
        card.style.willChange = "";
      });
    };
  }, []);

  return null;
}
