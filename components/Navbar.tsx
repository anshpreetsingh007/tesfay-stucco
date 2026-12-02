"use client";

import { useRef } from "react";
import { HERO_CONTENT, IMAGES, NAV_LINKS } from "@/data/siteContent";

export default function Navbar() {
  const navRef = useRef<HTMLElement>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const navEl = navRef.current;
    if (!navEl) return;
    const rect = navEl.getBoundingClientRect();
    navEl.style.setProperty("--gx", `${e.clientX - rect.left}px`);
    navEl.style.setProperty("--gy", `${e.clientY - rect.top}px`);
  };

  return (
    <nav
      ref={navRef}
      className="lg-nav dark"
      aria-label="Primary"
      onPointerMove={handlePointerMove}
    >
      <a className="brand" href="#hero" aria-label="Tesfay Stucco Inc home">
        <img src={IMAGES.logo} alt="Tesfay Stucco Inc" />
      </a>
      <div className="lg-links">
        {NAV_LINKS.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
        <a className="cta" href={HERO_CONTENT.ctaHref}>
          <span>{HERO_CONTENT.ctaLabel}</span>
          <span className="btn-arrow" aria-hidden="true">
            →
          </span>
        </a>
      </div>
    </nav>
  );
}
