"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

const NON_PAGE_EXTENSIONS =
  /\.(?:pdf|xml|json|txt|webp|png|jpe?g|gif|svg|ico|webmanifest|zip|csv)$/i;

function normalizePath(path: string): string {
  if (!path || path === "/") return "/";
  return path.endsWith("/") ? path : `${path}/`;
}

function getRouteLabel(pathname: string): string {
  const norm = normalizePath(pathname);
  const labels: Record<string, string> = {
    "/": "Loading Home...",
    "/about/": "Loading About...",
    "/impact/": "Loading Impact...",
    "/projects/": "Loading Projects...",
    "/experience/": "Loading Experience...",
    "/blog/": "Loading Engineering Blog...",
    "/links/": "Loading Links Hub...",
    "/contact/": "Loading Contact...",
  };
  if (labels[norm]) return labels[norm];
  if (norm.startsWith("/blog/page/")) return "Loading Blog Page...";
  if (norm.startsWith("/blog/")) return "Loading Article...";
  return "Loading page...";
}

type Phase = "idle" | "loading" | "finishing";

const RouteProgress: React.FC = () => {
  const pathname = usePathname();
  const [phase, setPhase] = useState<Phase>("idle");
  const [showPill, setShowPill] = useState(false);
  const [label, setLabel] = useState("Loading page...");

  const phaseRef = useRef<Phase>("idle");
  const prevPathRef = useRef<string>(normalizePath(pathname));
  const pillTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const finishTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const safetyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearTimers = () => {
    if (pillTimerRef.current) {
      clearTimeout(pillTimerRef.current);
      pillTimerRef.current = null;
    }
    if (finishTimerRef.current) {
      clearTimeout(finishTimerRef.current);
      finishTimerRef.current = null;
    }
    if (safetyTimerRef.current) {
      clearTimeout(safetyTimerRef.current);
      safetyTimerRef.current = null;
    }
  };

  const beginNavigation = (nextLabel: string) => {
    clearTimers();
    phaseRef.current = "loading";
    setLabel(nextLabel);
    setPhase("loading");
    setShowPill(false);

    // Reveal the floating status pill only if the transition takes > 90ms (avoids cached flicker)
    pillTimerRef.current = setTimeout(() => {
      if (phaseRef.current === "loading") {
        setShowPill(true);
      }
    }, 90);

    // Safety cap in case navigation is aborted offline or cancelled externally
    safetyTimerRef.current = setTimeout(() => {
      phaseRef.current = "idle";
      setShowPill(false);
      setPhase("idle");
    }, 10000);
  };

  useEffect(() => {
    const current = normalizePath(pathname);
    if (current !== prevPathRef.current) {
      prevPathRef.current = current;
      if (phaseRef.current !== "idle") {
        clearTimers();
        phaseRef.current = "finishing";
        setPhase("finishing");
        setShowPill(false);
        finishTimerRef.current = setTimeout(() => {
          phaseRef.current = "idle";
          setPhase("idle");
        }, 220);
      }
    }
  }, [pathname]);

  useEffect(() => {
    const onDocumentClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

      const anchor = (e.target as HTMLElement | null)?.closest("a[href]") as HTMLAnchorElement | null;
      if (!anchor) return;
      if (anchor.target === "_blank" || anchor.hasAttribute("download")) return;

      const rawHref = anchor.getAttribute("href");
      if (!rawHref || rawHref.startsWith("#") || rawHref.startsWith("mailto:") || rawHref.startsWith("tel:")) {
        return;
      }

      let parsed: URL;
      try {
        parsed = new URL(anchor.href, window.location.href);
      } catch {
        return;
      }

      if (parsed.origin !== window.location.origin) return;
      if (NON_PAGE_EXTENSIONS.test(parsed.pathname)) return;

      const targetPath = normalizePath(parsed.pathname);
      const currentPath = normalizePath(window.location.pathname);
      if (targetPath === currentPath) return;

      beginNavigation(getRouteLabel(targetPath));
    };

    const onPopState = () => {
      const targetPath = normalizePath(window.location.pathname);
      if (targetPath !== prevPathRef.current) {
        beginNavigation(getRouteLabel(targetPath));
      }
    };

    document.addEventListener("click", onDocumentClick, { capture: true });
    window.addEventListener("popstate", onPopState);
    return () => {
      clearTimers();
      document.removeEventListener("click", onDocumentClick, { capture: true });
      window.removeEventListener("popstate", onPopState);
    };
  }, []);

  if (phase === "idle") {
    return null;
  }

  return (
    <div className="route-progress-root" data-phase={phase}>
      {phase === "loading" ? (
        <progress className="route-progress-bar" aria-label={label} />
      ) : (
        <progress className="route-progress-bar" value={1} max={1} aria-label={label} />
      )}

      {showPill && phase === "loading" && (
        <div className="route-loading-pill" role="status" aria-live="polite">
          <progress className="route-spinner" aria-label={label} />
          <span className="route-loading-label">{label}</span>
        </div>
      )}
    </div>
  );
};

export default RouteProgress;
