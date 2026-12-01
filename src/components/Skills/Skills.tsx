"use client";

import React from "react";
import Link from "next/link";
import {
  FiArrowRight,
  FiAward,
  FiCloud,
  FiCode,
  FiCpu,
  FiDatabase,
  FiLayers,
  FiPlayCircle,
  FiShield,
  FiUsers,
} from "react-icons/fi";
import type { ExpertiseCard } from "@/data/data";
import styles from "./Skills.module.css";

interface SkillBar {
  name: string;
  progress: number;
  color: string;
}

interface ProficiencyGroup {
  group: string;
  items: string[];
}

interface SkillsProps {
  expertise: ExpertiseCard[];
  skills: SkillBar[];
  subjectProficiencies?: ProficiencyGroup[];
}

const ICON_MAP: Record<string, React.ReactNode> = {
  frontend: <FiLayers size={24} />,
  backend: <FiCode size={24} />,
  databases: <FiDatabase size={24} />,
  cloud: <FiCloud size={24} />,
  security: <FiShield size={24} />,
  dsa: <FiAward size={24} />,
  streaming: <FiPlayCircle size={24} />,
  architecture: <FiCpu size={24} />,
  leadership: <FiUsers size={24} />,
};

const Skills: React.FC<SkillsProps> = ({ expertise, skills, subjectProficiencies }) => {
  return (
    <section id="skills" className="section-alt below-fold-section">
      <div className="site-container">
        <div className="section-header-center fade-up">
          <span className="section-kicker">What I Do</span>
          <h2 className="section-title">
            Core <span className="gradient-text">Expertise</span>
          </h2>
          <p className="section-subtitle">
            Full-stack engineering, cloud infrastructure, streaming pipelines, system architecture, and leadership — the stack I ship with every day.
          </p>
        </div>

        <div className={`${styles.expertiseGrid} fade-up`}>
          {expertise.map((item) => {
            const isExternal = item.link?.url.startsWith("http");
            return (
              <article key={item.id} className="ref-card tilt3d">
                <div className="ref-card-accent-bar" aria-hidden="true" />
                <div className={styles.iconBox} aria-hidden="true">
                  {ICON_MAP[item.id] ?? <FiCode size={24} />}
                </div>
                <h3 className={styles.cardTitle}>{item.title}</h3>
                <p className={styles.cardDesc}>{item.description}</p>
                <div className={styles.tagsRow}>
                  {item.tags.map((tag) => (
                    <span key={tag} className="pill-tag">
                      {tag}
                    </span>
                  ))}
                </div>
                {item.link &&
                  (isExternal ? (
                    <a
                      href={item.link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.cardLink}
                    >
                      <span>{item.link.label}</span>
                      <FiArrowRight size={14} aria-hidden="true" />
                    </a>
                  ) : (
                    <Link href={item.link.url} className={styles.cardLink}>
                      <span>{item.link.label}</span>
                      <FiArrowRight size={14} aria-hidden="true" />
                    </Link>
                  ))}
              </article>
            );
          })}
        </div>

        <div className="fade-up">
          <div className={styles.barsHeading}>
            <span>Core Technology Proficiency</span>
            <Link href="/links/" style={{ fontSize: "0.84rem", color: "var(--accent)", fontWeight: 600 }}>
              View Verified Credentials &amp; Links →
            </Link>
          </div>
          <div className={styles.barsGrid}>
            {skills.map((skill) => (
              <div key={skill.name} className={styles.skillBarCard}>
                <div className={styles.skillBarTop}>
                  <span>{skill.name}</span>
                  <span className={styles.skillPct}>{skill.progress}%</span>
                </div>
                <div className={styles.track}>
                  <div
                    className={styles.fill}
                    style={{
                      width: `${skill.progress}%`,
                      background: `linear-gradient(90deg, ${skill.color}, var(--primary))`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {subjectProficiencies && subjectProficiencies.length > 0 && (
          <div className="fade-up" style={{ marginTop: "3.5rem" }}>
            <div className={styles.barsHeading}>
              <span>Full Technical &amp; CS Fundamentals Matrix</span>
              <Link href="/projects/" style={{ fontSize: "0.84rem", color: "var(--primary-light)", fontWeight: 600 }}>
                See Stack In Production Projects →
              </Link>
            </div>
            <div className={styles.barsGrid}>
              {subjectProficiencies.map((grp) => (
                <div key={grp.group} className={styles.skillBarCard}>
                  <h3 style={{ fontFamily: "var(--font-heading)", fontSize: "0.95rem", fontWeight: 700, color: "#fff", marginBottom: "0.75rem" }}>
                    {grp.group}
                  </h3>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
                    {grp.items.map((tech) => (
                      <span key={tech} className="pill-tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Skills;
