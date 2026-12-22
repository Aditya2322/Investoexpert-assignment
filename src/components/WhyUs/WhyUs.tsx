import Icon from "@/components/ui/Icon";
import SectionHeading from "@/components/ui/SectionHeading";
import { reasons } from "@/data/content";
import styles from "./WhyUs.module.css";

export default function WhyUs() {
  return (
    <section className={`section ${styles.section}`} aria-labelledby="why-title">
      <div className={`container ${styles.layout}`}>
        <div>
          <SectionHeading id="why-title" eyebrow="WHY INVESTOXPERT" title="Why Thousands Trust InvestoXpert" text="Backed by market expertise, trusted partnerships, and a client-first approach, we help investors make informed real estate decisions with confidence." />
          <a href="#values" className={styles.more}>Know more about us <Icon name="arrow" /></a>
        </div>
        <ul className={styles.grid}>
          {reasons.map((reason) => (
            <li key={reason.title} className="card">
              <span style={{ background: reason.tint, color: reason.color }}><Icon name={reason.icon} /></span>
              <h3>{reason.title}</h3>
              <p>{reason.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
