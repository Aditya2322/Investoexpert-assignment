"use client";

import Image from "next/image";
import { useState } from "react";
import Icon from "@/components/ui/Icon";
import { projectFilters, projects, type ProjectFilter } from "@/data/content";
import styles from "./FeaturedProjects.module.css";

export default function FeaturedProjects() {
  const [filter, setFilter] = useState<ProjectFilter>("Newest");
  const visible = projects.filter((project) => project.tags.includes(filter));

  return (
    <section className="section" aria-labelledby="projects-title">
      <div className="container">
        <div className={styles.head}>
          <div>
            <p className="eyebrow">Feature Projects</p>
            <h2 id="projects-title" className="title">Featured Project in Gurgaon <span aria-hidden="true" className={styles.caret}>▼</span></h2>
            <p className="lead">Curated opportunities matching your search.</p>
          </div>
          <div className={styles.filters} role="group" aria-label="Filter projects">
            {projectFilters.map((name) => (
              <button key={name} type="button" aria-pressed={filter === name} onClick={() => setFilter(name)}>{name}</button>
            ))}
          </div>
          <a href="#contact" className={styles.all}>View All Projects <Icon name="arrow" /></a>
        </div>

        <ul className={styles.grid}>
          {visible.map((project) => (
            <li key={project.name} className={`card ${styles.project}`}>
              <div className={styles.media}>
                <Image src={`/images/project-${projects.indexOf(project) + 1}.jpg`} alt={project.name} fill sizes="(max-width: 600px) 100vw, 280px" />
                <span>{project.badge}</span>
              </div>
              <div className={styles.body}>
                <h3>{project.name}</h3>
                <p className={styles.muted}>{project.location}</p>
                <p className={styles.price}>{project.price} <small>Onwards</small></p>
                <p className={styles.muted}>{project.config}</p>
                <p className={styles.meta}><span>Possession: {project.possession}</span><span className={styles.score}>Investment Score: {project.score}</span></p>
                <a href="#contact" className={`btn ${styles.details}`}>View Details <Icon name="arrow" /></a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
