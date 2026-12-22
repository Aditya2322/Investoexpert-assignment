import Image from "next/image";
import Carousel from "@/components/Carousel/Carousel";
import Icon from "@/components/ui/Icon";
import SectionHeading from "@/components/ui/SectionHeading";
import { events } from "@/data/content";
import styles from "./Events.module.css";

export default function Events() {
  return (
    <section className="section" aria-labelledby="events-title">
      <div className={`container ${styles.layout}`}>
        <div>
          <SectionHeading id="events-title" eyebrow="PAST EVENTS" title="Meet, Learn & Grow Together" text="We bring homebuyers, investors, and experts together through events that help you learn, connect, and make better property decisions." />
          <a href="#contact" className={`btn ${styles.all}`}>View All Events <Icon name="arrow" /></a>
        </div>
        <Carousel label="events" className={styles.track}>
          {events.map((event, i) => (
            <article key={event.name} className={styles.event}>
              <Image src={`/images/event-${i + 1}.jpg`} alt="" fill sizes="320px" />
              <div>
                <h3>{event.name}</h3>
                <p>{event.city}</p>
                <p><Icon name="people" /> {event.attendees} Attendees</p>
              </div>
            </article>
          ))}
        </Carousel>
      </div>
    </section>
  );
}
