// app/personal-year-card/page.tsx — the calculator hub.
// The tool computes a year card and links to its evergreen page (the 22 SEO pages
// in [slug]/). This page also carries the FAQ/explainer, which doubles as the
// body copy the tool page needs to rank. See docs/ROADMAP.md.

import type { Metadata } from "next";
import Link from "next/link";
import SiteNav from "../components/SiteNav";
import Footer from "../components/Footer";
import { SITE_URL } from "../../lib/site";
import { MAJORS, MAJOR_SLUGS, ELEMENT_BY_MAJOR } from "../../lib/almanac";
import { YEAR_CARD_FAQ } from "../../lib/yearCard";
import { serviceLd } from "../../lib/organizationSchema";
import YearCardCalculator from "./YearCardCalculator";
import sampleReading from "../../content/year-reading-sample.json";
import "./styles.css";

const CANONICAL = `${SITE_URL}/personal-year-card`;

// Title/description carry the current + next calendar year so the page shows up for
// "year card calculator 2026/2027"-style searches. Computed per request so the years
// roll forward on their own; no hardcoded year to go stale.
export async function generateMetadata(): Promise<Metadata> {
  const nowDate = new Date();
  const now = nowDate.getUTCFullYear();
  const next = now + 1;
  // In the year-ahead season (Oct–Dec), searchers want next year's card, so lead the
  // title and description with it; otherwise lead with the current year. Either way the
  // page targets the "tarot year card calculator <year>" variant (the calculator intent
  // is this hub's; the "<year> tarot year card" term stays the 2027 blog's).
  const inSeason = nowDate.getUTCMonth() >= 9;
  const leadYear = inSeason ? next : now;
  const otherYear = inSeason ? now : next;
  const title = `Tarot Year Card Calculator: Your Card for ${leadYear} & ${otherYear} | The Tarot Almanac`;
  const description = `Free tarot year card calculator. Find your card for ${leadYear} or ${otherYear} from your birthday: the Major Arcana card your year keeps coming back to. Read it early and work with it.`;
  return {
    title,
    description,
    alternates: { canonical: CANONICAL },
    openGraph: { title, description, url: CANONICAL, type: "website" },
  };
}

export default async function PersonalYearCardHub({
  searchParams,
}: {
  // Present only when resumed from the sign-in redirect in checkoutActions.ts, which
  // carries the calculator's inputs through so the result doesn't get dropped.
  searchParams: Promise<{ bm?: string; bd?: string; year?: string }>;
}) {
  const { bm, bd, year } = await searchParams;
  const resume = bm && bd && year ? { bm, bd, year } : undefined;
  const nowYear = new Date().getUTCFullYear();
  const nextYear = nowYear + 1;
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: YEAR_CARD_FAQ.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.link ? `${f.a} ${f.link.text}.` : f.a },
    })),
  };
  const yearReadingServiceLd = serviceLd({
    name: "Tarot year-ahead reading",
    description:
      "A full year-ahead tarot reading built from your year card: the twelve months that follow from it, the balance of elements across the year, and how your Bearing meets it.",
    url: `${SITE_URL}/personal-year-card/sample`,
    price: 15,
  });

  return (
    <>
      <SiteNav />
      <main className="pyc-wrap">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(yearReadingServiceLd) }} />

        <nav className="pyc-crumb">
          <Link href="/">Home</Link> · Personal Year Card
        </nav>

        <p className="pyc-eyebrow">Tarot Numerology · Year Card Calculator</p>
        <h1 className="pyc-h1">Your tarot year card</h1>
        <p className="pyc-lede">
          Every calendar year sets one Major Arcana card for you, drawn from your birthday through
          tarot numerology. It&rsquo;s the theme running under the whole year, the thing it keeps
          coming back to. Read it early so you can work with it intentionally. Find your card for{" "}
          {nowYear} below, or look ahead to {nextYear}.
        </p>

        <YearCardCalculator resume={resume} sampleTaste={sampleReading.sections.framing} />

        <p className="pyc-season" style={{ textAlign: "center", margin: "22px auto 0", maxWidth: 560, fontSize: 15, color: "var(--charcoal)" }}>
          The collective card for 2027 is Justice, the one everyone shares.{" "}
          <Link href="/blog/2027-tarot-year-card" style={{ color: "var(--indigo)" }}>
            See what a Justice year asks of everyone &rarr;
          </Link>
        </p>

        <section className="pyc-section">
          <h2>Every year card</h2>
          <p className="pyc-subhead">All twenty-two, and what each one asks of a year.</p>
          <div className="pyc-grid">
            {MAJOR_SLUGS.map((slug, i) => (
              <Link href={`/personal-year-card/${slug}`} key={slug}>
                <span className="pyc-glyph" style={{ color: `var(--${ELEMENT_BY_MAJOR[i]})` }}>
                  <svg viewBox="0 0 46 46" aria-hidden="true">
                    <use href={`#ma-${i}`} />
                  </svg>
                </span>
                <span>
                  <span className="nm">{MAJORS[i]}</span>
                </span>
              </Link>
            ))}
          </div>
        </section>

        <section className="pyc-section pyc-faq">
          <h2>How the year card works</h2>
          <p className="pyc-subhead">The what, the why, and what to do with it.</p>
          {YEAR_CARD_FAQ.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p className="ans">
                {f.a}
                {f.link && (
                  <>
                    {" "}
                    <Link href={f.link.href} style={{ color: "var(--indigo)" }}>
                      {f.link.text}
                    </Link>
                    .
                  </>
                )}
              </p>
            </details>
          ))}
        </section>

        {/* READER QUOTE — real proof right before the paid-reading teaser below. */}
        <div className="trust-solo" style={{ margin: "48px auto" }}>
          <div className="trust-card">
            <span className="trust-card-label">On the year card</span>
            <p className="trust-quote">
              &ldquo;I like having one card that frames the year without reducing the
              whole year to one idea.&rdquo;
            </p>
            <span className="trust-name">Valerie</span>
          </div>
        </div>

        <section className="pyc-teaser">
          <span className="eyebrow">The full year-ahead reading</span>
          <h2>Your whole year, month by month</h2>
          <p>
            The free card above is your year&rsquo;s theme. The full reading goes through the twelve
            months that follow from it, one step at a time, and pulls the whole year together. You can
            get one for yourself or give one as a gift.
          </p>
          <ul>
            <li>Your year wheel, with all twelve months laid out around your year card</li>
            <li>The balance of elements across your year, and what it asks of you</li>
            <li>A reading for each month, in the Almanac&rsquo;s voice</li>
            <li>How your Bearing meets the year, plus the skills and reflection questions it calls for</li>
          </ul>
          <p style={{ marginTop: 4 }}>
            <Link href="/personal-year-card/sample" style={{ color: "var(--indigo)", fontFamily: "var(--serif-sc)", letterSpacing: "0.1em", textTransform: "uppercase", fontSize: 13, textDecoration: "none" }}>
              See a sample reading &rarr;
            </Link>
          </p>
        </section>

        <p className="pyc-links">
          Related:{" "}
          <Link href="/blog/2027-tarot-year-card">the 2027 year card (Justice)</Link> ·{" "}
          <Link href="/blog/personal-year-number-tarot">your personal year number, explained</Link> ·{" "}
          <Link href="/personal-month-card">your month card</Link> ·{" "}
          <Link href="/bearing">your Bearing</Link> ·{" "}
          <Link href="/tarot-birth-card">your tarot birth card</Link> ·{" "}
          <Link href="/tarot-birth-chart">your birth chart</Link> ·{" "}
          <Link href="/tarot">all seventy-eight cards</Link> ·{" "}
          <Link href="/how-it-works">how the almanac works</Link>
        </p>
      </main>
      <Footer />
    </>
  );
}
