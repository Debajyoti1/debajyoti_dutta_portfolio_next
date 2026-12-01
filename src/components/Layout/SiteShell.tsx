"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import Navbar from "@/components/NavBar/Navbar";
import SiteFooter from "@/components/Layout/SiteFooter";
import SvgSprite from "@/components/Layout/SvgSprite";
import { portfolioData } from "@/data/data";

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

  const normalized = pathname.endsWith("/") ? pathname : `${pathname}/`;
  const showCtaBanner = normalized !== "/contact/";

  return (
    <>
      <SvgSprite />
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar
        onOpenSearch={() => setSearchOpen(true)}
        onOpenTerminal={() => setTerminalOpen(true)}
      />

      <main id="main-content" tabIndex={-1}>
        {children}
      </main>

      <SiteFooter
        email={portfolioData.contact.email}
        socials={portfolioData.contact.socials}
        onOpenTerminal={() => setTerminalOpen(true)}
        showCtaBanner={showCtaBanner}
      />

      <QuickAccessOverlay
        allLinks={portfolioData.allLinks}
        searchOpen={searchOpen}
        onOpenSearch={() => setSearchOpen(true)}
        onCloseSearch={() => setSearchOpen(false)}
        terminalOpen={terminalOpen}
        onOpenTerminal={() => setTerminalOpen(true)}
        onCloseTerminal={() => setTerminalOpen(false)}
      />
    </>
  );
};

export default SiteShell;
