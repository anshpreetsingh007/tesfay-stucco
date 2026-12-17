"use client";

import { useEffect, useRef } from "react";
import { ABOUT_CONTENT } from "@/data/siteContent";

export default function AboutSection() {
  const carouselRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reducedMotion) return;

    let rafId = 0;
    let position = 0;
    let lastTime = 0;

    const spin = (time: number) => {
      const container = carouselRef.current;
      if (container) {
        const cards = container.querySelectorAll<HTMLDivElement>(".cd");
        const count = cards.length;
        if (count > 0) {
          const width = cards[0].offsetWidth;
          const dt = lastTime ? Math.min(time - lastTime, 50) : 0;
          lastTime = time;
          position += (dt / 1000) * 0.38;

          for (let i = 0; i < count; i++) {
            const offset =
              (((i - position + count / 2) % count) + count) % count -
              count / 2;
            const absOffset = Math.min(Math.abs(offset), 4);
            const sign = offset < 0 ? -1 : 1;
            const x = sign * width * (1.19 * absOffset - 0.105 * absOffset * absOffset);
            const z = 40 * absOffset * absOffset;
            const opacity =
              absOffset < 3.3 ? 1 : Math.max(0, 1 - (absOffset - 3.3) / 0.7);

            cards[i].style.transform = `translateX(${x}px) translateZ(${z}px) rotateY(${-offset * 9}deg)`;
            cards[i].style.opacity = String(opacity);
            cards[i].style.zIndex = String(Math.round(absOffset * 10));
          }
        }
      }
      rafId = requestAnimationFrame(spin);
    };

    rafId = requestAnimationFrame(spin);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <section id="about">
      <div className="stage">
        <div className="section-divider" aria-hidden="true">
          <span className="section-divider-line" />
          <span className="section-divider-diamond" />
          <span className="section-divider-line is-right" />
        </div>
        <h2 className="t" data-reveal="">
          {ABOUT_CONTENT.heading}
        </h2>
        <p className="lead" data-reveal="">
          {ABOUT_CONTENT.lead}
        </p>
        <div id="cf" ref={carouselRef}>
          {ABOUT_CONTENT.carouselImages.map((src, index) => (
            <div
              key={`${src}-${index}`}
              className="cd bg graded-media"
              style={{ backgroundImage: `url(${src})` }}
            />
          ))}
        </div>
        <div className="section-bridge" data-reveal="">
          <div className="section-divider" aria-hidden="true">
            <span className="section-divider-line" />
            <span className="section-divider-diamond" />
            <span className="section-divider-line is-right" />
          </div>
          <p className="section-bridge-text">
            Crafted for Alberta seasons — residential, commercial &amp; custom finishes.
          </p>
        </div>
      </div>
    </section>
  );
}
