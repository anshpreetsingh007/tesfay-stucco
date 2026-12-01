"use client";

import { useEffect, useRef, useState } from "react";

const LINKS = [
  { href: "#work", label: "Work" },
  { href: "#services", label: "Services" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const navRef = useRef<HTMLElement>(null);
  const [isDarkGlass, setIsDarkGlass] = useState(true);

  useEffect(() => {
    const dm = window.matchMedia("(prefers-color-scheme: dark)");

    const updateTone = () => {
      const theme = document.documentElement.dataset.theme;
      if (theme === "dark" || (theme !== "light" && dm.matches)) {
        setIsDarkGlass(true);
        return;
      }

      const navEl = navRef.current;
      const wordsEl = document.getElementById("words");
      const servicesEl = document.getElementById("services");
      if (!navEl || !wordsEl || !servicesEl) return;

      const navRect = navEl.getBoundingClientRect();
      const midY = navRect.top + navRect.height / 2;
      const wRect = wordsEl.getBoundingClientRect();
      const sRect = servicesEl.getBoundingClientRect();
      const overLightSection =
        (wRect.top <= midY && wRect.bottom >= midY) ||
        (sRect.top <= midY && sRect.bottom >= midY);

      setIsDarkGlass(!overLightSection);
    };

    let rafId = 0;
    const onScrollOrResize = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateTone);
    };

    updateTone();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize);
    dm.addEventListener?.("change", updateTone);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
      dm.removeEventListener?.("change", updateTone);
    };
  }, []);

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
      className={`lg-nav${isDarkGlass ? " dark" : ""}`}
      aria-label="Primary"
      onPointerMove={handlePointerMove}
    >
      <a className="brand" href="#hero" aria-label="Tesfay Stucco Inc home">
        <img src="/images/logo.jpg" alt="Tesfay Stucco Inc" />
      </a>
      <div className="lg-links">
        {LINKS.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
