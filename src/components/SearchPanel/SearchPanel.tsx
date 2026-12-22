"use client";

import { useState } from "react";
import { MODES, PROPERTY_TYPES, type Mode, type SearchQuery } from "@/types/search";
import { ChevronIcon, SearchIcon, SparkleIcon } from "./icons";
import styles from "./SearchPanel.module.css";

const LABELS: Record<Mode, string> = { buy: "Buy", rent: "Rent", ai: "AI" };

export default function SearchPanel({ initial }: { initial: SearchQuery }) {
  const [mode, setMode] = useState<Mode>(initial.mode);

  return (
    // A real GET form: it works without JavaScript and the result URL is shareable
    <form action="/" method="get" role="search">
      <fieldset className={styles.tabs}>
        <legend className="srOnly">Search mode</legend>
        {MODES.map((value) => (
          <label key={value} className={styles.tab}>
            <input className="srOnly" type="radio" name="mode" value={value} checked={mode === value} onChange={() => setMode(value)} />
            {LABELS[value]}
            {value === "ai" && <SparkleIcon />}
          </label>
        ))}
      </fieldset>

      <div className={styles.card}>
        <label className={styles.type}>
          <span className={styles.label}>Type</span>
          <span className={styles.selectWrap}>
            <select name="type" defaultValue={initial.type}>
              {PROPERTY_TYPES.map((type) => <option key={type}>{type}</option>)}
            </select>
            <ChevronIcon />
          </span>
        </label>

        <label className={styles.where}>
          <span className={styles.label}>Where</span>
          <span className={styles.inputWrap}>
            <SearchIcon />
            <input
              type="search"
              name="q"
              defaultValue={initial.q}
              maxLength={100}
              placeholder={mode === "ai" ? "Ask AI about your ideal property..." : "Search by location, project, builder, PIN code, or ask AI..."}
            />
            <SparkleIcon />
          </span>
        </label>

        <button type="submit" className={styles.submit}>Browse Properties</button>
      </div>
    </form>
  );
}
