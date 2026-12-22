import Image from "next/image";
import Icon from "@/components/ui/Icon";
import { steps } from "@/data/content";
import styles from "./Journey.module.css";

export default function Journey() {
  return (
    <section className={`section ${styles.section}`} aria-labelledby="journey-title">
      <div className="container">
        <div className={styles.banner}>
          <div>
            <p className={styles.kicker}>OUR INVESTMENT JOURNEY</p>
            <h2 id="journey-title">Buy Your Dream Home with Confidence</h2>
            <p>Finding the right home doesn’t have to be complicated. Our team guides you from property search to home ownership.</p>
          </div>
          <Image src="/images/journey.jpg" alt="Advisor discussing a project model with a couple" width={580} height={348} />
        </div>

        <div className={styles.intro}>
          <h3>OUR COMMITMENT. YOUR GROWTH.</h3>
          <p>Our experts guide you through every stage with clear advice, honest support, and complete transparency.</p>
        </div>

        <ol className={styles.timeline}>
          {steps.map((step, i) => (
            <li key={step.title}>
              <Image className={styles.photo} src={`/images/step-${i + 1}.jpg`} alt="" width={450} height={221} />
              <div className={styles.step}>
                <span className={styles.bubble}><Icon name={step.icon} /></span>
                <span className={styles.number} aria-hidden="true">0{i + 1}</span>
                <div>
                  <h4>{step.title}</h4>
                  <strong>{step.subtitle}</strong>
                  <p>{step.text}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
