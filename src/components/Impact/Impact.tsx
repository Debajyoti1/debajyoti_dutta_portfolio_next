"use client";

import React from "react";
import Link from "next/link";
import { FiActivity, FiBriefcase, FiCpu, FiDatabase, FiPlayCircle } from "react-icons/fi";
import type { CaseStudy } from "@/data/data";
import styles from "./Impact.module.css";

interface ImpactProps {
  metrics: { value: string; label: string }[];
  caseStudies: CaseStudy[];
}

const ICONS = [FiCpu, FiPlayCircle, FiDatabase, FiActivity];

const Impact: React.FC<ImpactProps> = ({ metrics, caseStudies }) => {
  return (
    <section id="work" className="section-alt below-fold-section">
      <div className="site-container">
        <div className="section-header-center fade-up">
          <span className="section-kicker">Real-World Impact</span>
          <h2 className="section-title">
            What I&apos;ve <span className="gradient-text">Delivered</span>
          </h2>
          <p className="section-subtitle">
            Production systems engineered across Kibbcom, DJ Interactive Labs, and Cognizant — from enterprise HRMS and OTT streaming to healthcare order routing.
          </p>
        </div>

        <div className={`${styles.metricsRow} fade-up`}>
          {metrics.map((m) => (
            <div key={m.label} className={styles.metricCard}>
              <p className={styles.metricValue}>{m.value}</p>
              <p className={styles.metricLabel}>{m.label}</p>
            </div>
          ))}
        </div>

        <div className={`${styles.casesGrid} fade-up`}>
          {caseStudies.map((cs, index) => {
            const Icon = ICONS[index % ICONS.length];
            return (
              <article key={cs.title} className="ref-card tilt3d">
                <div className="ref-card-accent-bar" aria-hidden="true" />
                <div className={styles.caseHeader}>
                  <div className={styles.caseIcon} aria-hidden="true">
                    <Icon size={20} />
                  </div>
                  <div>
                    <h3 className={styles.caseTitle}>{cs.title}</h3>
                    <p className={styles.caseSub}>{cs.subtitle}</p>
                  </div>
                </div>

                <div className={styles.caseBlocks}>
                  <div>
                    <p className={styles.blockLabelProblem}>Problem</p>
                    <p className={styles.blockText}>{cs.problem}</p>
                  </div>
                  <div>
                    <p className={styles.blockLabelAction}>What I Did</p>
                    <p className={styles.blockText}>{cs.action}</p>
                  </div>
                  <div>
                    <p className={styles.blockLabelResult}>Result</p>
                    <p className={styles.blockText}>
                      <strong style={{ color: "#fff" }}>{cs.result}</strong>
                    </p>
                  </div>
                </div>

                <div className={styles.tagsFooter}>
                  {cs.tags.map((tag) => (
                    <span key={tag} className="pill-tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>

        <div className={`${styles.companyBanner} fade-up`} style={{ gap: "0.75rem", flexWrap: "wrap" }}>
          <Link href="/experience/" className={styles.companyPill}>
            <FiBriefcase size={16} style={{ color: "var(--primary-light)" }} aria-hidden="true" />
            <span>
              <strong>Kibbcom India Pvt. Ltd.</strong> · Senior Full Stack Developer · Jan 2026 – Present →
            </span>
          </Link>
          <Link href="/impact/" className={styles.companyPill} style={{ borderColor: "var(--accent)", color: "var(--accent)" }}>
            <span>Open Dedicated Impact &amp; Playbooks Page →</span>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Impact;
