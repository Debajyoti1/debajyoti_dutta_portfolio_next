"use client";

import React, { useState } from "react";
import { FaCode, FaExternalLinkAlt, FaGithub, FaLinkedinIn } from "react-icons/fa";
import { FiCopy, FiMail, FiMapPin, FiPhone } from "react-icons/fi";
import styles from "./Contact.module.css";

interface ContactProps {
  address: string;
  availabilityNote: string;
  email: string;
  phone: string;
  socials: {
    github: string;
    linkedin: string;
    facebook: string;
    leetcode: string;
    hackerrank: string;
    codechef: string;
    geeksforgeeks: string;
  };
}

const Contact: React.FC<ContactProps> = ({
  address,
  availabilityNote,
  email,
  phone,
  socials,
}) => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${formData.name}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    );
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
    setFormData({ name: "", email: "", message: "" });
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      // Ignore if clipboard blocked
    }
  };

  return (
    <section id="contact" className="section-dark below-fold-section">
      <div className="site-container">
        <div className="section-header-center fade-up">
          <span className="section-kicker">Get In Touch</span>
          <h2 className="section-title">
            Let&apos;s <span className="gradient-text">Connect</span>
          </h2>
          <p className="section-subtitle">
            Open to Senior Full Stack &amp; Cloud/DevOps roles, technical leadership, and interesting engineering challenges. Reach out directly via LinkedIn, email, phone, or any profile below.
          </p>
        </div>

        <div className={`${styles.grid} fade-up`}>
          <div className={styles.channelsList}>
            <a
              href={socials.linkedin}
              target="_blank"
              rel="me noopener noreferrer"
              className={styles.channelItem}
            >
              <span className={styles.channelIcon} aria-hidden="true">
                <FaLinkedinIn size={20} />
              </span>
              <div>
                <h3 className={styles.channelLabel}>LinkedIn</h3>
                <p className={styles.channelValue}>linkedin.com/in/debajyoti-dutta</p>
                <p className={styles.channelSub}>Fastest way to connect for roles &amp; networking</p>
              </div>
            </a>

            <a
              href={socials.github}
              target="_blank"
              rel="me noopener noreferrer"
              className={styles.channelItem}
            >
              <span className={styles.channelIcon} aria-hidden="true">
                <FaGithub size={20} />
              </span>
              <div>
                <h3 className={styles.channelLabel}>GitHub</h3>
                <p className={styles.channelValue}>github.com/Debajyoti1</p>
                <p className={styles.channelSub}>60+ repositories · Full Stack, Rust, Docker &amp; Benchmarks</p>
              </div>
            </a>

            <a href={`mailto:${email}`} className={styles.channelItem}>
              <span className={styles.channelIcon} aria-hidden="true">
                <FiMail size={20} />
              </span>
              <div>
                <h3 className={styles.channelLabel}>Email</h3>
                <p className={styles.channelValue}>{email}</p>
                <p className={styles.channelSub}>Click to compose email</p>
              </div>
            </a>

            <a href={`tel:${phone.replace(/\s+/g, "")}`} className={styles.channelItem}>
              <span className={styles.channelIcon} aria-hidden="true">
                <FiPhone size={20} />
              </span>
              <div>
                <h3 className={styles.channelLabel}>Phone / Direct</h3>
                <p className={styles.channelValue}>{phone}</p>
                <p className={styles.channelSub}>Bangalore, India (IST)</p>
              </div>
            </a>

            <div className={styles.channelItem}>
              <span className={styles.channelIcon} aria-hidden="true">
                <FaCode size={18} />
              </span>
              <div>
                <h3 className={styles.channelLabel}>Coding &amp; Social Profiles</h3>
                <div className={styles.codingRow}>
                  <a href={socials.leetcode} target="_blank" rel="noopener noreferrer" className="pill-tag pill-tag-link">
                    LeetCode <FaExternalLinkAlt size={9} aria-hidden="true" />
                  </a>
                  <a href={socials.hackerrank} target="_blank" rel="noopener noreferrer" className="pill-tag pill-tag-link">
                    HackerRank 5★ <FaExternalLinkAlt size={9} aria-hidden="true" />
                  </a>
                  <a href={socials.codechef} target="_blank" rel="noopener noreferrer" className="pill-tag pill-tag-link">
                    CodeChef 3★ <FaExternalLinkAlt size={9} aria-hidden="true" />
                  </a>
                  <a href={socials.geeksforgeeks} target="_blank" rel="noopener noreferrer" className="pill-tag pill-tag-link">
                    GeeksforGeeks <FaExternalLinkAlt size={9} aria-hidden="true" />
                  </a>
                  <a href={socials.facebook} target="_blank" rel="noopener noreferrer" className="pill-tag pill-tag-link">
                    Facebook <FaExternalLinkAlt size={9} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            <div className={styles.channelItem}>
              <span className={styles.channelIcon} aria-hidden="true">
                <FiMapPin size={20} />
              </span>
              <div>
                <h3 className={styles.channelLabel}>Location</h3>
                <p style={{ color: "#fff", fontWeight: 500, fontSize: "0.95rem" }}>{address}</p>
                <p className={styles.channelSub}>{availabilityNote}</p>
              </div>
            </div>
          </div>

          <div className={styles.formCard}>
            <h3 className={styles.formTitle}>Send a Message</h3>
            <p className={styles.formSub}>
              Composes directly to {email} via your mail app — or copy my address in one click.
            </p>

            <form onSubmit={handleSubmit} className={styles.formStack}>
              <div className={styles.fieldGroup}>
                <label htmlFor="contact-name" className={styles.label}>
                  Full Name <span aria-hidden="true" style={{ color: "var(--accent)" }}>*</span>
                </label>
                <input
                  type="text"
                  id="contact-name"
                  name="name"
                  placeholder="Your name"
                  autoComplete="name"
                  enterKeyHint="next"
                  required
                  className={styles.input}
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>

              <div className={styles.fieldGroup}>
                <label htmlFor="contact-email" className={styles.label}>
                  Email <span aria-hidden="true" style={{ color: "var(--accent)" }}>*</span>
                </label>
                <input
                  type="email"
                  id="contact-email"
                  name="email"
                  placeholder="your@email.com"
                  autoComplete="email"
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  enterKeyHint="next"
                  required
                  className={styles.input}
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>

              <div className={styles.fieldGroup}>
                <label htmlFor="contact-message" className={styles.label}>
                  Message <span aria-hidden="true" style={{ color: "var(--accent)" }}>*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  placeholder="Tell me about the role, architecture challenge, or collaboration..."
                  enterKeyHint="done"
                  required
                  className={styles.textarea}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                />
              </div>

              <div className={styles.formActions}>
                <button type="submit" className="btn-pill-primary" style={{ flex: 1 }}>
                  <FiMail size={16} aria-hidden="true" />
                  <span>Send Message</span>
                </button>
                <button type="button" onClick={copyEmail} className="btn-pill-ghost">
                  <FiCopy size={15} aria-hidden="true" />
                  <span>Copy Email</span>
                </button>
              </div>
            </form>

            {submitted && (
              <div className={styles.successBox} role="status" aria-live="polite">
                <p className={styles.successTitle}>Email draft opened!</p>
                <p className={styles.successText}>
                  If your mail app didn&apos;t launch, email me directly at {email}.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
