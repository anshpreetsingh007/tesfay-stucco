"use client";

import { useEffect } from "react";
import { observeRevealElements } from "@/lib/scrollEffects";

export default function ServicePageEffects() {
  useEffect(() => {
    const disconnectReveal = observeRevealElements();

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reducedMotion) {
      return disconnectReveal;
    }

    const WHEEL_SPEED = 11;
    const WHEEL_SCALE = 0.95;
    let rafId = 0;
    let lastTime = 0;
    let wheelActive = false;
    let targetY = window.scrollY;
    let currentY = window.scrollY;
    const heroImg = document.querySelector<HTMLElement>(".service-hero-media img");

    const updateParallax = () => {
      if (!heroImg) return;
      const progress = Math.max(0, Math.min(1, window.scrollY / 520));
      heroImg.style.setProperty("--hero-shift", `${(progress * 22).toFixed(1)}px`);
      heroImg.style.setProperty("--hero-scale", (1 + progress * 0.05).toFixed(4));
    };

    const step = (now: number) => {
      const dt = lastTime ? Math.min(0.05, (now - lastTime) / 1000) : 1 / 60;
      lastTime = now;

      if (wheelActive) {
        const factor = 1 - Math.exp(-WHEEL_SPEED * dt);
        currentY += (targetY - currentY) * factor;
        if (Math.abs(targetY - currentY) < 0.4) {
          currentY = targetY;
          wheelActive = false;
        }
        window.scrollTo({ top: currentY, behavior: "instant" as ScrollBehavior });
      }

      updateParallax();

      if (wheelActive) {
        rafId = requestAnimationFrame(step);
      } else {
        rafId = 0;
        lastTime = 0;
      }
    };

    const wake = () => {
      if (!rafId) {
        lastTime = 0;
        rafId = requestAnimationFrame(step);
      }
    };

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || e.metaKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
        return;
      }
      e.preventDefault();

      let delta = e.deltaY;
      if (e.deltaMode === 1) delta *= 18;
      else if (e.deltaMode === 2) delta *= window.innerHeight;

      if (!wheelActive) {
        currentY = window.scrollY;
        targetY = currentY;
        wheelActive = true;
      }

      const maxScroll = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      targetY = Math.max(0, Math.min(maxScroll, targetY + delta * WHEEL_SCALE));
      wake();
    };

    const cancelWheel = () => {
      if (wheelActive) {
        wheelActive = false;
        currentY = window.scrollY;
        targetY = currentY;
      }
    };

    updateParallax();
    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("scroll", updateParallax, { passive: true });
    window.addEventListener("pointerdown", cancelWheel, { passive: true });
    window.addEventListener("keydown", cancelWheel, { passive: true });
    window.addEventListener("hashchange", cancelWheel);

    return () => {
      disconnectReveal();
      cancelAnimationFrame(rafId);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("scroll", updateParallax);
      window.removeEventListener("pointerdown", cancelWheel);
      window.removeEventListener("keydown", cancelWheel);
      window.removeEventListener("hashchange", cancelWheel);
    };
  }, []);

  return null;
}
