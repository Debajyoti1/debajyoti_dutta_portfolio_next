"use client";

import React, { useEffect, useRef, useState } from "react";
import styles from "./ArchitectureSandbox.module.css";

interface LogEntry {
  id: number;
  text: string;
  tone: "ok" | "warn" | "err" | "dim";
}

const ArchitectureSandbox: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [cacheEnabled, setCacheEnabled] = useState(true);
  const [trafficMultiplier, setTrafficMultiplier] = useState(1);
  const [healthyNodes, setHealthyNodes] = useState(4);
  const [alertFlash, setAlertFlash] = useState(false);
  const [logs, setLogs] = useState<LogEntry[]>([
    { id: 1, text: "[ok] 4 Docker Node.js pods healthy behind Nginx", tone: "ok" },
    { id: 2, text: "[ok] Cache layer active — P95 latency 42ms", tone: "dim" },
  ]);

  const simRef = useRef({ cacheEnabled: true, trafficMultiplier: 1, healthyNodes: 4 });
  useEffect(() => {
    simRef.current = { cacheEnabled, trafficMultiplier, healthyNodes };
  }, [cacheEnabled, trafficMultiplier, healthyNodes]);

  const addLog = (text: string, tone: LogEntry["tone"]) => {
    setLogs((prev) => [{ id: Date.now() + Math.random(), text, tone }, ...prev].slice(0, 12));
  };

  const triggerKillPod = () => {
    setAlertFlash(true);
    setTimeout(() => setAlertFlash(false), 600);
    setHealthyNodes((prev) => {
      const next = Math.max(1, prev - 1);
      addLog(`[warn] Pod #${prev} terminated — Nginx rerouting to ${next} pods`, "err");
      setTimeout(() => {
        setHealthyNodes((curr) => Math.min(4, curr + 1));
        addLog("[ok] Docker restart policy spawned replacement container", "ok");
      }, 2400);
      return next;
    });
  };

  const toggleCache = () => {
    setCacheEnabled((prev) => {
      const next = !prev;
      addLog(
        next
          ? "[ok] Cache enabled — DB load dropped, latency reduced ~50%"
          : "[warn] Cache bypassed — hitting RDS/MongoDB directly (latency ↑)",
        next ? "ok" : "warn"
      );
      return next;
    });
  };

  const toggleSpike = () => {
    setTrafficMultiplier((prev) => {
      const next = prev === 1 ? 5 : 1;
      addLog(
        next === 5
          ? "[warn] 5× traffic burst (250 req/s) — auto-balancing across pods"
          : "[ok] Traffic normalized to baseline",
        next === 5 ? "warn" : "ok"
      );
      return next;
    });
  };

  const resetAll = () => {
    setCacheEnabled(true);
    setTrafficMultiplier(1);
    setHealthyNodes(4);
    addLog("[ok] Stack restored — all 4 pods & cache nominal", "ok");
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let rafId = 0;
    let t = 0;
    let width = 0;
    let height = 0;
    let isVisible = false;
    let lastDrawTs = 0;

    const drawBox = (
      x: number,
      y: number,
      w: number,
      h: number,
      title: string,
      sub: string,
      stroke: string
    ) => {
      ctx.fillStyle = "rgba(26, 26, 46, 0.92)";
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.roundRect(x - w / 2, y - h / 2, w, h, 10);
      ctx.fill();
      ctx.stroke();

      ctx.textAlign = "center";
      ctx.fillStyle = "#FFFFFF";
      ctx.font = "700 12px Outfit, sans-serif";
      ctx.fillText(title, x, y - 2);
      ctx.fillStyle = stroke;
      ctx.font = '500 10px "Space Grotesk", sans-serif';
      ctx.fillText(sub, x, y + 13);
    };

    const drawFrame = () => {
      if (width <= 0 || height <= 0) return;
      const w = width;
      const h = height;
      ctx.clearRect(0, 0, w, h);

      if (!reduceMotion && isVisible) t += 0.036 * simRef.current.trafficMultiplier;

      const { cacheEnabled: cache, healthyNodes: nodes, trafficMultiplier: mult } = simRef.current;
      const gw = { x: w * 0.16, y: h * 0.5 };
      const pods = [0, 1, 2, 3].map((i) => ({
        x: w * 0.5,
        y: h * (0.2 + i * 0.2),
        alive: i < nodes,
      }));
      const cacheNode = { x: w * 0.82, y: h * 0.32 };
      const dbNode = { x: w * 0.82, y: h * 0.68 };

      pods.forEach((pod, idx) => {
        ctx.strokeStyle = pod.alive ? "rgba(182, 137, 250, 0.35)" : "rgba(255, 0, 110, 0.28)";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(gw.x + 54, gw.y);
        ctx.bezierCurveTo(w * 0.33, gw.y, w * 0.33, pod.y, pod.x - 52, pod.y);
        ctx.stroke();

        const target = cache && idx % 2 === 0 ? cacheNode : dbNode;
        ctx.strokeStyle = pod.alive
          ? cache
            ? "rgba(58, 134, 255, 0.34)"
            : "rgba(251, 86, 7, 0.34)"
          : "rgba(255, 0, 110, 0.18)";
        ctx.beginPath();
        ctx.moveTo(pod.x + 52, pod.y);
        ctx.bezierCurveTo(w * 0.66, pod.y, w * 0.66, target.y, target.x - 54, target.y);
        ctx.stroke();

        if (!reduceMotion && pod.alive && isVisible) {
          const count = mult > 1 ? 3 : 1;
          for (let p = 0; p < count; p++) {
            const u = (t + idx * 0.23 + p * 0.33) % 1;
            const px = gw.x + 54 + (pod.x - 52 - (gw.x + 54)) * u;
            const py = gw.y + (pod.y - gw.y) * (u * u * (3 - 2 * u));
            ctx.fillStyle = mult > 1 ? "#FB5607" : "#FFBE0B";
            ctx.beginPath();
            ctx.arc(px, py, 3.2, 0, Math.PI * 2);
            ctx.fill();

            const u2 = (t * 1.15 + idx * 0.17 + p * 0.33) % 1;
            const px2 = pod.x + 52 + (target.x - 54 - (pod.x + 52)) * u2;
            const py2 = pod.y + (target.y - pod.y) * (u2 * u2 * (3 - 2 * u2));
            ctx.fillStyle = cache ? "#3A86FF" : "#FF006E";
            ctx.beginPath();
            ctx.arc(px2, py2, 3, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      });

      drawBox(gw.x, gw.y, 108, 52, "Nginx / LB", `${mult * 45} req/s`, "#B689FA");
      pods.forEach((pod, idx) => {
        drawBox(
          pod.x,
          pod.y,
          104,
          44,
          `Node Pod ${idx + 1}`,
          pod.alive ? "Healthy" : "Restarting...",
          pod.alive ? "#FFBE0B" : "#FF006E"
        );
      });
      drawBox(
        cacheNode.x,
        cacheNode.y,
        108,
        52,
        "Cache Layer",
        cache ? "HIT 94%" : "BYPASSED",
        cache ? "#3A86FF" : "#7A7490"
      );
      drawBox(
        dbNode.x,
        dbNode.y,
        108,
        52,
        "Mongo / RDS",
        cache ? "Indexed" : "Heavy Load",
        cache ? "#B689FA" : "#FB5607"
      );
    };

    const tick = (ts: number) => {
      rafId = 0;
      if (reduceMotion || !isVisible || document.hidden) return;
      if (ts - lastDrawTs >= 32) {
        lastDrawTs = ts;
        drawFrame();
      }
      rafId = requestAnimationFrame(tick);
    };

    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        if (entry.target === canvas) {
          width = Math.max(1, Math.floor(entry.contentRect.width));
          height = Math.max(1, Math.floor(entry.contentRect.height));
          if (canvas.width !== width || canvas.height !== height) {
            canvas.width = width;
            canvas.height = height;
          }
        }
      }
      requestAnimationFrame(drawFrame);
    });
    ro.observe(canvas);

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? false;
        if (isVisible && !reduceMotion && rafId === 0) {
          rafId = requestAnimationFrame(tick);
        } else if (!isVisible && rafId !== 0) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { rootMargin: "100px" }
    );
    io.observe(canvas);

    return () => {
      if (rafId !== 0) cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  const avgLatency = Math.round((cacheEnabled ? 42 : 96) * (trafficMultiplier > 1 ? 1.25 : 1) * (4 / healthyNodes));
  const successRate = healthyNodes >= 2 ? "99.99%" : "99.40%";

  return (
    <section id="sandbox" className="section-dark below-fold-section">
      <div className="site-container">
        <div className="section-header-center fade-up">
          <span className="section-kicker" style={{ color: "var(--danger)" }}>
            Architecture Sandbox · Interactive
          </span>
          <h2 className="section-title">
            Go on. <span className="gradient-text">Stress-test the backend.</span>
          </h2>
          <p className="section-subtitle">
            Simulate the caching, RBAC, and Dockerized Node.js failover patterns I run in production. Toggle caching, kill a pod, or trigger a 5× traffic burst.
          </p>
        </div>

        <div className={`${styles.layout} fade-up`}>
          <div>
            <div className={styles.stage}>
              <canvas
                ref={canvasRef}
                className={styles.canvas}
                aria-label="Interactive simulation of Nginx load balancer, Docker Node.js pods, cache layer, and database"
              />
              <div className={`${styles.alertOverlay} ${alertFlash ? styles.alertOverlayOn : ""}`} />
            </div>

            <div className={styles.controlsGrid}>
              <button type="button" onClick={triggerKillPod} className={`${styles.ctrlBtn} ${styles.btnDanger}`}>
                💥 Kill a Pod
              </button>
              <button type="button" onClick={toggleCache} className={`${styles.ctrlBtn} ${styles.btnGhost}`}>
                ⚡ {cacheEnabled ? "Bypass Cache" : "Enable Cache"}
              </button>
              <button type="button" onClick={toggleSpike} className={`${styles.ctrlBtn} ${styles.btnGhost}`}>
                📈 {trafficMultiplier > 1 ? "Normalize Traffic" : "Traffic Spike ×5"}
              </button>
              <button type="button" onClick={resetAll} className={`${styles.ctrlBtn} ${styles.btnAccent}`}>
                ↺ Restore
              </button>
            </div>
          </div>

          <div className={styles.sidebar}>
            <div className={styles.hudCard}>
              <div className={styles.hudRow}>
                <span>API success rate</span>
                <strong className={styles.hudPrimaryValue}>{successRate}</strong>
              </div>
              <div className={styles.hudRow}>
                <span>P95 latency</span>
                <strong className={styles.hudValue}>{avgLatency} ms</strong>
              </div>
              <div className={styles.hudRow}>
                <span>healthy containers</span>
                <strong className={styles.hudValue}>{healthyNodes} / 4</strong>
              </div>
              <div className={styles.hudRow}>
                <span>cache hit ratio</span>
                <strong className={styles.hudValue}>{cacheEnabled ? "94%" : "0%"}</strong>
              </div>
            </div>

            <div className={styles.logCard}>
              <div className={styles.logHeader}>
                <span>incident timeline</span>
                <span className={styles.logBadge}>simulation</span>
              </div>
              <div className={styles.logBody} aria-live="polite">
                {logs.map((entry) => (
                  <div key={entry.id} className={styles[entry.tone]}>
                    {entry.text}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ArchitectureSandbox;
