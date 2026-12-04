"use client";

import React, { useEffect } from "react";
import { usePathname } from "next/navigation";

const SpotlightAndScroll: React.FC = () => {
  const pathname = usePathname();

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(pointer: fine)").matches;

    let rafId: number | null = null;
    const handleMouseMove = (e: MouseEvent) => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        document.documentElement.style.setProperty("--mouse-x", `${e.clientX}px`);
        document.documentElement.style.setProperty("--mouse-y", `${e.clientY}px`);
      });
    };

    if (finePointer && !reduceMotion) {
      window.addEventListener("mousemove", handleMouseMove, { passive: true });
    }

    let handleScrollFallback: (() => void) | null = null;
    const progressEl = document.getElementById("scroll-progress");
    if (progressEl && !CSS.supports("animation-timeline", "scroll()")) {
      handleScrollFallback = () => {
        const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
        if (scrollHeight <= 0) return;
        const ratio = Math.min(1, Math.max(0, window.scrollY / scrollHeight));
        progressEl.style.transform = `scaleX(${ratio})`;
      };
      window.addEventListener("scroll", handleScrollFallback, { passive: true });
      handleScrollFallback();
    }

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      if (handleScrollFallback) window.removeEventListener("scroll", handleScrollFallback);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  // Reset scroll cleanly to top on route change (when no hash) and re-bind .fade-up / .tilt3d
  useEffect(() => {
    if (!window.location.hash) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
      document.documentElement.scrollTop = 0;
    }

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(pointer: fine)").matches;

    const fadeEls = Array.from(document.querySelectorAll<HTMLElement>(".fade-up"));
    let observer: IntersectionObserver | null = null;
    let scrollSweep: (() => void) | null = null;

    if ("IntersectionObserver" in window && !reduceMotion) {
      const pending = new Set<HTMLElement>(fadeEls);

      const reveal = (el: HTMLElement) => {
        el.setAttribute("data-fade", "ready");
        el.classList.add("visible");
        if (!pending.has(el)) return;
        pending.delete(el);
        observer?.unobserve(el);
        if (pending.size === 0 && scrollSweep) {
          window.removeEventListener("scroll", scrollSweep);
          scrollSweep = null;
        }
      };

      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              reveal(entry.target as HTMLElement);
            }
          });
        },
        { threshold: 0, rootMargin: "40px 0px 60px 0px" }
      );

      // Arm scroll reveal ONLY for elements currently below the initial viewport so Googlebot/above-fold stays 100% visible
      const armInitial = () => {
        const triggerY = window.innerHeight + 60;
        pending.forEach((el) => {
          const rect = el.getBoundingClientRect();
          if (rect.top <= triggerY) {
            reveal(el);
          } else {
            el.setAttribute("data-fade", "pending");
            observer?.observe(el);
          }
        });
      };

      const checkVisible = () => {
        const triggerY = window.innerHeight + 60;
        pending.forEach((el) => {
          const rect = el.getBoundingClientRect();
          if (rect.top <= triggerY && rect.bottom >= -40) {
            reveal(el);
          }
        });
      };

      armInitial();
      requestAnimationFrame(checkVisible);

      scrollSweep = checkVisible;
      window.addEventListener("scroll", scrollSweep, { passive: true });
    } else {
      fadeEls.forEach((el) => el.classList.add("visible"));
    }

    const cleanups: (() => void)[] = [];
    let tiltTimer: ReturnType<typeof setTimeout> | null = null;
    if (finePointer && !reduceMotion) {
      tiltTimer = setTimeout(() => {
        const tiltCards = Array.from(document.querySelectorAll<HTMLElement>(".tilt3d"));
        tiltCards.forEach((card) => {
          let cachedRect: DOMRect | null = null;
          const onEnter = () => {
            cachedRect = card.getBoundingClientRect();
          };
          const onMove = (e: MouseEvent) => {
            const rect = cachedRect ?? card.getBoundingClientRect();
            cachedRect = rect;
            const px = (e.clientX - rect.left) / rect.width;
            const py = (e.clientY - rect.top) / rect.height;
            const rx = (0.5 - py) * 7;
            const ry = (px - 0.5) * 9;
            card.classList.add("tilt3d-active");
            card.style.setProperty("--gx", `${(px * 100).toFixed(1)}%`);
            card.style.setProperty("--gy", `${(py * 100).toFixed(1)}%`);
            card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px)`;
          };
          const onLeave = () => {
            cachedRect = null;
            card.classList.remove("tilt3d-active");
            card.style.transform = "";
          };
          card.addEventListener("mouseenter", onEnter);
          card.addEventListener("mousemove", onMove);
          card.addEventListener("mouseleave", onLeave);
          cleanups.push(() => {
            card.removeEventListener("mouseenter", onEnter);
            card.removeEventListener("mousemove", onMove);
            card.removeEventListener("mouseleave", onLeave);
          });
        });
      }, 150);
    }

    return () => {
      if (tiltTimer) clearTimeout(tiltTimer);
      if (scrollSweep) window.removeEventListener("scroll", scrollSweep);
      observer?.disconnect();
      cleanups.forEach((fn) => fn());
    };
  }, [pathname]);

  return (
    <>
      <div id="scroll-progress" aria-hidden="true" />
      <div className="spotlight-glow" aria-hidden="true" />
    </>
  );
};

export default SpotlightAndScroll;
