import SearchPanel from "@/components/SearchPanel/SearchPanel";
import type { SearchQuery } from "@/types/search";
import styles from "./Hero.module.css";

const PHOTO_ALT = "A happy family sitting together on a blue sofa at home";

export default function Hero({ query, searched }: { query: SearchQuery; searched: boolean }) {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.media}>
        <picture>
          <source media="(min-width: 1100px)" srcSet="/images/hero.jpg" />
          {/* Art-directed crop below 1100px, so a plain <img> inside <picture> */}
          <img src="/images/hero-mobile.jpg" alt={PHOTO_ALT} fetchPriority="high" />
        </picture>
      </div>

      <div className={styles.inner}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>TRUSTED BY 10,000+ PROPERTY BUYERS</p>
          <h1 id="hero-title">
            <span className={styles.country}>India’s</span>
            <span className={styles.tagline}><em>#1</em> Real Estate Partner</span>
          </h1>
          <p className={styles.body}>
            We don&apos;t just help you find a property. From identifying high-potential opportunities to supporting you
            beyond the purchase, InvestoXpert brings the expertise needed to help you invest with confidence all across
            India.
          </p>
        </div>

        <div className={styles.search}>
          <SearchPanel initial={query} />
          {searched && (
            <p role="status" className={styles.status}>
              Searching {query.type.toLowerCase()} properties{query.q && ` for “${query.q}”`} ({query.mode})
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
