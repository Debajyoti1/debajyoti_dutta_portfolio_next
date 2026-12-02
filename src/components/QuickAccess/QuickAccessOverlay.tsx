"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { FaCode, FaExternalLinkAlt, FaFilePdf, FaGithub, FaGlobe, FaLinkedinIn } from "react-icons/fa";
import { FiArrowUp, FiCheck, FiLink, FiMail, FiMessageSquare, FiSearch, FiX } from "react-icons/fi";
import type { LinkItem } from "@/data/data";
import styles from "./QuickAccessOverlay.module.css";

interface QuickAccessOverlayProps {
  allLinks: LinkItem[];
  searchOpen: boolean;
  onCloseSearch: () => void;
  onOpenSearch: () => void;
  terminalOpen: boolean;
  onCloseTerminal: () => void;
  onOpenTerminal: () => void;
}

interface TermLine {
  id: number;
  text: string;
  color?: string;
  href?: string;
}

function installLightDismissFallback(dialog: HTMLDialogElement | null) {
  if (!dialog || "closedBy" in HTMLDialogElement.prototype) return () => {};
  const isOutside = (e: PointerEvent) => {
    const r = dialog.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  };
  let pressedOutside = false;
  const onDown = (e: PointerEvent) => {
    pressedOutside = isOutside(e);
  };
  const onUp = (e: PointerEvent) => {
    if (pressedOutside && isOutside(e)) dialog.close();
  };
  dialog.addEventListener("pointerdown", onDown);
  dialog.addEventListener("pointerup", onUp);
  return () => {
    dialog.removeEventListener("pointerdown", onDown);
    dialog.removeEventListener("pointerup", onUp);
  };
}

const QuickAccessOverlay: React.FC<QuickAccessOverlayProps> = ({
  allLinks,
  searchOpen,
  onCloseSearch,
  onOpenSearch,
  terminalOpen,
  onCloseTerminal,
  onOpenTerminal,
}) => {
  const [showFloating, setShowFloating] = useState(false);
  const [showTopBtn, setShowTopBtn] = useState(false);
  const [copiedPage, setCopiedPage] = useState(false);
  const [connectOpen, setConnectOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [blogSearchItems, setBlogSearchItems] = useState<LinkItem[]>([]);
  const blogFetchedRef = useRef(false);
  const [termInput, setTermInput] = useState("");
  const [termLines, setTermLines] = useState<TermLine[]>([
    { id: 1, text: "Welcome to Debajyoti's Portfolio Shell. Type `help` or click a command below.", color: "#FFBE0B" },
    { id: 2, text: "Commands: help | whoami | links | apps | certs | skills | contact | clear", color: "#9E97B0" },
  ]);

  const searchDialogRef = useRef<HTMLDialogElement>(null);
  const termDialogRef = useRef<HTMLDialogElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const termInputRef = useRef<HTMLInputElement>(null);
  const termOutRef = useRef<HTMLDivElement>(null);

  // Scroll listeners for floating rails
  useEffect(() => {
    const onScroll = () => {
      setShowFloating(window.scrollY > 300);
      setShowTopBtn(window.scrollY > 500);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Global keyboard shortcuts: Cmd/Ctrl+K or '/' -> Search, '~' -> Terminal
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      const typing = tag === "INPUT" || tag === "TEXTAREA";

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        onOpenSearch();
      } else if (!typing && e.key === "/") {
        e.preventDefault();
        onOpenSearch();
      } else if (!typing && (e.key === "~" || e.key === "`")) {
        e.preventDefault();
        onOpenTerminal();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onOpenSearch, onOpenTerminal]);

  // Sync native <dialog> showModal / close for Search
  useEffect(() => {
    const dialog = searchDialogRef.current;
    if (!dialog) return;
    if (searchOpen && !dialog.open) {
      dialog.showModal();
      setTimeout(() => searchInputRef.current?.focus(), 30);
      if (!blogFetchedRef.current) {
        blogFetchedRef.current = true;
        void fetch("/blog/search-index.json")
          .then((r) => (r.ok ? r.json() : null))
          .then((data: { posts?: { slug: string; category: string; title: string }[] } | null) => {
            if (!data?.posts) return;
            setBlogSearchItems(
              data.posts.map((p) => ({
                label: `Blog — ${p.title}`,
                url: `/blog/${p.slug}/`,
                sub: `${p.category} · /blog/${p.slug}/`,
                category: "page" as const,
                external: false,
              }))
            );
          })
          .catch(() => {});
      }
    } else if (!searchOpen && dialog.open) {
      dialog.close();
    }
    return installLightDismissFallback(dialog);
  }, [searchOpen]);

  // Sync native <dialog> showModal / close for Terminal
  useEffect(() => {
    const dialog = termDialogRef.current;
    if (!dialog) return;
    if (terminalOpen && !dialog.open) {
      dialog.showModal();
      setTimeout(() => termInputRef.current?.focus(), 30);
    } else if (!terminalOpen && dialog.open) {
      dialog.close();
    }
    return installLightDismissFallback(dialog);
  }, [terminalOpen]);

  useEffect(() => {
    if (termOutRef.current) {
      termOutRef.current.scrollTop = termOutRef.current.scrollHeight;
    }
  }, [termLines]);

  const copyPortfolioLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedPage(true);
      setTimeout(() => setCopiedPage(false), 2000);
    } catch {
      // Ignore clipboard failure
    }
  };

  const combinedLinks = query.trim() ? [...allLinks, ...blogSearchItems] : allLinks;
  const filteredLinks = combinedLinks.filter((item) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      item.label.toLowerCase().includes(q) ||
      (item.sub && item.sub.toLowerCase().includes(q)) ||
      item.category.toLowerCase().includes(q)
    );
  });

  const runTermCommand = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    const echo: TermLine = { id: Date.now() + Math.random(), text: `$ ${raw.trim()}`, color: "#FFBE0B" };

    if (cmd === "clear") {
      setTermLines([]);
      return;
    }

    const push = (entries: Omit<TermLine, "id">[]) => {
      setTermLines((prev) => [
        ...prev,
        echo,
        ...entries.map((entry, idx) => ({ ...entry, id: Date.now() + idx + Math.random() })),
      ]);
    };

    if (cmd === "help") {
      push([
        { text: "Available commands:" },
        { text: "  whoami   — Senior Full Stack Developer & Cloud Engineer profile" },
        { text: "  pages    — Dedicated portfolio routes (/about, /impact, /projects, ...)" },
        { text: "  apps     — Live deployed subdomains (*.debajyotidutta.com)" },
        { text: "  links    — GitHub, LinkedIn, LeetCode, HackerRank, CodeChef, GFG" },
        { text: "  certs    — Microsoft Azure AZ-400, AZ-204, AZ-900 & more" },
        { text: "  skills   — Core MERN, PERN, Python, Rust, Docker, AWS/GCP/Azure" },
        { text: "  contact  — Email, phone & location" },
        { text: "  clear    — Clear terminal output" },
      ]);
    } else if (cmd === "pages") {
      push([
        { text: "Portfolio Pages:", color: "#B689FA" },
        { text: "  • Home       -> /", href: "/" },
        { text: "  • About      -> /about/", href: "/about/" },
        { text: "  • Impact     -> /impact/", href: "/impact/" },
        { text: "  • Projects   -> /projects/", href: "/projects/" },
        { text: "  • Experience -> /experience/", href: "/experience/" },
        { text: "  • Blog       -> /blog/", href: "/blog/" },
        { text: "  • Links      -> /links/", href: "/links/" },
        { text: "  • Contact    -> /contact/", href: "/contact/" },
      ]);
    } else if (cmd === "whoami") {
      push([
        { text: "Debajyoti Dutta — Senior Full Stack Developer @ Kibbcom India Pvt. Ltd." },
        { text: "5+ years experience | Bangalore, India | ~50% API latency reduced | 3x Azure Certified" },
      ]);
    } else if (cmd === "apps") {
      push([
        { text: "Live Deployed Applications:", color: "#78AEFF" },
        { text: "  • Portfolio      -> https://debajyotidutta.com/", href: "https://debajyotidutta.com/" },
        { text: "  • File Sharing   -> https://file.debajyotidutta.com/", href: "https://file.debajyotidutta.com/" },
        { text: "  • File API       -> https://fileudbe.debajyotidutta.com/", href: "https://fileudbe.debajyotidutta.com/" },
        { text: "  • Habit Tracker  -> https://ht.debajyotidutta.com/", href: "https://ht.debajyotidutta.com/" },
        { text: "  • URL Shortener  -> https://url.debajyotidutta.com/", href: "https://url.debajyotidutta.com/" },
      ]);
    } else if (cmd === "links") {
      push([
        { text: "Developer & Social Profiles:", color: "#B689FA" },
        { text: "  • LinkedIn       -> linkedin.com/in/debajyoti-dutta", href: "https://www.linkedin.com/in/debajyoti-dutta/" },
        { text: "  • GitHub         -> github.com/Debajyoti1", href: "https://github.com/Debajyoti1" },
        { text: "  • LeetCode       -> leetcode.com/u/debajyoti1 (500+)", href: "https://leetcode.com/u/debajyoti1/" },
        { text: "  • HackerRank     -> hackerrank.com/debajyotidutta_2 (5★)", href: "https://www.hackerrank.com/profile/debajyotidutta_2" },
        { text: "  • CodeChef       -> codechef.com/users/debajyotidutta (3★ · 1630)", href: "https://www.codechef.com/users/debajyotidutta" },
        { text: "  • GeeksforGeeks  -> auth.geeksforgeeks.org/user/debajyotidutta", href: "https://auth.geeksforgeeks.org/user/debajyotidutta" },
      ]);
    } else if (cmd === "certs") {
      push([
        { text: "Verified Credentials:", color: "#FF8547" },
        { text: "  • AZ-400 Azure DevOps Engineer Expert", href: "https://learn.microsoft.com/api/credentials/share/en-us/DebajyotiDutta-0691/11BF394A62E6AF17?sharingId=D15F131B26E97A56" },
        { text: "  • AZ-204 Azure Developer Associate", href: "https://learn.microsoft.com/api/credentials/share/en-us/DebajyotiDutta-0691/A09C85D5DABF928B?sharingId=D15F131B26E97A56" },
        { text: "  • AZ-900 Azure Fundamentals", href: "https://learn.microsoft.com/api/credentials/share/en-us/DebajyotiDutta-0691/89FF0026CFC489D6?sharingId=D15F131B26E97A56" },
        { text: "  • CodingNinjas MERN Stack Certificate", href: "https://drive.google.com/file/d/1WTVjZyQ30_dD9GQEYRhHnsQ2WU6_jUjd/view?usp=sharing" },
      ]);
    } else if (cmd === "skills") {
      push([
        { text: "Frontend:  React, Next.js, React Native, TypeScript, HTML5/CSS3/SASS" },
        { text: "Backend:   Node.js, Express, Fastify, Python (Flask/FastAPI), Rust (Actix)" },
        { text: "Databases: MongoDB, PostgreSQL, MySQL, SQLite, Firebase, BigQuery" },
        { text: "Cloud:     AWS (RDS/SES/SNS), GCP, Azure DevOps, Docker, Nginx, Linux" },
      ]);
    } else if (cmd === "contact") {
      push([
        { text: "Email:    debajyotidutta.50@gmail.com", href: "mailto:debajyotidutta.50@gmail.com" },
        { text: "Phone:    +91 8617603395", href: "tel:+918617603395" },
        { text: "Location: Bangalore, Karnataka, India" },
      ]);
    } else {
      push([{ text: `Command not found: ${cmd}. Try 'help'.`, color: "#FF5CA0" }]);
    }
  };

  return (
    <>
      {/* Left Floating Share/Profile Rail */}
      <div className={`${styles.shareFloat} ${showFloating ? styles.shareVisible : ""}`} aria-label="Quick social links">
        <a
          href="https://www.linkedin.com/in/debajyoti-dutta/"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.shareBtn}
          aria-label="Debajyoti Dutta on LinkedIn"
        >
          <FaLinkedinIn size={16} aria-hidden="true" />
        </a>
        <a
          href="https://github.com/Debajyoti1"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.shareBtn}
          aria-label="Debajyoti Dutta on GitHub"
        >
          <FaGithub size={16} aria-hidden="true" />
        </a>
        <a
          href="https://leetcode.com/u/debajyoti1/"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.shareBtn}
          aria-label="Debajyoti Dutta on LeetCode"
        >
          <FaCode size={15} aria-hidden="true" />
        </a>
        <button
          type="button"
          onClick={copyPortfolioLink}
          className={`${styles.shareBtn} ${copiedPage ? styles.shareCopied : ""}`}
          aria-label="Copy portfolio URL"
        >
          {copiedPage ? <FiCheck size={16} aria-hidden="true" /> : <FiLink size={16} aria-hidden="true" />}
        </button>
      </div>

      {/* Back to top */}
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className={`${styles.backToTop} ${showTopBtn ? styles.backToTopVisible : ""}`}
        aria-label="Back to top"
      >
        <FiArrowUp size={18} aria-hidden="true" />
      </button>

      {/* Bottom-right Floating Connect & Links Widget */}
      <div className={styles.connectWidget}>
        {connectOpen && (
          <div className={styles.connectPanel}>
            <div className={styles.connectHeader}>
              <p className={styles.connectTitle}>Quick Connect &amp; Links</p>
              <p>Jump straight to any profile or live app</p>
            </div>
            <div className={styles.connectLinks}>
              <a href="https://www.linkedin.com/in/debajyoti-dutta/" target="_blank" rel="noopener noreferrer" className={styles.connectLink}>
                <span className={styles.clIcon} style={{ background: "rgba(10,102,194,0.18)", color: "#38bdf8" }}>
                  <FaLinkedinIn size={15} aria-hidden="true" />
                </span>
                <span>
                  <span className={styles.clLabel} style={{ display: "block" }}>DM on LinkedIn</span>
                  <span className={styles.clSub} style={{ display: "block" }}>linkedin.com/in/debajyoti-dutta</span>
                </span>
              </a>

              <a href="https://github.com/Debajyoti1" target="_blank" rel="noopener noreferrer" className={styles.connectLink}>
                <span className={styles.clIcon} style={{ background: "rgba(255,255,255,0.08)", color: "#fff" }}>
                  <FaGithub size={15} aria-hidden="true" />
                </span>
                <span>
                  <span className={styles.clLabel} style={{ display: "block" }}>GitHub (60+ Repos)</span>
                  <span className={styles.clSub} style={{ display: "block" }}>github.com/Debajyoti1</span>
                </span>
              </a>

              <a href="mailto:debajyotidutta.50@gmail.com" className={styles.connectLink}>
                <span className={styles.clIcon} style={{ background: "rgba(58,134,255,0.16)", color: "#78AEFF" }}>
                  <FiMail size={15} aria-hidden="true" />
                </span>
                <span>
                  <span className={styles.clLabel} style={{ display: "block" }}>Send an Email</span>
                  <span className={styles.clSub} style={{ display: "block" }}>debajyotidutta.50@gmail.com</span>
                </span>
              </a>

              <a href="https://file.debajyotidutta.com/" target="_blank" rel="noopener noreferrer" className={styles.connectLink}>
                <span className={styles.clIcon} style={{ background: "rgba(131,56,236,0.2)", color: "#B689FA" }}>
                  <FaGlobe size={15} aria-hidden="true" />
                </span>
                <span>
                  <span className={styles.clLabel} style={{ display: "block" }}>Live File Sharing App</span>
                  <span className={styles.clSub} style={{ display: "block" }}>file.debajyotidutta.com</span>
                </span>
              </a>

              <a href="https://leetcode.com/u/debajyoti1/" target="_blank" rel="noopener noreferrer" className={styles.connectLink}>
                <span className={styles.clIcon} style={{ background: "rgba(251,86,7,0.16)", color: "#FF8547" }}>
                  <FaCode size={14} aria-hidden="true" />
                </span>
                <span>
                  <span className={styles.clLabel} style={{ display: "block" }}>LeetCode (500+ Solved)</span>
                  <span className={styles.clSub} style={{ display: "block" }}>leetcode.com/u/debajyoti1</span>
                </span>
              </a>

              <a href="/docs/DebajyotiDutta_MERN_React_Node.pdf" target="_blank" rel="noopener noreferrer" className={styles.connectLink}>
                <span className={styles.clIcon} style={{ background: "rgba(255,190,11,0.15)", color: "#FFBE0B" }}>
                  <FaFilePdf size={14} aria-hidden="true" />
                </span>
                <span>
                  <span className={styles.clLabel} style={{ display: "block" }}>Download MERN Resume</span>
                  <span className={styles.clSub} style={{ display: "block" }}>PDF · Full Stack &amp; Cloud</span>
                </span>
              </a>
            </div>
            <div className={styles.connectFooter}>
              <Link href="/links/" onClick={() => setConnectOpen(false)} style={{ color: "var(--accent)", fontWeight: 600 }}>
                View all {allLinks.length} links in directory →
              </Link>
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={() => setConnectOpen((v) => !v)}
          className={`${styles.connectToggle} ${connectOpen ? styles.connectToggleOpen : ""}`}
          aria-label={connectOpen ? "Close quick connect menu" : "Open quick connect menu"}
          aria-expanded={connectOpen}
        >
          {connectOpen ? <FiX size={22} aria-hidden="true" /> : <FiMessageSquare size={22} aria-hidden="true" />}
        </button>
      </div>

      {/* Native Command-K Search / Links Palette */}
      <dialog
        ref={searchDialogRef}
        className={styles.searchDialog}
        aria-labelledby="search-dialog-title"
        onClose={onCloseSearch}
        {...({ closedby: "any" } as Record<string, string>)}
      >
        <h1 id="search-dialog-title" className="sr-only">
          Search Portfolio Links and Resources
        </h1>
        <div className={styles.searchHeader}>
          <FiSearch size={18} style={{ color: "var(--primary-light)" }} aria-hidden="true" />
          <input
            ref={searchInputRef}
            type="search"
            className={styles.searchInput}
            placeholder="Search 35+ links (apps, repos, Azure certs, LeetCode, resumes)..."
            aria-label="Search portfolio links"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button type="button" onClick={onCloseSearch} className={styles.closeBtn}>
            Esc
          </button>
        </div>

        <div className={styles.searchResults}>
          {filteredLinks.length === 0 ? (
            <p className={styles.searchEmpty}>No matching links for &ldquo;{query}&rdquo;.</p>
          ) : (
            filteredLinks.slice(0, 14).map((item) =>
              item.category === "page" && !item.external ? (
                <Link
                  key={`${item.category}-${item.url}-${item.label}`}
                  href={item.url}
                  className={styles.searchItem}
                  onClick={onCloseSearch}
                >
                  <div>
                    <p className={styles.searchItemTitle}>{item.label}</p>
                    {item.sub && <p className={styles.searchItemSub}>{item.sub}</p>}
                  </div>
                  <span className="pill-tag">
                    {item.category} <FaExternalLinkAlt size={9} aria-hidden="true" />
                  </span>
                </Link>
              ) : (
                <a
                  key={`${item.category}-${item.url}-${item.label}`}
                  href={item.url}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  className={styles.searchItem}
                  onClick={onCloseSearch}
                >
                  <div>
                    <p className={styles.searchItemTitle}>{item.label}</p>
                    {item.sub && <p className={styles.searchItemSub}>{item.sub}</p>}
                  </div>
                  <span className="pill-tag">
                    {item.category} <FaExternalLinkAlt size={9} aria-hidden="true" />
                  </span>
                </a>
              )
            )
          )}
        </div>
      </dialog>

      {/* Native Interactive Terminal Dialog */}
      <dialog
        ref={termDialogRef}
        className={styles.termDialog}
        aria-labelledby="term-dialog-title"
        onClose={onCloseTerminal}
        {...({ closedby: "any" } as Record<string, string>)}
      >
        <div className={styles.termHead}>
          <span className={styles.dotRed} aria-hidden="true" />
          <span className={styles.dotYellow} aria-hidden="true" />
          <span className={styles.dotGreen} aria-hidden="true" />
          <h1 id="term-dialog-title" className={styles.termTitle}>
            debajyoti@portfolio: ~ (interactive shell)
          </h1>
          <button type="button" onClick={onCloseTerminal} className={styles.closeBtn}>
            Close
          </button>
        </div>

        <div ref={termOutRef} className={styles.termOut}>
          {termLines.map((line) => (
            <div key={line.id} className={styles.termLine} style={{ color: line.color }}>
              {line.href ? (
                <a
                  href={line.href}
                  target={line.href.startsWith("http") ? "_blank" : undefined}
                  rel={line.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className={styles.termLink}
                >
                  {line.text}
                </a>
              ) : (
                line.text
              )}
            </div>
          ))}
        </div>

        <div className={styles.termQuickBar}>
          {["pages", "apps", "links", "certs", "skills", "contact", "clear"].map((cmd) => (
            <button
              key={cmd}
              type="button"
              onClick={() => runTermCommand(cmd)}
              className={styles.termChip}
            >
              {cmd}
            </button>
          ))}
        </div>

        <form
          className={styles.termInputRow}
          onSubmit={(e) => {
            e.preventDefault();
            runTermCommand(termInput);
            setTermInput("");
          }}
        >
          <label htmlFor="term-cmd-input" className="sr-only">
            Terminal command
          </label>
          <span className={styles.termPrompt}>$</span>
          <input
            ref={termInputRef}
            id="term-cmd-input"
            type="text"
            className={styles.termInput}
            placeholder="Type a command (help, apps, links, certs, skills, contact)..."
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            value={termInput}
            onChange={(e) => setTermInput(e.target.value)}
          />
        </form>
      </dialog>
    </>
  );
};

export default QuickAccessOverlay;
