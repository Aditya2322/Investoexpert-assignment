"use client";

import { Children, useRef, useState } from "react";
import Icon from "@/components/ui/Icon";
import styles from "./Carousel.module.css";

interface Props { label: string; className?: string; step?: number; children: React.ReactNode }

// Scrolls when items overflow; when everything already fits, the arrows rotate the order instead.
export default function Carousel({ label, className, step = 1, children }: Props) {
  const track = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState(0);
  const items = Children.toArray(children);

  const move = (direction: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    if (el.scrollWidth - el.clientWidth > 8) {
      el.scrollBy({ left: direction * el.clientWidth * 0.8, behavior: "smooth" });
    } else {
      setOffset((current) => (current + direction * step + items.length) % items.length);
    }
  };

  return (
    <div className={styles.wrap}>
      <button type="button" data-arrow="prev" className={`${styles.arrow} ${styles.prev}`} onClick={() => move(-1)} aria-label={`Previous ${label}`}><Icon name="back" /></button>
      <div ref={track} className={`${styles.track} ${className ?? ""}`} role="region" aria-label={label} tabIndex={0}>
        {[...items.slice(offset), ...items.slice(0, offset)]}
      </div>
      <button type="button" data-arrow="next" className={`${styles.arrow} ${styles.next}`} onClick={() => move(1)} aria-label={`Next ${label}`}><Icon name="arrow" /></button>
    </div>
  );
}
