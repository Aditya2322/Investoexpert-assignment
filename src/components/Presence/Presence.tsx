import Image from "next/image";
import Icon from "@/components/ui/Icon";
import SectionHeading from "@/components/ui/SectionHeading";
import { contact, offices, stats } from "@/data/content";
import styles from "./Presence.module.css";

export default function Presence() {
  return (
    <section className="section" aria-labelledby="presence-title">
      <div className="container">
        <div className={styles.head}>
          <SectionHeading id="presence-title" eyebrow="OUR PRESENCE" title="Across Cities. United by Expertise." />
          <p className="lead">Our growing presence across India allows us to deliver local market insights and personalized support wherever your real estate journey takes you.</p>
        </div>

        <ul className={styles.grid}>
          {offices.map((office, i) => (
            <li key={office.city} className={`card ${styles.office}`}>
              <div className={styles.media}>
                <Image src={`/images/office-${i + 1}.jpg`} alt={office.city} width={271} height={159} />
                <span>{office.badge}</span>
              </div>
              <div className={styles.body}>
                <h3>{office.city}</h3>
                <address>
                  <p><Icon name="pin" />{office.address}</p>
                  <p><Icon name="clock" />{contact.hours}</p>
                  <a href={`tel:${contact.tel}`}><Icon name="phone" />{contact.phone}</a>
                  <a href={`mailto:${contact.email}`}><Icon name="mail" />{contact.email}</a>
                </address>
                <div className={styles.actions}>
                  <a className={`btn ${styles.outline}`} href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(office.address)}`} target="_blank" rel="noreferrer">View On Maps <Icon name="pin" /></a>
                  <a className="btn" href={`mailto:${contact.email}?subject=${encodeURIComponent(`Appointment - ${office.city}`)}`}>Book Appointment</a>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <ul className={styles.stats}>
          {stats.map((stat) => (
            <li key={stat.label}>
              <Icon name={stat.icon} />
              <p>{stat.value && <strong>{stat.value}</strong>}<span>{stat.label}</span><small>{stat.note}</small></p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
