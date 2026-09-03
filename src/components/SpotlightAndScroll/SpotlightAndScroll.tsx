"use client";

import React, { useEffect } from "react";

// Type definitions for Web Vitals API
interface LayoutShift extends PerformanceEntry {
  value: number;
  hadRecentInput: boolean;
}

const SpotlightAndScroll: React.FC = () => {
  useEffect(() => {
    // 1. Spotlight Mouse Glow Tracker - Optimized for performance
    let rafId: number | null = null;
    const handleMouseMove = (e: MouseEvent) => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
      }
      rafId = requestAnimationFrame(() => {
        document.documentElement.style.setProperty("--mouse-x", `${e.clientX}px`);
        document.documentElement.style.setProperty("--mouse-y", `${e.clientY}px`);
      });
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    // 2. Scroll Progress Fallback - Optimized with passive listener
    let handleScrollFallback: (() => void) | null = null;
    const progressEl = document.getElementById("scroll-progress");

    if (progressEl && !CSS.supports("animation-timeline", "scroll()")) {
      handleScrollFallback = () => {
        const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
        if (scrollHeight <= 0) return;
        const scrolled = window.scrollY;
        const ratio = scrolled / scrollHeight;
        progressEl.style.transform = `scaleX(${ratio})`;
      };

      window.addEventListener("scroll", handleScrollFallback, { passive: true });
      handleScrollFallback();
    }

    // Report Web Vitals
    if ("web-vital" in window) {
      const reportWebVitals = (metric: any) => {
        console.log(metric);
      };

      // Measure LCP
      const lcpObserver = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        const lastEntry = entries[entries.length - 1] as PerformanceEntry & { renderTime?: number; loadTime?: number };
        reportWebVitals({
          name: "LCP",
          value: lastEntry.renderTime || lastEntry.loadTime || 0,
          rating: (lastEntry.renderTime || lastEntry.loadTime || 0) < 2500 ? "good" : "poor"
        });
      });
      lcpObserver.observe({ entryTypes: ["largest-contentful-paint"] });

      // Measure INP
      const inpObserver = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        if (entries.length > 0) {
          const lastEntry = entries[entries.length - 1];
          reportWebVitals({
            name: "INP",
            value: lastEntry.duration,
            rating: lastEntry.duration < 200 ? "good" : "poor"
          });
        }
      });
      inpObserver.observe({ entryTypes: ["event"] });

      // Measure CLS
      let clsValue = 0;
      const clsObserver = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          const layoutShiftEntry = entry as LayoutShift;
          if (!layoutShiftEntry.hadRecentInput) {
            clsValue += layoutShiftEntry.value;
          }
        }
        reportWebVitals({
          name: "CLS",
          value: clsValue,
          rating: clsValue < 0.1 ? "good" : "poor"
        });
      });
      clsObserver.observe({ type: "layout-shift", buffered: true });
    }

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      if (handleScrollFallback) {
        window.removeEventListener("scroll", handleScrollFallback);
      }
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return (
    <>
      {/* Decorative elements. aria-hidden="true" removes them from screen reader flows. */}
      <div id="scroll-progress" aria-hidden="true" />
      <div className="spotlight-glow" aria-hidden="true" />
    </>
  );
};

export default SpotlightAndScroll;
