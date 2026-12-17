"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import ServiceIcon from "@/components/ServiceIcon";
import {
  HERO_CONTENT,
  IMAGES,
  NAV_LINKS,
  SERVICES_CONTENT,
} from "@/data/siteContent";

export default function Navbar() {
  const pathname = usePathname();
  const navRef = useRef<HTMLElement>(null);
  const dropdownTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeHash, setActiveHash] = useState<string>("");

  const isServiceRoute = pathname?.startsWith("/services");

  useEffect(() => {
    setMenuOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (pathname !== "/") {
      setActiveHash("");
      return;
    }

    const trackedIds = ["services", "proj", "footer"];
    const sections = trackedIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0 || typeof IntersectionObserver === "undefined") {
      return;
    }

    const visible = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        }
        const current = trackedIds.find((id) => visible.has(id));
        setActiveHash(current ? `/#${current}` : "");
      },
      { rootMargin: "-35% 0px -30% 0px", threshold: 0.01 },
    );

    for (const el of sections) observer.observe(el);
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setServicesOpen(false);
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const navEl = navRef.current;
    if (!navEl) return;
    const rect = navEl.getBoundingClientRect();
    navEl.style.setProperty("--gx", `${e.clientX - rect.left}px`);
    navEl.style.setProperty("--gy", `${e.clientY - rect.top}px`);
  };

  const openServicesMenu = () => {
    if (dropdownTimerRef.current) {
      clearTimeout(dropdownTimerRef.current);
      dropdownTimerRef.current = null;
    }
    setServicesOpen(true);
  };

  const closeServicesMenuSoon = () => {
    dropdownTimerRef.current = setTimeout(() => {
      setServicesOpen(false);
    }, 140);
  };

  return (
    <div className="nav-shell">
      <nav
        ref={navRef}
        className={`lg-nav dark${scrolled ? " is-scrolled" : ""}`}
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
          {NAV_LINKS.map((link) => {
            if (link.href === "/#services") {
              return (
                <div
                  key={link.href}
                  className="nav-services-wrap"
                  onMouseEnter={openServicesMenu}
                  onMouseLeave={closeServicesMenuSoon}
                >
                  <Link
                    href={link.href}
                    className={`nav-link-services${isServiceRoute || activeHash === link.href ? " is-active" : ""}`}
                    aria-expanded={servicesOpen}
                    aria-haspopup="true"
                  >
                    <span>{link.label}</span>
                    <svg
                      className={`nav-chevron${servicesOpen ? " is-open" : ""}`}
                      width="13"
                      height="13"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </Link>
                  {servicesOpen && (
                    <div
                      className="nav-dropdown"
                      role="menu"
                      aria-label="Services submenu"
                    >
                      {SERVICES_CONTENT.items.map((service) => {
                        const activeItem = pathname === service.href;
                        return (
                          <Link
                            key={service.slug}
                            href={service.href}
                            role="menuitem"
                            className={`nav-dropdown-item${activeItem ? " is-active" : ""}`}
                            onClick={() => setServicesOpen(false)}
                          >
                            <span className="nav-dropdown-icon" aria-hidden="true">
                              <ServiceIcon name={service.icon} />
                            </span>
                            <span className="nav-dropdown-copy">
                              <strong>{service.title}</strong>
                              <small>{service.description}</small>
                            </span>
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            }

            return (
              <Link
                key={link.href}
                href={link.href}
                className={activeHash === link.href ? "is-active" : undefined}
              >
                {link.label}
              </Link>
            );
          })}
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
          <div className="drawer-services" aria-label="Service pages">
            {SERVICES_CONTENT.items.map((service) => (
              <Link
                key={service.slug}
                href={service.href}
                className={`drawer-service-link${pathname === service.href ? " is-active" : ""}`}
                onClick={() => setMenuOpen(false)}
              >
                {service.title}
              </Link>
            ))}
          </div>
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
