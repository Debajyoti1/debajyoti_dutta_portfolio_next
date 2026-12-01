"use client";

import React from "react";
import { FiBookOpen, FiExternalLink } from "react-icons/fi";
import type { EducationItem } from "@/data/data";
import styles from "./Education.module.css";

interface EducationProps {
  education: EducationItem[];
}

const Education: React.FC<EducationProps> = ({ education }) => {
  return (
    <section id="education" className="section-alt below-fold-section">
      <div className="site-container">
        <div className="section-header-center fade-up">
          <span className="section-kicker">Academic Foundation</span>
          <h2 className="section-title">
            Computer Science <span className="gradient-text">Education</span>
          </h2>
        </div>

        <div className={`${styles.grid} fade-up`}>
          {education.map((item) => (
            <article key={item.degree} className="ref-card">
              <div className="ref-card-accent-bar" aria-hidden="true" />
              <div className={styles.icon} aria-hidden="true">
                <FiBookOpen size={20} />
              </div>
              <h3 className={styles.degree}>{item.degree}</h3>
              {item.institutionUrl ? (
                <a
                  href={item.institutionUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${styles.institution} ${styles.institutionLink}`}
                >
                  <span>{item.institution}</span>
                  <FiExternalLink size={12} aria-hidden="true" />
                </a>
              ) : (
                <p className={styles.institution}>{item.institution}</p>
              )}
              <span className={styles.duration}>{item.duration}</span>
              <p className={styles.desc}>{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
