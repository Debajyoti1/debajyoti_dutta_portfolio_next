"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { FiChevronDown, FiCommand, FiMenu, FiTerminal, FiX } from "react-icons/fi";
import styles from "./Navbar.module.css";

interface NavbarProps {
  onOpenSearch: () => void;
  onOpenTerminal: () => void;
}

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about/" },
  { label: "Impact", href: "/impact/" },
  { label: "Projects", href: "/projects/" },
  { label: "Experience", href: "/experience/" },
  { label: "Blog", href: "/blog/" },
  { label: "Links", href: "/links/" },
  { label: "Contact", href: "/contact/" },
];

const Navbar: React.FC<NavbarProps> = ({ onOpenSearch, onOpenTerminal }) => {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isCurrent = (href: string) => {
    const normalized = pathname.endsWith("/") ? pathname : `${pathname}/`;
    if (href === "/blog/") return normalized.startsWith("/blog/");
    return normalized === href;
  };

  const quickLinks = [
    { label: "Engineering Blog", href: "/blog/", tag: "NEW", external: false },
    { label: "All Links Hub", href: "/links/", tag: "50+", external: false },
    { label: "Architecture Sandbox", href: "/impact/#sandbox", tag: "LIVE", external: false },
    { label: "File Sharing App", href: "https://file.debajyotidutta.com/", tag: "APP", external: true },
    { label: "Habit Tracker App", href: "https://ht.debajyotidutta.com/", tag: "APP", external: true },
    { label: "URL Shortener App", href: "https://url.debajyotidutta.com/", tag: "APP", external: true },
    { label: "GitHub Repositories", href: "https://github.com/Debajyoti1", external: true },
    { label: "LeetCode (500+)", href: "https://leetcode.com/u/debajyoti1/", external: true },
    { label: "Azure Certs (AZ-400)", href: "/links/#certifications", external: false },
    { label: "Resume (PDF)", href: "/docs/DebajyotiDutta_MERN_React_Node.pdf", external: true },
  ];

  return (
    <header className={`${styles.header} ${scrolled ? styles.headerScrolled : ""}`}>
      <div className="site-container">
        <div className={styles.inner}>
          <Link href="/" className={styles.brand}>
            <span className={styles.monogram} aria-hidden="true">DD</span>
            <span className={styles.brandName}>
              Debajyoti <span className={styles.brandAccent}>Dutta</span>
            </span>
          </Link>

          <nav className={styles.desktopNav} aria-label="Primary">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={styles.navLink}
                aria-current={isCurrent(item.href) ? "page" : undefined}
              >
                {item.label}
              </Link>
            ))}

            <div
              className={styles.dropdownWrap}
              onMouseLeave={() => setDropdownOpen(false)}
            >
              <button
                type="button"
                className={styles.navLink}
                aria-expanded={dropdownOpen}
                onClick={() => setDropdownOpen((v) => !v)}
              >
                More <FiChevronDown size={14} aria-hidden="true" />
              </button>
              <div className={`${styles.dropdownMenu} ${dropdownOpen ? styles.dropdownOpen : ""}`}>
                {quickLinks.map((item) =>
                  item.external ? (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.dropdownItem}
                      onClick={() => setDropdownOpen(false)}
                    >
                      <span>{item.label}</span>
                      {item.tag && <span className={styles.dropdownTag}>{item.tag}</span>}
                    </a>
                  ) : (
                    <Link
                      key={item.label}
                      href={item.href}
                      className={styles.dropdownItem}
                      onClick={() => setDropdownOpen(false)}
                    >
                      <span>{item.label}</span>
                      {item.tag && <span className={styles.dropdownTag}>{item.tag}</span>}
                    </Link>
                  )
                )}
              </div>
            </div>
          </nav>

          <div className={styles.actions}>
            <button
              type="button"
              onClick={onOpenSearch}
              className={styles.iconBtn}
              aria-label="Search links, projects, and pages"
            >
              <FiCommand size={14} aria-hidden="true" />
              <span>Links</span>
              <span className={styles.kbd}>⌘K</span>
            </button>

            <button
              type="button"
              onClick={onOpenTerminal}
              className={styles.iconBtn}
              aria-label="Open interactive terminal"
            >
              <FiTerminal size={14} aria-hidden="true" />
              <span className={styles.kbd}>~</span>
            </button>

            <a
              href="https://github.com/Debajyoti1"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.iconBtn}
              aria-label="Debajyoti Dutta GitHub"
            >
              <FaGithub size={15} aria-hidden="true" />
            </a>

            <a
              href="https://www.linkedin.com/in/debajyoti-dutta/"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.linkedinCta}
            >
              <FaLinkedinIn size={14} aria-hidden="true" />
              <span>LinkedIn</span>
            </a>
          </div>

          <div className={styles.mobileRight}>
            <button
              type="button"
              onClick={onOpenSearch}
              className={styles.menuBtn}
              aria-label="Search portfolio links"
            >
              <FiCommand size={16} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              className={styles.menuBtn}
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
            >
              {menuOpen ? <FiX size={20} aria-hidden="true" /> : <FiMenu size={20} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </div>

      {menuOpen && (
        <nav className={styles.mobileMenu} aria-label="Mobile">
          <div className={styles.mobileGroup}>
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={styles.mobileLink}
                aria-current={isCurrent(item.href) ? "page" : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className={styles.mobileDivider}>
            <p className={styles.mobileLabel}>Direct Links</p>
            <div className={styles.mobileGroup}>
              {quickLinks.map((item) =>
                item.external ? (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.mobileSubLink}
                    onClick={() => setMenuOpen(false)}
                  >
                    <span>{item.label}</span>
                    {item.tag && <span className={styles.dropdownTag}>{item.tag}</span>}
                  </a>
                ) : (
                  <Link
                    key={item.label}
                    href={item.href}
                    className={styles.mobileSubLink}
                    onClick={() => setMenuOpen(false)}
                  >
                    <span>{item.label}</span>
                    {item.tag && <span className={styles.dropdownTag}>{item.tag}</span>}
                  </Link>
                )
              )}
            </div>
          </div>

          <div className={styles.mobileDivider} style={{ display: "flex", gap: "0.6rem" }}>
            <a
              href="https://www.linkedin.com/in/debajyoti-dutta/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-pill-primary"
              style={{ flex: 1 }}
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/Debajyoti1"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-pill-ghost"
              style={{ flex: 1 }}
            >
              GitHub
            </a>
          </div>
        </nav>
      )}
    </header>
  );
};

export default Navbar;
