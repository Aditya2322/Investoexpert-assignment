import Image from "next/image";
import Icon from "@/components/ui/Icon";
import { values } from "@/data/content";
import styles from "./Values.module.css";

export default function Values() {
  return (
    <section id="values" className={styles.section} aria-labelledby="values-title">
      <div className="container">
        <div className={styles.top}>
          <div>
            <h2 id="values-title">What We Stand For</h2>
            <p>Guiding every interaction, every relationship, every outcome.</p>
          </div>
          <Image src="/images/team.jpg" alt="The InvestoXpert team" width={618} height={402} />
        </div>
        <ul className={`card ${styles.values}`}>
          {values.map((value) => (
            <li key={value.title}>
              <Icon name={value.icon} />
              <h3>{value.title}</h3>
              <p>{value.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
