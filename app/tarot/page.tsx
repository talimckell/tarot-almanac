import type { Metadata } from "next";
import Link from "next/link";
import SiteNav from "../components/SiteNav";
import Footer from "../components/Footer";
import ChartCtaButton from "../components/ChartCtaButton";
import CardFieldMotion from "../components/CardFieldMotion";
import { MAJORS, MAJOR_SLUGS, RANKS, ELEMENT_BY_MAJOR, SUIT_BY_ELEMENT, type Element } from "../../lib/almanac";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "The Cards: All 78 Tarot Card Meanings | The Tarot Almanac",
  description:
    "Every card in the tarot, all 78: the 22 Major Arcana and the four suits. Browse the full deck and read each card's meaning, upright and reversed.",
  alternates: {
    canonical: "https://tarotalmanac.com/tarot",
  },
};

const ELEMENT_CLASS: Record<Element, string> = {
  fire: styles.elFire,
  water: styles.elWater,
  air: styles.elAir,
  earth: styles.elEarth,
};

const SUIT_ELEMENT_CLASS: Record<Element, string> = {
  fire: styles.suitFire,
  water: styles.suitWater,
  air: styles.suitAir,
  earth: styles.suitEarth,
};

// The suits, in the order the deck is presented: Wands, Cups, Swords, Pentacles.
const SUIT_ORDER: Element[] = ["fire", "water", "air", "earth"];

function Glyph({ symbolId, small }: { symbolId: string; small?: boolean }) {
  return (
    <span className={small ? `${styles.cglyph} ${styles.small}` : styles.cglyph}>
      <svg aria-hidden="true">
        <use href={`#${symbolId}`} />
      </svg>
    </span>
  );
}

export default function TarotIndexPage() {
  return (
    <>
      <SiteNav current="tarot" />

      <main>
      <div className={styles.wrap}>
        <header className={styles.hero}>
          <span className={styles.eyebrow}>The Cards</span>
          <h1>All seventy-eight</h1>
          <p className={styles.deck}>
            The whole tarot: twenty-two Major Arcana that hold the shape of
            things, and four suits of fourteen that carry the texture. Every
            card, with its meaning upright and reversed.
          </p>
          <p style={{ marginTop: 12 }}>
            <Link
              href="/draw"
              style={{ fontFamily: "var(--serif-sc)", fontSize: 13, letterSpacing: "0.08em", color: "var(--indigo)" }}
            >
              Or pull one at random &rarr;
            </Link>
          </p>
        </header>

        {/* MAJORS */}
        <div className={styles.secthead}>
          <h2>The Major Arcana</h2>
          <p className={styles.sub}>Twenty-two cards, the Fool&rsquo;s Journey from 0 to 21.</p>
        </div>
        <div className={styles.cgrid} data-card-field>
          {MAJORS.map((name, i) => (
            <Link
              key={name}
              className={`${styles.ccard} ${ELEMENT_CLASS[ELEMENT_BY_MAJOR[i]]}`}
              href={`/tarot/${MAJOR_SLUGS[i]}`}
            >
              <Glyph symbolId={`ma-${i}`} />
              <span className={styles.cnum}>{i}</span>
              <span className={styles.cname}>{name}</span>
            </Link>
          ))}
        </div>

        {/* MINORS */}
        <div className={styles.secthead}>
          <h2>The Minor Arcana</h2>
          <p className={styles.sub}>Fifty-six cards across four suits, each tied to an element.</p>
        </div>
        {SUIT_ORDER.map((element) => {
          const suit = SUIT_BY_ELEMENT[element];
          const suitSlug = suit.toLowerCase();
          const elementLabel = element.charAt(0).toUpperCase() + element.slice(1);
          return (
            <section className={styles.suitsec} key={suit}>
              <div className={`${styles.suithead} ${SUIT_ELEMENT_CLASS[element]}`}>
                <span className={styles.suitmark}>
                  <svg aria-hidden="true">
                    <use href={`#suit-${suitSlug}`} />
                  </svg>
                </span>
                <h2>{suit}</h2>
                <span className={styles.suitel}>{elementLabel}</span>
              </div>
              <div className={`${styles.cgrid} ${styles.minors}`} data-card-field>
                {RANKS.map((rank) => (
                  <Link
                    key={rank}
                    className={`${styles.ccard} ${ELEMENT_CLASS[element]}`}
                    href={`/tarot/${rank.toLowerCase()}-of-${suitSlug}`}
                  >
                    <Glyph symbolId={`suit-${suitSlug}`} small />
                    <span className={styles.cname}>{rank}</span>
                  </Link>
                ))}
              </div>
            </section>
          );
        })}

        <aside className={styles.chartAside}>
          <span className={styles.asideEyebrow}>Your seven cards</span>
          <p>
            The full deck holds the cards. Seven of them are yours, determined by the day you
            were born. Your natal chart brings them together into a single pattern: who you are,
            the world you were born into, and the Bearing that connects the two.
          </p>
          <ChartCtaButton variant="onDark" label="See your natal chart &rarr;" margin="22px 0 0" />
        </aside>

        <CardFieldMotion />
      </div>
      </main>

      <Footer />
    </>
  );
}
