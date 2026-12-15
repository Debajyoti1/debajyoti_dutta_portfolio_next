"use client";

import React from "react";
import Link from "next/link";
import { FaCode, FaExternalLinkAlt, FaGithub, FaLinkedinIn } from "react-icons/fa";
import { FiCheck, FiTrendingUp } from "react-icons/fi";
import styles from "./About.module.css";

interface AboutProps {
  description: string;
  descriptionSecondary: string;
  image: string;
  highlights: { title: string; sub: string }[];
  priority?: boolean;
}

const PROFILE_LINKS = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/debajyoti-dutta/", icon: "linkedin" },
  { label: "GitHub", href: "https://github.com/Debajyoti1", icon: "github" },
  { label: "LeetCode", href: "https://leetcode.com/u/debajyoti1/", icon: "code" },
  { label: "HackerRank 5★", href: "https://www.hackerrank.com/profile/debajyotidutta_2", icon: "code" },
  { label: "CodeChef 3★", href: "https://www.codechef.com/users/debajyotidutta", icon: "code" },
  { label: "GeeksforGeeks", href: "https://auth.geeksforgeeks.org/user/debajyotidutta", icon: "code" },
  { label: "MERN Resume", href: "/docs/DebajyotiDutta_MERN_React_Node.pdf", icon: "ext" },
];

const About: React.FC<AboutProps> = ({
  description,
  descriptionSecondary,
  image,
  highlights,
  priority = false,
}) => {
  return (
    <section id="about" className={`section-dark${priority ? "" : " below-fold-section"}`}>
      <div className="site-container">
        <div className={styles.grid}>
          <div className={`${styles.photoColumn} fade-up`}>
            <div className={`${styles.photoFrame} glow-purple`}>
              <img
                src={image}
                srcSet="/images/debajyoti-dutta-560.webp 560w, /images/debajyoti-dutta.webp 960w"
                sizes="(max-width: 767px) calc(100vw - 2.5rem), 520px"
                alt="Debajyoti Dutta — Senior Full Stack Developer and Cloud Engineer in Bangalore (MERN, PERN, Next.js, Node.js, Python, Rust, Docker, AWS & Azure AZ-400)"
                width={960}
                height={1050}
                fetchPriority={priority ? "high" : undefined}
                className={styles.photoImg}
                loading={priority ? "eager" : "lazy"}
                decoding="async"
              />
              <div className={styles.photoGradient} aria-hidden="true" />
            </div>

            <div className={styles.statFloat}>
              <div className={styles.statIconWrap} aria-hidden="true">
                <FiTrendingUp size={24} />
              </div>
              <div>
                <p className={styles.statNumber}>~50%</p>
                <p className={styles.statLabel}>API Latency Reduced</p>
              </div>
            </div>
          </div>

          <div className="fade-up">
            <span className="section-kicker">About Debajyoti Dutta</span>
            <h2 className="section-title">
              Debajyoti Dutta — <br />
              <span className="gradient-text">Full Stack Architect</span>
            </h2>

            <p className={styles.bodyText}>{description}</p>
            <p className={styles.bodyText}>{descriptionSecondary}</p>

            <div className={styles.highlightsGrid}>
              {highlights.map((item) => (
                <div key={item.title} className={styles.highlightItem}>
                  <span className={styles.checkCircle} aria-hidden="true">
                    <FiCheck size={14} />
                  </span>
                  <div>
                    <h3 className={styles.highlightTitle}>{item.title}</h3>
                    <p className={styles.highlightSub}>{item.sub}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className={styles.profileLinksRow} aria-label="Developer profiles">
              {PROFILE_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel={link.href.startsWith("http") ? "me noopener noreferrer" : "noopener noreferrer"}
                  className="pill-tag pill-tag-link"
                >
                  {link.icon === "linkedin" && <FaLinkedinIn size={11} aria-hidden="true" />}
                  {link.icon === "github" && <FaGithub size={11} aria-hidden="true" />}
                  {link.icon === "code" && <FaCode size={11} aria-hidden="true" />}
                  {link.icon === "ext" && <FaExternalLinkAlt size={10} aria-hidden="true" />}
                  <span>{link.label}</span>
                </a>
              ))}
              <Link href="/about/" className="pill-tag pill-tag-link" style={{ borderColor: "var(--accent)", color: "var(--accent)" }}>
                Full About &amp; Skills Page →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
