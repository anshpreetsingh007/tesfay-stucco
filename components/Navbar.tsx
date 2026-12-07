"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { HERO_CONTENT, IMAGES, NAV_LINKS } from "@/data/siteContent";

export default function Navbar() {
  const navRef = useRef<HTMLElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const navEl = navRef.current;
    if (!navEl) return;
    const rect = navEl.getBoundingClientRect();
    navEl.style.setProperty("--gx", `${e.clientX - rect.left}px`);
    navEl.style.setProperty("--gy", `${e.clientY - rect.top}px`);
  };

  return (
    <div className="nav-shell">
      <nav
        ref={navRef}
        className="lg-nav dark"
        aria-label="Primary"
        onPointerMove={handlePointerMove}
      >
        <Link
          className="brand-group"
          href="/#hero"
          aria-label="Tesfay Stucco Inc home"
          onClick={() => setMenuOpen(false)}
        >
          <span className="brand">
            <img src={IMAGES.logo} alt="Tesfay Stucco Inc" />
          </span>
          <span className="brand-title">Tesfay Stucco</span>
        </Link>
        <div className="lg-links">
          {NAV_LINKS.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
          <a className="cta" href={HERO_CONTENT.ctaHref}>
            <span className="cta-full">{HERO_CONTENT.ctaLabel}</span>
            <span className="cta-short">Quote</span>
            <span className="btn-arrow" aria-hidden="true">
              →
            </span>
          </a>
          <button
            type="button"
            className="nav-toggle"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
            >
              {menuOpen ? (
                <>
                  <line x1="6" y1="6" x2="18" y2="18" />
                  <line x1="18" y1="6" x2="6" y2="18" />
                </>
              ) : (
                <>
                  <line x1="4" y1="7" x2="20" y2="7" />
                  <line x1="4" y1="12" x2="20" y2="12" />
                  <line x1="4" y1="17" x2="20" y2="17" />
                </>
              )}
            </svg>
          </button>
        </div>
      </nav>
      {menuOpen && (
        <div className="lg-drawer" role="dialog" aria-label="Mobile navigation">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <a
            className="drawer-cta"
            href={HERO_CONTENT.ctaHref}
            onClick={() => setMenuOpen(false)}
          >
            <span>{HERO_CONTENT.ctaLabel}</span>
            <span aria-hidden="true">→</span>
          </a>
        </div>
      )}
    </div>
  );
}
