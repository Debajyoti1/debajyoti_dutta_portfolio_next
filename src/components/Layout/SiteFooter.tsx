"use client";

import React from "react";
import Link from "next/link";
import { FaCode, FaFacebookF, FaFilePdf, FaGithub, FaLinkedinIn } from "react-icons/fa";
import { FiMail } from "react-icons/fi";
import styles from "@/components/Contact/Contact.module.css";

interface SiteFooterProps {
  email: string;
  socials: {
    github: string;
    linkedin: string;
    facebook: string;
    leetcode: string;
    hackerrank: string;
    codechef: string;
    geeksforgeeks: string;
  };
  onOpenTerminal: () => void;
  showCtaBanner?: boolean;
}

const SiteFooter: React.FC<SiteFooterProps> = ({
  email,
  socials,
  onOpenTerminal,
  showCtaBanner = true,
}) => {
  return (
    <>
      {showCtaBanner && (
        <section className={`${styles.ctaBanner} below-fold-section`}>
          <div className={styles.ctaGlowLeft} aria-hidden="true" />
          <div className={styles.ctaGlowRight} aria-hidden="true" />
          <div className="site-container">
            <div className={styles.ctaInner}>
              <h2 className={styles.ctaTitle}>
                Let&apos;s Build Something <br />
                Great Together.
              </h2>
              <p className={styles.ctaDesc}>
                Whether you&apos;re hiring Debajyoti Dutta as a Senior Full Stack Engineer, scaling web &amp; mobile products, or cutting API latency — I&apos;d love to connect.
              </p>
              <div className={styles.ctaButtons}>
                <a
                  href={socials.linkedin}
                  target="_blank"
                  rel="me noopener noreferrer"
                  className={styles.btnWhite}
                >
                  <FaLinkedinIn size={16} aria-hidden="true" />
                  <span>Connect on LinkedIn</span>
                </a>
                <Link href="/contact/" className="btn-pill-accent">
                  <span>Contact Me</span>
                </Link>
                <a
                  href="/docs/DebajyotiDutta_MERN_React_Node.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-pill-ghost"
                >
                  <FaFilePdf size={15} aria-hidden="true" />
                  <span>Download Resume</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      )}

      <footer className={`${styles.footer} below-fold-section`}>
        <div className="site-container">
          <div className={styles.footerGrid}>
            <div>
              <div className={styles.footerBrand}>
                <span className={styles.footerMonogram} aria-hidden="true">DD</span>
                <span style={{ fontFamily: "var(--font-heading)", fontSize: "1.25rem", fontWeight: 700 }}>
                  Debajyoti <span style={{ fontWeight: 400, color: "var(--accent)" }}>Dutta</span>
                </span>
              </div>
              <p className={styles.footerDesc}>
                Senior Full Stack Developer &amp; Cloud Engineer building scalable MERN/PERN systems, React Native apps, and Azure/AWS/GCP cloud infrastructure.
              </p>
              <div className={styles.footerBadges}>
                <span className="pill-tag">
                  <svg width={12} height={12} style={{ color: "var(--accent)" }} aria-hidden="true">
                    <use href="#ic-check-circle" />
                  </svg>
                  AZ-400 Expert
                </span>
                <span className="pill-tag">
                  <svg width={12} height={12} style={{ color: "var(--accent)" }} aria-hidden="true">
                    <use href="#ic-check-circle" />
                  </svg>
                  MERN / PERN
                </span>
                <span className="pill-tag">
                  <svg width={12} height={12} style={{ color: "var(--accent)" }} aria-hidden="true">
                    <use href="#ic-check-circle" />
                  </svg>
                  500+ DSA
                </span>
              </div>
            </div>

            <div>
              <h2 className={styles.footerHeading}>Pages &amp; Guides</h2>
              <ul className={styles.footerList}>
                <li><Link href="/" className={styles.footerLink}>Home</Link></li>
                <li><Link href="/about/" className={styles.footerLink}>About &amp; Skills</Link></li>
                <li><Link href="/impact/" className={styles.footerLink}>Impact &amp; Case Studies</Link></li>
                <li><Link href="/projects/" className={styles.footerLink}>Projects &amp; Live Apps</Link></li>
                <li><Link href="/experience/" className={styles.footerLink}>Experience &amp; Education</Link></li>
                <li><Link href="/blog/" className={styles.footerLink}>Engineering Blog</Link></li>
                <li><Link href="/blog/monitor-docker-container-resource-usage/" className={styles.footerLink}>Docker Resource Monitoring</Link></li>
                <li><Link href="/blog/docker-compose-health-checks-explained/" className={styles.footerLink}>Docker Compose Health Checks</Link></li>
                <li><Link href="/blog/configure-docker-log-rotation-production/" className={styles.footerLink}>Docker Log Rotation Guide</Link></li>
                <li><Link href="/blog/mastering-microservices-nodejs-express-docker-best-practices/" className={styles.footerLink}>Node &amp; Docker Microservices</Link></li>
                <li><Link href="/blog/exploring-benefits-containerization-docker-full-stack-developers/" className={styles.footerLink}>Docker Containerization Guide</Link></li>
                <li><Link href="/blog/10-proven-strategies-cut-nodejs-api-latency-50-percent-production/" className={styles.footerLink}>Cut Node.js Latency 50%</Link></li>
                <li><Link href="/blog/redux-toolkit-state-management-production-guide/" className={styles.footerLink}>Redux &amp; RTK Guide</Link></li>
                <li><Link href="/contact/" className={styles.footerLink}>Contact &amp; FAQ</Link></li>
                <li><Link href="/links/" className={styles.footerLink}>Complete Links Hub</Link></li>
              </ul>
            </div>

            <div>
              <h2 className={styles.footerHeading}>Live Apps &amp; Repos</h2>
              <ul className={styles.footerList}>
                <li>
                  <a href="https://file.debajyotidutta.com/" target="_blank" rel="noopener noreferrer" className={styles.footerLink}>
                    File Sharing App ↗
                  </a>
                </li>
                <li>
                  <a href="https://ht.debajyotidutta.com/" target="_blank" rel="noopener noreferrer" className={styles.footerLink}>
                    Habit Tracker App ↗
                  </a>
                </li>
                <li>
                  <a href="https://url.debajyotidutta.com/" target="_blank" rel="noopener noreferrer" className={styles.footerLink}>
                    URL Shortener App ↗
                  </a>
                </li>
                <li>
                  <a href="https://github.com/Debajyoti1/resume-ai-platform" target="_blank" rel="noopener noreferrer" className={styles.footerLink}>
                    Resume AI Platform ↗
                  </a>
                </li>
                <li>
                  <a href="https://github.com/Debajyoti1/PortScanner-Rust" target="_blank" rel="noopener noreferrer" className={styles.footerLink}>
                    PortScanner-Rust ↗
                  </a>
                </li>
                <li>
                  <a href="/docs/DebajyotiDutta_MERN_React_Node.pdf" target="_blank" rel="noopener noreferrer" className={styles.footerLink}>
                    Resume (PDF) ↗
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h2 className={styles.footerHeading}>Connect &amp; Profiles</h2>
              <ul className={styles.footerList}>
                <li>
                  <a href={socials.linkedin} target="_blank" rel="me noopener noreferrer" className={styles.footerLink}>
                    <FaLinkedinIn size={13} aria-hidden="true" /> LinkedIn
                  </a>
                </li>
                <li>
                  <a href={socials.github} target="_blank" rel="me noopener noreferrer" className={styles.footerLink}>
                    <FaGithub size={13} aria-hidden="true" /> GitHub
                  </a>
                </li>
                <li>
                  <a href={socials.leetcode} target="_blank" rel="me noopener noreferrer" className={styles.footerLink}>
                    <FaCode size={13} aria-hidden="true" /> LeetCode
                  </a>
                </li>
                <li>
                  <a href={socials.hackerrank} target="_blank" rel="me noopener noreferrer" className={styles.footerLink}>
                    <FaCode size={13} aria-hidden="true" /> HackerRank (5★)
                  </a>
                </li>
                <li>
                  <a href={socials.codechef} target="_blank" rel="me noopener noreferrer" className={styles.footerLink}>
                    <FaCode size={13} aria-hidden="true" /> CodeChef (3★)
                  </a>
                </li>
                <li>
                  <a href={socials.geeksforgeeks} target="_blank" rel="me noopener noreferrer" className={styles.footerLink}>
                    <FaCode size={13} aria-hidden="true" /> GeeksforGeeks
                  </a>
                </li>
                <li>
                  <a href={socials.facebook} target="_blank" rel="me noopener noreferrer" className={styles.footerLink}>
                    <FaFacebookF size={13} aria-hidden="true" /> Facebook
                  </a>
                </li>
                <li>
                  <a href={`mailto:${email}`} className={styles.footerLink}>
                    <FiMail size={13} aria-hidden="true" /> {email}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className={styles.footerBottom}>
            <p className={styles.copyright}>
              &copy; {new Date().getFullYear()} Debajyoti Dutta (debajyotidutta.com). All rights reserved.
            </p>
            <button type="button" onClick={onOpenTerminal} className={styles.termHintBtn}>
              psst… press <kbd className={styles.termHintKbd}>~</kbd> for a terminal
            </button>
            <div style={{ display: "flex", gap: "1.25rem" }}>
              <Link href="/links/" className={styles.footerLink}>All Links</Link>
              <a href="/llms.txt" className={styles.footerLink}>llms.txt</a>
              <a href="/sitemap.xml" className={styles.footerLink}>Sitemap</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default SiteFooter;
