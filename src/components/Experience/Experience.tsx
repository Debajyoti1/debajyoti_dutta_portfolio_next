"use client";

import React from "react";
import type { ExperienceItem } from "@/data/data";
import styles from "./Experience.module.css";

interface ExperienceProps {
  experience: ExperienceItem[];
}

const Experience: React.FC<ExperienceProps> = ({ experience }) => {
  return (
    <section id="experience" className="section-dark below-fold-section">
      <div className="site-container">
        <div className="section-header-center fade-up">
          <span className="section-kicker">Career Timeline</span>
          <h2 className="section-title">
            5+ Years of <span className="gradient-text">Experience</span>
          </h2>
          <p className="section-subtitle">
            Progression from Intern to Senior Full Stack Developer — shipping enterprise platforms, mentoring teams, and automating cloud delivery.
          </p>
        </div>

        <div className={`${styles.timeline} fade-up`}>
          {experience.map((item) => (
            <article key={`${item.company}-${item.duration}`} className={styles.item}>
              <span className={styles.dot} aria-hidden="true" />
              <div className="ref-card">
                <div className="ref-card-accent-bar" aria-hidden="true" />
                <div className={styles.cardTop}>
                  <div>
                    <h3 className={styles.role}>{item.role}</h3>
                    <p className={styles.company}>{item.company}</p>
                  </div>
                  <span className={styles.duration}>{item.duration}</span>
                </div>
                <p className={styles.desc}>{item.description}</p>
                <ul className={styles.highlights}>
                  {item.highlights.map((hl) => (
                    <li key={hl} className={styles.highlightRow}>
                      <svg className={styles.bulletIcon} width={14} height={14} aria-hidden="true">
                        <use href="#ic-check-circle" />
                      </svg>
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
