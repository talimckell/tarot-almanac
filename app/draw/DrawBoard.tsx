"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import styles from "./draw.module.css";

export type DrawFace = { keywords: string[]; body: string; affirmation: string };
export type DrawCard = {
  slug: string;
  name: string;
  arcana: "major" | "minor";
  element: string; // lowercase, for var(--element)
  glyphId: string; // sprite symbol id (ma-N or suit-xxx)
  label: string; // XVIII / Three / etc.
  essence: string;
  upright: DrawFace;
  reversed: DrawFace;
};

const FAN = 7;
const CENTER = (FAN - 1) / 2;

function EightStar({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 56 56" fill="currentColor" aria-hidden="true">
      <path d="M28 7 L32.5 23.5 L49 28 L32.5 32.5 L28 49 L23.5 32.5 L7 28 L23.5 23.5 Z" />
    </svg>
  );
}

export default function DrawBoard({ cards }: { cards: DrawCard[] }) {
  const [picked, setPicked] = useState<number | null>(null);
  const [result, setResult] = useState<{ card: DrawCard; reversed: boolean } | null>(null);

  // Stable per-slot fan + idle params. Deterministic (index-based, not Math.random)
  // so the server and client render identical values — no hydration mismatch.
  const slots = useMemo(
    () =>
      Array.from({ length: FAN }, (_, i) => ({
        off: i - CENTER, // -3..3
        adip: Math.abs(i - CENTER),
        dur: (6.2 + ((i * 1.7) % 3)).toFixed(2), // 6.2..9.2s, varied per card
        delay: (-((i * 1.3) % 4)).toFixed(2), // staggered starts
      })),
    [],
  );

  function pick(i: number) {
    if (picked !== null) return;
    const card = cards[Math.floor(Math.random() * cards.length)];
    const reversed = Math.random() < 0.5;
    setResult({ card, reversed });
    setPicked(i);
  }

  function again() {
    setPicked(null);
    setResult(null);
  }

  const face = result ? (result.reversed ? result.card.reversed : result.card.upright) : null;

  return (
    <div className={styles.wrap}>
      <div className={styles.intro}>
        <span className={styles.eyebrow}>A free draw</span>
        <h1>Pull a card</h1>
        <p className={styles.tone}>
          The Almanac is fixed. But sometimes you just want to <em>pull a card</em>. Draw one from
          the deck and sit with what it carries, upright or reversed.
        </p>
      </div>

      <div className={`${styles.stage} ${picked !== null ? styles.picked : ""}`}>
        {slots.map((s, i) => {
          const chosen = picked === i;
          const style = {
            "--off": String(s.off),
            "--adip": String(s.adip),
            "--dur": `${s.dur}s`,
            "--delay": `${s.delay}s`,
            "--tx": `${s.off * 58}px`,
            "--rot": `${s.off * 7}deg`,
          } as React.CSSProperties;
          return (
            <button
              key={i}
              type="button"
              className={`${styles.slot} ${picked !== null ? (chosen ? styles.chosen : styles.other) : ""}`}
              style={style}
              onClick={() => pick(i)}
              disabled={picked !== null && !chosen}
              aria-label={picked === null ? "Pull a card" : undefined}
            >
              <span className={styles.floatWrap}>
                <span className={styles.flip}>
                  <span className={`${styles.face} ${styles.back}`}>
                    <span className={styles.backFrame} />
                    <EightStar className={`${styles.backStar} ${styles.sm} ${styles.top}`} />
                    <EightStar className={styles.backStar} />
                    <EightStar className={`${styles.backStar} ${styles.sm} ${styles.bot}`} />
                  </span>
                  <span
                    className={`${styles.face} ${styles.front} ${result?.reversed ? styles.rev : ""}`}
                  >
                    {chosen && result && (
                      <span className={styles.frontInner}>
                        <span className={styles.fnum}>{result.card.label}</span>
                        <svg
                          className={styles.fglyph}
                          viewBox="0 0 46 46"
                          style={{ color: `var(--${result.card.element})` }}
                          aria-hidden="true"
                        >
                          <use href={`#${result.card.glyphId}`} />
                        </svg>
                        <span className={styles.fname}>{result.card.name}</span>
                      </span>
                    )}
                  </span>
                </span>
              </span>
            </button>
          );
        })}
        {picked === null && <p className={styles.prompt}>Pick a card</p>}
      </div>

      {result && face && (
        <div className={styles.reveal} key={result.card.slug + String(result.reversed)}>
          <span className={`${styles.orient} ${result.reversed ? styles.rev : styles.up}`}>
            {result.reversed ? "Reversed" : "Upright"}
          </span>
          <h2>{result.card.name}</h2>
          {face.keywords.length > 0 && <p className={styles.kw}>{face.keywords.join(" · ")}</p>}
          {face.affirmation && <p className={styles.quote}>&ldquo;{face.affirmation}&rdquo;</p>}
          <p className={styles.body}>{face.body || result.card.essence}</p>
          <div className={styles.actions}>
            <Link className={styles.readLink} href={`/tarot/${result.card.slug}`}>
              Read the full {result.card.name} &rarr;
            </Link>
            <button type="button" className={styles.again} onClick={again}>
              Pull another card
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
