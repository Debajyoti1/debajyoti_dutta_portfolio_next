"use client";

import React, { useState } from "react";
import Link from "next/link";
import { portfolioData, type CertificationItem, type LinkItem } from "@/data/data";
import styles from "./Certifications.module.css";

interface CertificationsProps {
  certifications?: CertificationItem[];
  allLinks?: LinkItem[];
  showLinksDirectory?: boolean;
}

const CATEGORIES: { id: "all" | LinkItem["category"]; label: string }[] = [
  { id: "all", label: "All Links" },
  { id: "page", label: "Pages" },
  { id: "live", label: "Live Apps" },
  { id: "social", label: "Social & Contact" },
  { id: "coding", label: "Coding Profiles" },
  { id: "cert", label: "Certifications" },
  { id: "github", label: "GitHub Repos" },
  { id: "resume", label: "Resumes" },
];

const IconUse: React.FC<{ id: string; size?: number; style?: React.CSSProperties }> = ({
  id,
  size = 14,
  style,
}) => (
  <svg width={size} height={size} aria-hidden="true" style={style}>
    <use href={`#${id}`} />
  </svg>
);

const CATEGORY_ICON_ID: Record<LinkItem["category"], string> = {
  page: "ic-layers",
  live: "ic-globe",
  github: "ic-github",
  coding: "ic-code",
  cert: "ic-award",
  resume: "ic-pdf",
  social: "ic-share",
};

const Certifications: React.FC<CertificationsProps> = ({
  certifications = portfolioData.certifications,
  allLinks = portfolioData.allLinks,
  showLinksDirectory = true,
}) => {
  const [filter, setFilter] = useState<"all" | LinkItem["category"]>("all");
  const [copiedUrl, setCopiedUrl] = useState<string | null>(null);

  const visibleLinks =
    filter === "all" ? allLinks : allLinks.filter((item) => item.category === filter);

  const copyLink = async (url: string) => {
    const fullUrl = url.startsWith("/") ? `${window.location.origin}${url}` : url;
    try {
      await navigator.clipboard.writeText(fullUrl);
      setCopiedUrl(url);
      setTimeout(() => setCopiedUrl(null), 1800);
    } catch {
      // Clipboard blocked in non-secure context; no-op
    }
  };

  return (
    <section id="certifications" className="section-alt below-fold-section">
      <div className="site-container">
        <div className="section-header-center fade-up">
          <span className="section-kicker">Verified Credentials</span>
          <h2 className="section-title">
            Certifications &amp; <span className="gradient-text">Accomplishments</span>
          </h2>
          <p className="section-subtitle">
            Microsoft Azure Expert &amp; Associate credentials, competitive programming milestones, and verified coursework.
          </p>
        </div>

        <div className={`${styles.certsGrid} fade-up`}>
          {certifications.map((cert) => (
            <article key={cert.title} className={styles.certCard}>
              <div className={styles.certTop}>
                <span className={styles.certIcon} aria-hidden="true">
                  <IconUse id="ic-award" size={18} />
                </span>
                <span className={styles.certBadge}>{cert.badge}</span>
              </div>

              <h3 className={styles.certTitle}>{cert.title}</h3>
              <p className={styles.certIssuer}>{cert.issuer}</p>

              <div className={styles.certActions}>
                <a
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.certLink}
                >
                  <span>Verify Credential</span>
                  <IconUse id="ic-ext" size={11} />
                </a>
                {cert.secondaryLink && (
                  <a
                    href={cert.secondaryLink.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.certLink}
                    style={{ color: "var(--primary-light)" }}
                  >
                    <span>{cert.secondaryLink.label}</span>
                    <IconUse id="ic-ext" size={11} />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>

        {/* Complete Links Hub */}
        {showLinksDirectory ? (
        <div id="links" className={`${styles.linksHubWrap} fade-up`}>
          <div className="section-header-center" style={{ marginBottom: "2rem" }}>
            <span className="section-kicker">Complete Directory</span>
            <h2 className="section-title">
              Every Link <span className="gradient-text">In One Place</span>
            </h2>
            <p className="section-subtitle">
              Direct links to all {allLinks.length} pages, live apps, GitHub repositories, coding profiles, verified certificates, and official resume.
            </p>
          </div>

          <div className={styles.filterRow} role="group" aria-label="Filter links by category">
            {CATEGORIES.map((cat) => {
              const count =
                cat.id === "all"
                  ? allLinks.length
                  : allLinks.filter((l) => l.category === cat.id).length;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setFilter(cat.id)}
                  className={`${styles.filterBtn} ${filter === cat.id ? styles.filterBtnActive : ""}`}
                  aria-pressed={filter === cat.id}
                >
                  {cat.label} ({count})
                </button>
              );
            })}
          </div>

          <div className={styles.linksGrid}>
            {visibleLinks.map((item) => {
              const iconId = CATEGORY_ICON_ID[item.category] ?? "ic-share";
              return (
                <div key={`${item.category}-${item.url}-${item.label}`} className={styles.linkCard}>
                  {item.category === "page" ? (
                    <Link href={item.url} className={styles.linkAnchor}>
                      <span className={`${styles.linkCatBadge} ${styles.linkCatLive}`} aria-hidden="true">
                        <IconUse id={iconId} size={14} />
                      </span>
                      <span className={styles.linkTextWrap}>
                        <span className={styles.linkTitle} style={{ display: "block" }}>
                          {item.label}
                        </span>
                        {item.sub && (
                          <span className={styles.linkSub} style={{ display: "block" }}>
                            {item.sub}
                          </span>
                        )}
                      </span>
                    </Link>
                  ) : (
                    <a
                      href={item.url}
                      target={item.external ? "_blank" : undefined}
                      rel={item.external ? "noopener noreferrer" : undefined}
                      className={styles.linkAnchor}
                    >
                      <span
                        className={`${styles.linkCatBadge} ${
                          item.category === "live" ? styles.linkCatLive : ""
                        }`}
                        aria-hidden="true"
                      >
                        <IconUse id={iconId} size={14} />
                      </span>
                      <span className={styles.linkTextWrap}>
                        <span className={styles.linkTitle} style={{ display: "block" }}>
                          {item.label}
                        </span>
                        {item.sub && (
                          <span className={styles.linkSub} style={{ display: "block" }}>
                            {item.sub}
                          </span>
                        )}
                      </span>
                    </a>
                  )}

                  <div className={styles.linkCardActions}>
                    <button
                      type="button"
                      onClick={() => copyLink(item.url)}
                      className={styles.copyBtn}
                      aria-label={`Copy URL for ${item.label}`}
                      title="Copy URL"
                    >
                      <IconUse
                        id={copiedUrl === item.url ? "ic-check" : "ic-copy"}
                        size={13}
                        style={copiedUrl === item.url ? { color: "var(--accent)" } : undefined}
                      />
                    </button>
                    {item.category === "page" && !item.external ? (
                      <Link href={item.url} className={styles.copyBtn} aria-label={`Go to ${item.label}`}>
                        <IconUse id="ic-ext" size={11} />
                      </Link>
                    ) : (
                      <a
                        href={item.url}
                        target={item.external ? "_blank" : undefined}
                        rel={item.external ? "noopener noreferrer" : undefined}
                        className={styles.copyBtn}
                        aria-label={`Open ${item.label}`}
                      >
                        <IconUse id="ic-ext" size={11} />
                      </a>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        ) : (
          <div style={{ textAlign: "center", marginTop: "2.5rem" }}>
            <Link href="/links/" className="btn-pill-ghost">
              Explore All {allLinks.length}+ Verified Links &amp; Profiles →
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};

export default Certifications;
