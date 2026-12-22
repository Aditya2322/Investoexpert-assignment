import Image from "next/image";
import Icon from "@/components/ui/Icon";
import SectionHeading from "@/components/ui/SectionHeading";
import { markets } from "@/data/content";
import styles from "./Markets.module.css";

export default function Markets() {
  return (
    <section className={`section ${styles.section}`} aria-labelledby="markets-title">
      <div className="container">
        <div className={styles.head}>
          <SectionHeading id="markets-title" eyebrow="Explore Market" title="Fastest Growing Real Estate Markets in India" />
          <p className="lead">Explore high potential cities driving India’s real estate growth and investment returns.</p>
        </div>
        <ul className={styles.grid}>
          {markets.map(({ city, price }, i) => (
            <li key={city} className={`card ${styles.city}`}>
              <Image src={`/images/city-${i + 1}.jpg`} alt={`${city} skyline`} width={216} height={123} sizes="(max-width: 600px) 50vw, 220px" />
              <div>
                <h3>{city}</h3>
                <p>Avg Price <strong>₹ {price}/</strong> sq. ft.</p>
                <a href="#contact">Explore {city} <Icon name="arrow" /></a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
