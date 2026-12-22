import ArticleCard from "@/components/ui/ArticleCard";
import SectionHeading from "@/components/ui/SectionHeading";
import { awards } from "@/data/content";
import styles from "./Awards.module.css";

export default function Awards() {
  return (
    <section className={`section ${styles.section}`} aria-labelledby="awards-title">
      <div className="container">
        <SectionHeading id="awards-title" eyebrow="AWARD & RECOGNITION" title="A Decade of Trust. A Legacy of Excellence." text="Our achievements are a reflection of the trust of our clients, the strength of our partnerships, and our commitment to raising industry standards." />
        <div className={styles.grid}>
          {awards.map((item, i) => <ArticleCard key={item.title} image={`/images/award-${i + 1}.jpg`} {...item} />)}
        </div>
        <a href="#contact" className={`btn ${styles.all}`}>Click here To View All</a>
      </div>
    </section>
  );
}
