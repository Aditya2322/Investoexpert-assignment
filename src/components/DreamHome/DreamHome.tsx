import Image from "next/image";
import Icon from "@/components/ui/Icon";
import styles from "./DreamHome.module.css";

export default function DreamHome() {
  return (
    <section className={styles.section} aria-labelledby="dream-title">
      <div className={`container ${styles.layout}`}>
        <div>
          <h2 id="dream-title">Your Dream Home Is Just One Connection Away</h2>
          <p>A personalized experience, expert guidance, and the right opportunities, all connected to help you invest with confidence.</p>
          <a href="#contact" className={`btn ${styles.cta}`}>Connect With Us Now <Icon name="arrow" /></a>
        </div>
        <Image src="/images/dream-family.png" alt="Family holding a model house" width={420} height={294} />
      </div>
    </section>
  );
}
