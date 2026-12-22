import styles from "./Consultation.module.css";

export default function Consultation() {
  return (
    <section className={styles.section} aria-labelledby="consult-title">
      <div className="container">
        <div className={styles.copy}>
          <p className={styles.kicker}>YOUR JOURNEY STARTS HERE</p>
          <h2 id="consult-title">Schedule a Free Consultation</h2>
          <p>A home is more than just a place, it’s where your story begins. We’re here to listen, guide, and make your dream home a reality, step by step.</p>
          <a href="#contact" className="btn">Contact Us</a>
        </div>
      </div>
    </section>
  );
}
