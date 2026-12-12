"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import Navbar from "@/components/NavBar/Navbar";
import RouteProgress from "@/components/Layout/RouteProgress";
import SiteFooter from "@/components/Layout/SiteFooter";
import SvgSprite from "@/components/Layout/SvgSprite";
import { siteContact, siteLinks } from "@/data/siteLinks";

const QuickAccessOverlay = dynamic(
  () => import("@/components/QuickAccess/QuickAccessOverlay"),
  { ssr: false }
);

interface SiteShellProps {
  children: React.ReactNode;
}

const SiteShell: React.FC<SiteShellProps> = ({ children }) => {
  const pathname = usePathname();
  const [searchOpen, setSearchOpen] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [overlayReady, setOverlayReady] = useState(false);

  const normalized = pathname.endsWith("/") ? pathname : `${pathname}/`;
  const showCtaBanner = normalized !== "/contact/";

  // Defer QuickAccessOverlay JS chunk until scroll or keyboard shortcut so initial FCP/TBT stay near zero
  useEffect(() => {
    const onScroll = () => {
      if (window.scrollY > 220) {
        setOverlayReady(true);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      const typing = tag === "INPUT" || tag === "TEXTAREA";
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOverlayReady(true);
        setSearchOpen(true);
      } else if (!typing && e.key === "/") {
        e.preventDefault();
        setOverlayReady(true);
        setSearchOpen(true);
      } else if (!typing && (e.key === "~" || e.key === "`")) {
        e.preventDefault();
        setOverlayReady(true);
        setTerminalOpen(true);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  return (
    <>
      <RouteProgress />
      <SvgSprite />
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar
        onOpenSearch={() => {
          setOverlayReady(true);
          setSearchOpen(true);
        }}
        onOpenTerminal={() => {
          setOverlayReady(true);
          setTerminalOpen(true);
        }}
      />

      <main id="main-content" tabIndex={-1}>
        {children}
      </main>

      <SiteFooter
        email={siteContact.email}
        socials={siteContact.socials}
        onOpenTerminal={() => {
          setOverlayReady(true);
          setTerminalOpen(true);
        }}
        showCtaBanner={showCtaBanner}
      />

      {(overlayReady || searchOpen || terminalOpen) && (
        <QuickAccessOverlay
          allLinks={siteLinks}
          searchOpen={searchOpen}
          onOpenSearch={() => setSearchOpen(true)}
          onCloseSearch={() => setSearchOpen(false)}
          terminalOpen={terminalOpen}
          onOpenTerminal={() => setTerminalOpen(true)}
          onCloseTerminal={() => setTerminalOpen(false)}
        />
      )}
    </>
  );
};

export default SiteShell;
