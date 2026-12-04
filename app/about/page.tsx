import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SiteNav from "../components/SiteNav";
import Footer from "../components/Footer";
import { getPostMeta } from "@/lib/blog";
import styles from "./page.module.css";

const SITE = "https://www.tarotalmanac.com";

export const metadata: Metadata = {
  title: "About | The Tarot Almanac",
  description:
    "Why The Tarot Almanac exists: a deterministic tarot system born from a lifelong pull between structure and the unstructured, logic and intuition. Tarot numerology, where the math meets who you are today.",
  alternates: { canonical: `${SITE}/about` },
};

export default function AboutPage() {
  const numerologyPost = getPostMeta("what-is-tarot-numerology");

  return (
    <>
      {/* This page's one non-standard asset: a cursive signature font, used nowhere
          else, so it's loaded here rather than via next/font in the root layout. */}
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Mrs+Saint+Delafield&display=swap" />
      <SiteNav />

      <main>
      <article className={styles.article}>
        <div className={styles.crumb}>
          <Link href="/">Home</Link>
        </div>

        <header className={styles.postHead}>
          <svg className={styles.postMark} viewBox="0 0 56 56" width="34" height="34" aria-hidden="true">
            <path d="M28 7 L32.5 23.5 L49 28 L32.5 32.5 L28 49 L23.5 32.5 L7 28 L23.5 23.5 Z" fill="var(--indigo)" />
          </svg>
          <span className={styles.postEyebrow}>About</span>
          <h1>Why I&rsquo;m making this</h1>
          <p className={styles.postStandfirst}>On picking and choosing, and creating a balanced system.</p>
        </header>

        <div className={styles.body}>
          <p>
            An astrologer once told me my sun and moon sit opposite each other in my chart, a permanent
            pull between structure and the unstructured, by design. My daily life runs on logic, the
            masculine, the yang. I work in tech&ndash;a super masculine space. Tarot has always been the
            pull back to yin. Yet it&rsquo;s taken me awhile to admit that it&rsquo;s not just the party
            trick I sometimes pretended it was. It&rsquo;s actually the way into a real conversation, the
            way a new friend tells you their hopes or fears before they&rsquo;d normally say them out loud,
            the way every card turns out to have a silver lining if you sit with it.
          </p>
          <p>
            Surprisingly, it&rsquo;s from the Mormon side of my family that my first Tarot cards were passed
            down, when I was 11. I loved the cards even before I knew what they stood for. The soft edge of
            the pack and the way I could reshuffle to get a better answer&ndash;ha. But at some point, I found
            myself even more intrigued by the cycle and story and system of Tarot.
          </p>
          <p>
            The Almanac is the place my sun and moon stopped taking turns. The math is mathing: systems
            thinking, deterministic, checkable. But it&rsquo;s also all of that meeting you and who you are
            today, your intuition, that first reaction you have to a card before you read its
            &ldquo;actual&rdquo; meaning. It&rsquo;s tarot numerology, with all that entails.
          </p>
          <p>
            I don&rsquo;t know if I believe in fate. I do think we get a choice, every day, about what we do
            with what we&rsquo;re handed.
          </p>
        </div>

        <div className={styles.closing}>
          <p>The card doesn&rsquo;t change. I do.</p>
        </div>

        <div className={styles.signoff}>
          <p>With more curiosity than certainty,</p>
          <span className={styles.sigName}>Tali</span>
        </div>

        <div className={styles.founder}>
          <Image
            src="/tali-headshot.jpg"
            alt="Tali Beesley"
            width={512}
            height={640}
            className={styles.founderPhoto}
          />
          <div>
            <span className={styles.founderName}>Tali Beesley</span>
            <p className={styles.founderBio}>
              Founder of The Tarot Almanac. Based in the US.{" "}
              <a href="https://www.linkedin.com/in/talibeesley" target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
            </p>
          </div>
        </div>

        <div className={styles.endmark}>
          <svg viewBox="0 0 56 56" fill="currentColor" width="13" height="13" aria-hidden="true">
            <path d="M28 7 L32.5 23.5 L49 28 L32.5 32.5 L28 49 L23.5 32.5 L7 28 L23.5 23.5 Z" />
          </svg>
        </div>

        <div className={styles.keep}>
          <div className={styles.keepH}>Keep reading</div>
          <Link className={styles.keepPost} href="/how-it-works">
            <span className={styles.kt}>How It Works</span>
            <span className={styles.kd}>
              The plain-language math behind every card, with a worked example you can check yourself.
            </span>
          </Link>
          {numerologyPost && (
            <Link className={styles.keepPost} href={`/blog/${numerologyPost.slug}`}>
              <span className={styles.kt}>{numerologyPost.title}</span>
              <span className={styles.kd}>{numerologyPost.indexTeaser}</span>
            </Link>
          )}
        </div>
      </article>
      </main>

      <Footer />
    </>
  );
}
