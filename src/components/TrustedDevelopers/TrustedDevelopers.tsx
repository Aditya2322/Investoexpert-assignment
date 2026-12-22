import Image from "next/image";
import { developers } from "@/data/content";
import styles from "./TrustedDevelopers.module.css";

export default function TrustedDevelopers() {
  return (
    <section className={styles.strip} aria-label="Our trusted developers">
      <div className={`container ${styles.row}`}>
        <p className={styles.label}>OUR TRUSTED DEVELOPERS</p>
        <ul className={styles.list}>
          {developers.map((name, i) => (
            <li key={name}><Image src={`/images/dev-${i + 1}.png`} alt={name} width={96} height={50} /></li>
          ))}
          <li className={styles.more}>&amp; 50+ More</li>
        </ul>
      </div>
    </section>
  );
}
