import type { Metadata } from "next";
import SiteNav from "../components/SiteNav";
import Footer from "../components/Footer";
import { SITE_URL } from "@/lib/site";
import { getAllCards } from "@/lib/cards";
import DrawBoard, { type DrawCard } from "./DrawBoard";

const TITLE = "Pull a Card | The Tarot Almanac";
const DESCRIPTION =
  "The Almanac is fixed. But sometimes you just want to pull a card. Draw one from the deck, upright or reversed, and read what it carries.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}/draw` },
  openGraph: { title: TITLE, description: DESCRIPTION, url: `${SITE_URL}/draw`, type: "website" },
};

export default function DrawPage() {
  // Slim, client-safe shape: just what the reveal needs. Upright maps to the
  // card's "gift" face, reversed to its "shadow" face (authored content reused).
  const cards: DrawCard[] = getAllCards().map((c) => ({
    slug: c.slug,
    name: c.name,
    arcana: c.arcana,
    element: c.element,
    glyphId: c.arcana === "major" ? `ma-${c.majorIndex}` : `suit-${(c.meta.suit ?? "").toLowerCase()}`,
    label: c.arcana === "major" ? c.numberLabel ?? "" : c.meta.rankName ?? "",
    essence: c.essence,
    upright: { keywords: c.gift.keywords ?? [], body: c.gift.body ?? "", affirmation: c.gift.affirmation ?? "" },
    reversed: { keywords: c.shadow.keywords ?? [], body: c.shadow.body ?? "", affirmation: c.shadow.affirmation ?? "" },
  }));

  return (
    <>
      <SiteNav />
      <main>
        <DrawBoard cards={cards} />
      </main>
      <Footer />
    </>
  );
}
