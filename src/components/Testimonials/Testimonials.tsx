"use client";

import Image from "next/image";
import { useState } from "react";
import Icon from "@/components/ui/Icon";
import { stories } from "@/data/content";
import styles from "./Testimonials.module.css";

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const story = stories[active];

  return (
    <section className={`section ${styles.section}`} aria-labelledby="stories-title">
      <div className={`container ${styles.layout}`}>
        <div className={styles.intro}>
          <p>VIDEO TESTIMONIALS</p>
          <h2 id="stories-title">Their Stories Say It Best</h2>
          <p>Hear from the families and investors who trusted us with one of life’s most important decisions.</p>
          <a href="#contact"><span><Icon name="play" /></span> Watch All Stories</a>
        </div>

        <div>
          <figure className={styles.feature} aria-live="polite">
            <div className={styles.video}>
              <Image src={`/images/story-${active + 1}.jpg`} alt={story.name} fill sizes="(max-width: 1100px) 100vw, 530px" />
              {/* Video files were not supplied, so this is a visual placeholder */}
              <span className={styles.play} aria-hidden="true"><Icon name="play" /></span>
            </div>
            <figcaption>
              {story.quote && <blockquote>“{story.quote}”</blockquote>}
              <p><strong>— {story.name}</strong><br /><em>{story.role || `InvestoXpert in ${story.city}`}</em></p>
            </figcaption>
          </figure>
          <div className={styles.dots}>
            {stories.map((item, i) => (
              <button key={item.name} type="button" aria-label={`Show story ${i + 1}`} aria-current={i === active} onClick={() => setActive(i)} />
            ))}
          </div>
        </div>

        <ul className={styles.list}>
          {stories.slice(1).map((item, i) => (
            <li key={item.name}>
              <button type="button" aria-pressed={active === i + 1} onClick={() => setActive(i + 1)}>
                <span className={styles.thumb}><Image src={`/images/story-${i + 2}.jpg`} alt="" width={99} height={95} /><Icon name="play" /></span>
                <span><strong>{item.name}</strong><small>InvestoXpert in <em>{item.city}</em></small></span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
