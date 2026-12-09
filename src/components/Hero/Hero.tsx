"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { FaCode, FaExternalLinkAlt, FaFilePdf, FaGithub, FaLinkedinIn } from "react-icons/fa";
import { FiCheckCircle } from "react-icons/fi";
import styles from "./Hero.module.css";

interface HeroProps {
  availability: string;
  headlineLead: string;
  headlineAccent: string;
  headlineTail: string;
  summary: string;
  resumeUrl: string;
}

const TOUR_STEPS = [
  {
    kicker: "01 · Frontend & Mobile Edge",
    title: "React, Next.js & React Native",
    text: "Responsive web dashboards and cross-platform mobile apps serving 20K–50K users across OTT streaming, healthcare surveys, and enterprise HRMS.",
    linkLabel: "Explore Live File Sharing App",
    linkHref: "https://file.debajyotidutta.com/",
  },
  {
    kicker: "02 · API & RBAC Layer",
    title: "Node.js, Express & Microservices",
    text: "High-throughput REST APIs, Role-Based Access Control (RBAC), JWT security, and middleware routing ~5M prescription orders and 1K–2K HRMS users.",
    linkLabel: "Explore Projects & Benchmarks",
    linkHref: "/projects/",
  },
  {
    kicker: "03 · Performance & Cost",
    title: "~50% Lower Latency via Caching",
    text: "Implemented multi-layer caching, optimized DB indexing (+35% query speed), and right-sized GCP/AWS workloads to cut cloud & API costs by 20–25%.",
    linkLabel: "See Real-World Impact",
    linkHref: "/impact/",
  },
  {
    kicker: "04 · Data, Streaming & Alerts",
    title: "MongoDB, PostgreSQL, BigQuery & MUX",
    text: "Adaptive video streaming with MUX (-30% buffering), BigQuery real-time analytics (-50% reporting latency), and AWS SES/SNS at 99.9% delivery.",
    linkLabel: "Try the Architecture Sandbox",
    linkHref: "/impact/#sandbox",
  },
  {
    kicker: "05 · Cloud & DevOps Scale",
    title: "50K+ Users · 99.9% Uptime",
    text: "Containerized with Docker, automated via Azure DevOps (AZ-400 Expert), and running across AWS, GCP, and self-hosted Linux servers.",
    linkLabel: "Browse All 45+ Links",
    linkHref: "/links/",
  },
];

const QUICK_HERO_LINKS = [
  { label: "About Me", href: "/about/" },
  { label: "Impact & Sandbox", href: "/impact/" },
  { label: "All Projects", href: "/projects/" },
  { label: "Experience", href: "/experience/" },
  { label: "File App", href: "https://file.debajyotidutta.com/" },
  { label: "Habit Tracker", href: "https://ht.debajyotidutta.com/" },
  { label: "URL Shortener", href: "https://url.debajyotidutta.com/" },
  { label: "LeetCode (500+)", href: "https://leetcode.com/u/debajyoti1/" },
  { label: "HackerRank 5★", href: "https://www.hackerrank.com/profile/debajyotidutta_2" },
  { label: "CodeChef 3★", href: "https://www.codechef.com/users/debajyotidutta" },
  { label: "AZ-400 Expert", href: "https://learn.microsoft.com/api/credentials/share/en-us/DebajyotiDutta-0691/11BF394A62E6AF17?sharingId=D15F131B26E97A56" },
  { label: "Contact", href: "/contact/" },
];

const Hero: React.FC<HeroProps> = ({
  availability,
  headlineLead,
  headlineAccent,
  headlineTail,
  summary,
  resumeUrl,
}) => {
  const wrapRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [activeStep, setActiveStep] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let rafId = 0;
    let idleTimer: ReturnType<typeof setTimeout> | null = null;
    let time = 0;
    let currentCamZ = -3;
    let targetProgress = 0;
    let width = 0;
    let height = 0;
    let wrapHeight = 0;
    let viewportH = window.innerHeight;
    let isVisible = true;
    let animationUnlocked = false;
    let lastDrawTs = 0;

    const nodes = [
      { z: 6, x: 0, label: "Users", sub: "50K+ active", color: "#3A86FF" },
      { z: 16, x: -2.2, label: "React / RN", sub: "Web & Mobile", color: "#FFBE0B" },
      { z: 26, x: 2.0, label: "Node / Express", sub: "RBAC + APIs", color: "#8338EC" },
      { z: 36, x: -1.8, label: "Cache Layer", sub: "-50% latency", color: "#FB5607" },
      { z: 46, x: 1.9, label: "DB & BigQuery", sub: "Mongo · PG · MUX", color: "#FF006E" },
      { z: 56, x: 0, label: "AWS · GCP · Azure", sub: "Docker · 99.9%", color: "#FFBE0B" },
    ];

    const globePts = Array.from({ length: 48 }, (_, i) => {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / 48);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      return {
        x: Math.sin(phi) * Math.cos(theta),
        y: Math.cos(phi),
        z: Math.sin(phi) * Math.sin(theta),
      };
    });

    const scaleStars = Array.from({ length: 140 }, (_, i) => ({
      angle: (i * 137.5 * Math.PI) / 180,
      radius: 2 + ((i * 7) % 18) * 0.65,
      yOffset: (((i * 23) % 100) / 100 - 0.5) * 6,
      speed: 0.4 + ((i * 11) % 10) * 0.08,
    }));

    const project = (wx: number, wy: number, wz: number, camZ: number, w: number, h: number) => {
      const dz = wz - camZ;
      if (dz <= 0.6) return null;
      const fov = Math.min(w, h) * 0.88;
      const scale = fov / dz;
      const camX = w > 900 ? -1.4 : 0;
      return {
        sx: w / 2 + (wx - camX) * scale,
        sy: h / 2 - (wy - 0.8) * scale,
        scale,
        dz,
      };
    };

    const drawFrame = () => {
      if (width <= 0 || height <= 0) return;
      const w = width;
      const h = height;
      ctx.clearRect(0, 0, w, h);

      if (!reduceMotion && animationUnlocked) time += 0.032;
      const desiredZ = targetProgress * 50 - 3;
      currentCamZ += reduceMotion ? desiredZ - currentCamZ : (desiredZ - currentCamZ) * 0.14;

      // 1. Perspective grid floor
      ctx.lineWidth = 1;
      for (let gz = 0; gz <= 70; gz += 5) {
        const p1 = project(-18, -2.5, gz, currentCamZ, w, h);
        const p2 = project(18, -2.5, gz, currentCamZ, w, h);
        if (p1 && p2) {
          const alpha = Math.max(0, Math.min(0.22, 1 - p1.dz / 60));
          ctx.strokeStyle = `rgba(131, 56, 236, ${alpha})`;
          ctx.beginPath();
          ctx.moveTo(p1.sx, p1.sy);
          ctx.lineTo(p2.sx, p2.sy);
          ctx.stroke();
        }
      }
      for (let gx = -16; gx <= 16; gx += 4) {
        const startZ = Math.max(1, Math.floor(currentCamZ + 1));
        const p1 = project(gx, -2.5, startZ, currentCamZ, w, h);
        const p2 = project(gx, -2.5, 70, currentCamZ, w, h);
        if (p1 && p2) {
          ctx.strokeStyle = "rgba(43, 39, 58, 0.42)";
          ctx.beginPath();
          ctx.moveTo(p1.sx, p1.sy);
          ctx.lineTo(p2.sx, p2.sy);
          ctx.stroke();
        }
      }

      // 2. Links & traveling packets
      for (let i = 0; i < nodes.length - 1; i++) {
        const a = nodes[i];
        const b = nodes[i + 1];
        ctx.beginPath();
        let started = false;
        for (let s = 0; s <= 12; s++) {
          const t = s / 12;
          const x = a.x + (b.x - a.x) * t;
          const y = Math.sin(t * Math.PI) * 1.1 - 0.6;
          const z = a.z + (b.z - a.z) * t;
          const p = project(x, y, z, currentCamZ, w, h);
          if (p) {
            if (!started) {
              ctx.moveTo(p.sx, p.sy);
              started = true;
            } else {
              ctx.lineTo(p.sx, p.sy);
            }
          }
        }
        ctx.strokeStyle = "rgba(182, 137, 250, 0.32)";
        ctx.lineWidth = 1.5;
        ctx.stroke();

        if (!reduceMotion && animationUnlocked) {
          for (let pk = 0; pk < 2; pk++) {
            const t = (time * 0.42 + i * 0.25 + pk * 0.5) % 1;
            const x = a.x + (b.x - a.x) * t;
            const y = Math.sin(t * Math.PI) * 1.1 - 0.6;
            const z = a.z + (b.z - a.z) * t;
            const p = project(x, y, z, currentCamZ, w, h);
            if (p) {
              const r = Math.max(2, Math.min(6, p.scale * 0.08));
              ctx.fillStyle = pk === 0 ? "#FFBE0B" : "#3A86FF";
              ctx.beginPath();
              ctx.arc(p.sx, p.sy, r, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        }
      }

      // 3. Rotating User Globe
      const rot = time * 0.35;
      for (let i = 0; i < globePts.length; i++) {
        const pt = globePts[i];
        const rx = pt.x * Math.cos(rot) - pt.z * Math.sin(rot);
        const rz = pt.x * Math.sin(rot) + pt.z * Math.cos(rot);
        const p = project(rx * 1.6, pt.y * 1.6 + 0.5, 6 + rz * 1.6, currentCamZ, w, h);
        if (p) {
          const alpha = Math.max(0.15, Math.min(0.8, 1 - p.dz / 30));
          ctx.fillStyle = `rgba(58, 134, 255, ${alpha})`;
          ctx.beginPath();
          ctx.arc(p.sx, p.sy, Math.max(1.2, p.scale * 0.03), 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // 4. Architecture nodes (no per-frame createRadialGradient allocation)
      const activeIdx = Math.round(targetProgress * 5);
      for (let idx = 0; idx < nodes.length; idx++) {
        const n = nodes[idx];
        const p = project(n.x, -0.6, n.z, currentCamZ, w, h);
        if (!p || p.dz > 55) continue;
        const size = Math.max(18, Math.min(115, p.scale * 1.35));
        const alpha = Math.max(0.15, Math.min(1, 1.15 - p.dz / 52));
        const isCurrent = activeIdx === idx;

        ctx.globalAlpha = alpha;
        ctx.fillStyle = isCurrent ? "rgba(255, 190, 11, 0.14)" : "rgba(131, 56, 236, 0.11)";
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, size * 0.95, 0, Math.PI * 2);
        ctx.fill();

        const bw = size * 1.45;
        const bh = size * 0.65;
        ctx.fillStyle = "rgba(24, 22, 34, 0.92)";
        ctx.strokeStyle = isCurrent ? "#FFBE0B" : n.color;
        ctx.lineWidth = isCurrent ? 2 : 1.2;
        ctx.beginPath();
        ctx.roundRect(p.sx - bw / 2, p.sy - bh / 2, bw, bh, Math.min(14, size * 0.18));
        ctx.fill();
        ctx.stroke();

        if (size > 26) {
          ctx.textAlign = "center";
          ctx.fillStyle = "#FAF7F2";
          ctx.font = `700 ${Math.max(10, Math.min(16, size * 0.22))}px Outfit, sans-serif`;
          ctx.fillText(n.label, p.sx, p.sy - 2);
          ctx.fillStyle = isCurrent ? "#FFBE0B" : "#78AEFF";
          ctx.font = `500 ${Math.max(9, Math.min(12, size * 0.16))}px "Space Grotesk", sans-serif`;
          ctx.fillText(n.sub, p.sx, p.sy + Math.max(11, size * 0.2));
        }
        ctx.globalAlpha = 1;
      }

      // 5. Scale galaxy around finale
      if (targetProgress > 0.55) {
        const finaleFade = Math.min(1, (targetProgress - 0.55) / 0.35);
        for (let i = 0; i < scaleStars.length; i++) {
          const s = scaleStars[i];
          const a = s.angle + (reduceMotion ? 0 : time * 0.18 * s.speed);
          const wx = Math.cos(a) * s.radius;
          const wz = 56 + Math.sin(a) * s.radius * 0.7;
          const p = project(wx, s.yOffset, wz, currentCamZ, w, h);
          if (p) {
            ctx.fillStyle =
              i % 3 === 0
                ? `rgba(255, 190, 11, ${0.62 * finaleFade})`
                : i % 3 === 1
                  ? `rgba(58, 134, 255, ${0.56 * finaleFade})`
                  : `rgba(255, 0, 110, ${0.46 * finaleFade})`;
            ctx.beginPath();
            ctx.arc(p.sx, p.sy, Math.max(1.2, p.scale * 0.035), 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
    };

    const tick = (ts: number) => {
      rafId = 0;
      if (reduceMotion || !isVisible || !animationUnlocked || document.hidden) return;
      if (ts - lastDrawTs >= 32) {
        lastDrawTs = ts;
        drawFrame();
      }
      rafId = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (!reduceMotion && isVisible && animationUnlocked && !document.hidden && rafId === 0) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const stopLoop = () => {
      if (rafId !== 0) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    // Use ResizeObserver to avoid forced synchronous reflows
    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        if (entry.target === canvas) {
          width = Math.max(1, Math.floor(entry.contentRect.width));
          height = Math.max(1, Math.floor(entry.contentRect.height));
          if (canvas.width !== width || canvas.height !== height) {
            canvas.width = width;
            canvas.height = height;
          }
        } else if (entry.target === wrap) {
          wrapHeight = entry.contentRect.height;
          viewportH = window.innerHeight;
        }
      }
      requestAnimationFrame(drawFrame);
    });
    ro.observe(canvas);
    ro.observe(wrap);

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible) startLoop();
        else stopLoop();
      },
      { threshold: 0.01 }
    );
    io.observe(wrap);

    const unlockAnimation = () => {
      if (!animationUnlocked) {
        animationUnlocked = true;
        startLoop();
      }
    };

    // Defer ambient loop until Lighthouse TBT window passes, or start immediately on user scroll/pointer
    idleTimer = setTimeout(unlockAnimation, 6000);

    const onScroll = () => {
      unlockAnimation();
      const scrollable = Math.max(1, wrapHeight - viewportH);
      const rectTop = wrap.getBoundingClientRect().top;
      const p = Math.min(1, Math.max(0, -rectTop / scrollable));
      targetProgress = p;
      setProgress(p);
      setActiveStep(Math.min(5, Math.max(0, Math.round(p * 5))));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointerdown", unlockAnimation, { passive: true, once: true });

    const onVisChange = () => {
      if (document.hidden) stopLoop();
      else startLoop();
    };
    document.addEventListener("visibilitychange", onVisChange);

    return () => {
      if (idleTimer) clearTimeout(idleTimer);
      stopLoop();
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointerdown", unlockAnimation);
      document.removeEventListener("visibilitychange", onVisChange);
    };
  }, []);

  const latencySaved = Math.round(progress * 50);
  const currentLatencyMs = Math.round(180 - progress * 92);

  return (
    <section id="home" ref={wrapRef} className={styles.flyWrap}>
      {/* Sticky 3D Canvas Stage */}
      <div className={styles.flySticky} aria-hidden="true">
        <div className={styles.glowPurple} />
        <div className={styles.glowTeal} />
        <canvas ref={canvasRef} className={styles.flyCanvas} />

        <div className={`${styles.flyMeter} ${activeStep >= 1 ? styles.flyMeterShow : ""}`}>
          <div className={styles.meterLabel}>API P95 Latency</div>
          <div className={styles.meterValue}>{currentLatencyMs}ms</div>
          <div className={styles.meterBar}>
            <span
              className={styles.meterBarFill}
              style={{ width: `${Math.max(38, 100 - latencySaved)}%` }}
            />
          </div>
          <div className={styles.meterFooter}>
            <span className={styles.meterPct}>−{latencySaved}%</span>
            <span className={styles.meterSub}>Caching + DB Indexing</span>
          </div>
        </div>

        <div className={styles.flyDots}>
          {[0, 1, 2, 3, 4, 5].map((idx) => (
            <span
              key={idx}
              className={`${styles.flyDot} ${activeStep === idx ? styles.flyDotOn : ""}`}
            />
          ))}
        </div>
      </div>

      {/* Scroll-Driven Steps */}
      <div className={styles.flySteps}>
        {/* Step 0: Main Hero */}
        <div className={`${styles.flyStep} ${styles.heroStep}`}>
          <div className="site-container">
            <div className={styles.heroGrid}>
              <div className={styles.statusPill}>
                <span className="pulse-dot" aria-hidden="true" />
                <span>{availability}</span>
              </div>

              <h1 className={styles.heroTitle}>
                {headlineLead}{" "}
                <br />
                <span className="gradient-text">{headlineAccent}</span>{" "}
                <br />
                {headlineTail}
              </h1>

              <p className={styles.heroLead}>{summary}</p>

              <div className={styles.ctaRow}>
                <a
                  href="https://www.linkedin.com/in/debajyoti-dutta/"
                  target="_blank"
                  rel="me noopener noreferrer"
                  className="btn-pill-primary"
                >
                  <FaLinkedinIn size={16} aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href="https://github.com/Debajyoti1"
                  target="_blank"
                  rel="me noopener noreferrer"
                  className="btn-pill-ghost"
                >
                  <FaGithub size={16} aria-hidden="true" />
                  <span>GitHub</span>
                </a>
                <a
                  href={resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-pill-accent"
                >
                  <FaFilePdf size={15} aria-hidden="true" />
                  <span>Resume (PDF)</span>
                </a>
                <Link href="/links/" className="btn-pill-ghost">
                  <FaCode size={15} aria-hidden="true" />
                  <span>All Links</span>
                </Link>
              </div>

              <div className={styles.quickLinksStrip} aria-label="Quick profile and app links">
                {QUICK_HERO_LINKS.map((item) =>
                  item.href.startsWith("http") || item.href.startsWith("mailto:") ? (
                    <a
                      key={item.label}
                      href={item.href}
                      target={item.href.startsWith("http") ? "_blank" : undefined}
                      rel={item.href.startsWith("http") ? "me noopener noreferrer" : undefined}
                      className={styles.quickLinkPill}
                    >
                      <span>{item.label}</span>
                      <FaExternalLinkAlt size={9} aria-hidden="true" />
                    </a>
                  ) : (
                    <Link key={item.label} href={item.href} className={styles.quickLinkPill}>
                      <span>{item.label}</span>
                    </Link>
                  )
                )}
              </div>

              <div className={styles.proofRow}>
                <span className={styles.proofItem}>
                  <FiCheckCircle className={styles.proofIcon} size={17} aria-hidden="true" />
                  5+ Years Experience
                </span>
                <span className={styles.proofItem}>
                  <FiCheckCircle className={styles.proofIcon} size={17} aria-hidden="true" />
                  ~50% API Latency Cut
                </span>
                <span className={styles.proofItem}>
                  <FiCheckCircle className={styles.proofIcon} size={17} aria-hidden="true" />
                  3× Azure Certified
                </span>
                <span className={styles.proofItem}>
                  <FiCheckCircle className={styles.proofIcon} size={17} aria-hidden="true" />
                  500+ DSA Solved
                </span>
              </div>
            </div>
          </div>

          <div className={styles.flyHint}>
            <span>↓ Scroll to fly through my production stack</span>
            <Link href="/about/" className={styles.flySkip}>
              About Page →
            </Link>
          </div>
        </div>

        {/* Steps 1..5: Production Architecture Cards */}
        {TOUR_STEPS.map((step, i) => {
          const stepIndex = i + 1;
          const isExternal = step.linkHref.startsWith("http");
          return (
            <div key={step.kicker} className={`${styles.flyStep} ${styles.tourStep}`}>
              <div className={`${styles.flyCard} ${activeStep === stepIndex ? styles.flyCardActive : ""}`}>
                <span className={styles.flyKicker}>{step.kicker}</span>
                <h2 className={styles.flyCardTitle}>{step.title}</h2>
                <p className={styles.flyCardText}>{step.text}</p>
                {isExternal ? (
                  <a
                    href={step.linkHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.flyCardLink}
                  >
                    <span>{step.linkLabel} →</span>
                  </a>
                ) : (
                  <Link href={step.linkHref} className={styles.flyCardLink}>
                    <span>{step.linkLabel} →</span>
                  </Link>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Hero;
