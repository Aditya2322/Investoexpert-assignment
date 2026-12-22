import Image from "next/image";
import Icon from "@/components/ui/Icon";
import { contact, faqs } from "@/data/content";
import styles from "./Faq.module.css";

// No client JS: the accordion is native <details>.
export default function Faq() {
  return (
    <section className={styles.section} aria-labelledby="faq-title">
      <div className={styles.top}>
        <div className={styles.copy}>
          <p className={styles.kicker}>FREQUENTLY ASKED QUESTIONS</p>
          <h2 id="faq-title">Every Great Investment Starts With <em>A Conversation</em></h2>
          <p>Whether you’re buying your first home or expanding your portfolio, connect with our advisors to discover opportunities aligned with your goals.</p>
          <div className={styles.actions}>
            <a className="btn" href={`mailto:${contact.email}?subject=Free%20consultation`}><Icon name="calendar" /> SCHEDULE A FREE CONSULTATION <Icon name="arrow" /></a>
            <a className={`btn ${styles.grey}`} href={`tel:${contact.tel}`}><Icon name="phone" /> TALK TO AN INVESTMENT ADVISOR</a>
          </div>
        </div>
        <div className={styles.photo}>
          <Image src="/images/faq.jpg" alt="Advisors meeting with clients" fill sizes="(max-width: 1000px) 100vw, 45vw" />
        </div>
      </div>

      <div className={`container ${styles.panel}`}>
        <div className={styles.aside}>
          <span aria-hidden="true">?</span>
          <div>
            <h3>Still have questions?</h3>
            <p>Explore Answers To Some Of The Most Common Queries From Investors Like You.</p>
            <a href="#contact">VIEW ALL FAQs <Icon name="arrow" /></a>
          </div>
        </div>
        <div className={styles.list}>
          {faqs.map((faq) => (
            <details key={faq.question} name="faq">
              <summary>{faq.question}</summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
