import type { Metadata } from "next";
import styles from "./links.module.css";

export const metadata: Metadata = {
  title: "Links | Mohamed Raji",
  description: "Tools and resources from Mohamed Raji.",
};

// Add affiliate links here: { title: "Tool name", description: "What it does", url: "https://..." }
const links: { title: string; description: string; url: string }[] = [];

export default function LinksPage() {
  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <a className={styles.brand} href="/" aria-label="Mohamed Raji home">MR<span>.</span></a>
        <header className={styles.header}>
          <img className={styles.avatar} src="/mohamed-raji.jpg" alt="Mohamed Raji" />
          <p className={styles.kicker}>AI · CREATIVITY · DIGITAL BUSINESS</p>
          <h1>Mohamed Raji<span>.</span></h1>
          <p className={styles.intro}>A curated collection of tools and resources to help you create, learn and build online.</p>
        </header>
        <section className={styles.links} aria-label="Recommended tools and resources">
          <div className={styles.sectionHeader}><h2>Tools & resources</h2><span>THE COLLECTION</span></div>
          {links.length ? links.map(link => (
            <a className={styles.card} key={link.url} href={link.url} target="_blank" rel="noopener noreferrer sponsored">
              <span><strong>{link.title}</strong><small>{link.description}</small></span>
              <span className={styles.cardAction}>Explore</span>
            </a>
          )) : <div className={styles.empty}><strong>Something good is coming.</strong><p>My recommended tools and resources will be here soon.</p></div>}
        </section>
        <footer className={styles.footer}>
          <p>Some links on this page may be affiliate links. I may earn a commission at no extra cost to you.</p>
          <a href="/">mohamedraji.com</a>
        </footer>
      </div>
    </main>
  );
}