import type { Metadata } from "next";
import Link from "next/link";
import SiteNav from "./components/SiteNav";
import Footer from "./components/Footer";

export const metadata: Metadata = {
  title: "Not found | The Tarot Almanac",
};

export default function NotFound() {
  return (
    <>
      <SiteNav />
      <main style={{ maxWidth: 560, margin: "0 auto", padding: "84px 20px 110px", textAlign: "center" }}>
        <span
          style={{
            fontFamily: "var(--serif-sc)",
            fontSize: 12,
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: "var(--label)",
            display: "block",
            marginBottom: 14,
          }}
        >
          Page not found
        </span>
        <h1
          style={{
            fontFamily: "var(--serif)",
            fontWeight: 400,
            fontSize: "clamp(30px, 6vw, 44px)",
            lineHeight: 1.1,
            color: "var(--ink)",
            margin: "0 0 16px",
          }}
        >
          This page isn&rsquo;t in the deck.
        </h1>
        <p
          style={{
            fontFamily: "var(--serif)",
            fontSize: 19,
            lineHeight: 1.5,
            color: "var(--charcoal)",
            margin: "0 auto 30px",
            maxWidth: "34ch",
          }}
        >
          Whatever you were after has wandered off. While you&rsquo;re here, pull a card.
        </p>
        <Link
          href="/draw"
          style={{
            display: "inline-block",
            fontFamily: "var(--serif-sc)",
            fontSize: 14,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            color: "var(--stone)",
            background: "var(--indigo)",
            border: "1px solid var(--indigo)",
            padding: "14px 30px",
            textDecoration: "none",
          }}
        >
          Pull a card &rarr;
        </Link>
        <p style={{ marginTop: 22, fontSize: 14, color: "var(--label)" }}>
          Or head back <Link href="/" style={{ color: "var(--indigo)" }}>home</Link>.
        </p>
      </main>
      <Footer />
    </>
  );
}
