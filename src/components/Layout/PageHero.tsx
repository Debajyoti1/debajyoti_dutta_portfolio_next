import React from "react";
import Link from "next/link";

interface PageHeroProps {
  kicker: string;
  titleLead: string;
  titleAccent: string;
  description: string;
  currentPage: string;
  actions?: { label: string; href: string; external?: boolean; variant?: "primary" | "accent" | "ghost" }[];
}

const PageHero: React.FC<PageHeroProps> = ({
  kicker,
  titleLead,
  titleAccent,
  description,
  currentPage,
  actions = [],
}) => {
  return (
    <section className="page-hero">
      <div className="page-hero-glow" aria-hidden="true" />
      <div className="site-container" style={{ position: "relative", zIndex: 2 }}>
        <nav className="breadcrumb-nav" aria-label="Breadcrumb">
          <ol className="breadcrumb-list">
            <li>
              <Link href="/">Home</Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <span className="breadcrumb-current" aria-current="page">
                {currentPage}
              </span>
            </li>
          </ol>
        </nav>

        <span className="section-kicker">{kicker}</span>
        <h1 className="page-hero-title">
          {titleLead} <span className="gradient-text">{titleAccent}</span>
        </h1>
        <p className="page-hero-desc">{description}</p>

        {actions.length > 0 && (
          <div className="page-hero-actions">
            {actions.map((act) => {
              const cls =
                act.variant === "accent"
                  ? "btn-pill-accent"
                  : act.variant === "ghost"
                  ? "btn-pill-ghost"
                  : "btn-pill-primary";
              return act.external ? (
                <a
                  key={act.label}
                  href={act.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cls}
                >
                  {act.label}
                </a>
              ) : (
                <Link key={act.label} href={act.href} className={cls}>
                  {act.label}
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

export default PageHero;
