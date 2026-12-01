"use client";

import React from "react";
import Link from "next/link";
import type { ProjectItem } from "@/data/data";
import styles from "./Projects.module.css";

interface ProjectsProps {
  projects: ProjectItem[];
}

const Projects: React.FC<ProjectsProps> = ({ projects }) => {
  return (
    <section id="projects" className="section-dark below-fold-section">
      <div className="site-container">
        <div className="section-header-center fade-up">
          <span className="section-kicker">Projects &amp; Open Source</span>
          <h2 className="section-title">
            What I&apos;ve <span className="gradient-text">Built</span>
          </h2>
          <p className="section-subtitle">
            Live full-stack applications, multi-service platforms, Rust systems tools, and containerized API benchmarks — every project linked directly to live demos and source code.
          </p>
        </div>

        <div className={`${styles.grid} fade-up`}>
          {projects.map((project) => (
            <article key={project.title} className="ref-card tilt3d">
              <div className="ref-card-accent-bar" aria-hidden="true" />
              <span className={styles.category}>{project.category}</span>
              <h3 className={styles.title}>{project.title}</h3>
              <p className={styles.desc}>{project.description}</p>

              <ul className={styles.bullets}>
                {project.bullets.map((b) => (
                  <li key={b} className={styles.bulletItem}>
                    <svg width="14" height="14" className={styles.bulletIcon} aria-hidden="true">
                      <use href="#ic-check-circle" />
                    </svg>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              <div className={styles.tagsRow}>
                {project.tags.map((tag) => (
                  <span key={tag} className="pill-tag">
                    {tag}
                  </span>
                ))}
              </div>

              <div className={styles.linksFooter}>
                {project.links.map((lnk) => (
                  <a
                    key={lnk.url}
                    href={lnk.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={lnk.kind === "live" ? styles.linkBtnLive : styles.linkBtnRepo}
                  >
                    <svg width={lnk.kind === "live" ? 11 : 13} height={lnk.kind === "live" ? 11 : 13} aria-hidden="true">
                      <use href={lnk.kind === "live" ? "#ic-ext" : "#ic-github"} />
                    </svg>
                    <span>{lnk.label}</span>
                  </a>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className={`${styles.moreReposBanner} fade-up`} style={{ display: "flex", justifyContent: "center", flexWrap: "wrap", gap: "0.85rem" }}>
          <Link href="/projects/" className="btn-pill-accent">
            <span>Open Dedicated Projects Page →</span>
          </Link>
          <a
            href="https://github.com/Debajyoti1?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-pill-ghost"
          >
            <svg width="17" height="17" aria-hidden="true">
              <use href="#ic-github" />
            </svg>
            <span>Browse All 60+ Repositories on GitHub →</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
