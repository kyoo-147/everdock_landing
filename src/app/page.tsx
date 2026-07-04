import type { Metadata } from "next";
import styles from "./page.module.css";
import { DashboardPreview } from "../components/dashboard-preview/dashboard-preview";
import { Globe } from "lucide-react";

export const metadata: Metadata = {
  title: "Everdock Preview",
  description: "Landing page concept with an interactive multi-agent product preview.",
};

export default function Home() {
  return (
    <main className={styles.page}>
      <div className={styles.backdrop} aria-hidden="true" />

      <header className={styles.topbar}>
        <nav className={styles.nav}>
          <div className={styles.brand}>Everdock</div>
          <div className={styles.links}>
            <a href="#research">Research</a>
            <a href="#products">Products</a>
            <a href="#business">Business</a>
            <a href="#developers">Developers</a>
            <a href="#company">Company</a>
            <a href="#foundation">Foundation</a>
          </div>
          <div className={styles.auth}>
            <a className={styles.ghostButton} href="#login">
              Log in
            </a>
            <button className={styles.primaryButton} type="button">
              Try ChatGPT
            </button>
          </div>
        </nav>
      </header>

      <section className={styles.hero}>
        <div className={styles.badge} aria-hidden="true">
          <img src="/logos/codex.svg" alt="Everdock Logo" style={{ width: 56, height: 56, objectFit: "contain", objectPosition: "center" }} />
        </div>
        <h1 className={styles.title}>Everdock</h1>
        <p className={styles.subtitle}>
          Your remote AI work server for Codex, Claude Code, Antigravity, and more.
        </p>
        <div className={styles.actions}>
          <button className={styles.primaryButton} type="button">
            Download for Windows
          </button>
          <button className={styles.secondaryButton} type="button">
            Explore Everdock
          </button>
        </div>
        <div className={styles.platforms} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
          <Globe style={{ width: 16, height: 16, color: 'rgba(16, 17, 26, 0.45)' }} />
          <span style={{ borderBottom: 'none', margin: 0, padding: 0 }}>Available on your server, from anywhere.</span>
        </div>
      </section>

      <section className={styles.previewSection} aria-label="Product preview">
        <DashboardPreview mode="embedded" />
      </section>
    </main>
  );
}
