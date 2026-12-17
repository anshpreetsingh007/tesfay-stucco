"use client";

import { useEffect, useRef, useState } from "react";
import HeroSection from "@/components/HeroSection";
import PromiseSection from "@/components/PromiseSection";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";
import ValuesTimeline from "@/components/ValuesTimeline";
import BeforeAfterSection from "@/components/BeforeAfterSection";
import ProjectsShowcase from "@/components/ProjectsShowcase";
import FaqSection from "@/components/FaqSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import { PROJECTS_CONTENT } from "@/data/siteContent";
import { observeRevealElements } from "@/lib/scrollEffects";

function clamp01(x: number) {
  return Math.max(0, Math.min(1, x));
}

function progress(el: HTMLElement) {
  const r = el.getBoundingClientRect();
  return clamp01(-r.top / Math.max(1, r.height - window.innerHeight));
}

function smoothstep(t: number) {
  return t * t * (3 - 2 * t);
}

export default function StuccoShowcase() {
  const heroRef = useRef<HTMLElement>(null);
  const heroImgRef = useRef<HTMLDivElement>(null);
  const h1Ref = useRef<HTMLDivElement>(null);
  const h2Ref = useRef<HTMLDivElement>(null);
  const wordsRef = useRef<HTMLElement>(null);
  const wpRef = useRef<HTMLParagraphElement>(null);
  const wordsBarRef = useRef<HTMLSpanElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const timelineFillRef = useRef<HTMLDivElement>(null);
  const projRef = useRef<HTMLElement>(null);

  const [activeProject, setActiveProject] = useState(0);
  const activeProjectRef = useRef(0);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reducedMotion) return;

    const state = {
      hero: 0,
      words: 0,
      timeline: 0,
    };

    let initialized = false;
    let rafId = 0;
    let lastTime = 0;
    let wheelActive = false;
    let targetY = window.scrollY;
    let currentY = window.scrollY;
    const DAMP_SPEED = 7.5;
    const WHEEL_SPEED = 11;
    const WHEEL_SCALE = 0.95;
    const EPSILON = 0.00025;

    const readTargets = () => {
      const hero = heroRef.current ? progress(heroRef.current) : 0;

      let words = 0;
      if (wordsRef.current) {
        const wr = wordsRef.current.getBoundingClientRect();
        const span = Math.max(1, wr.height - window.innerHeight * 0.35);
        words = clamp01((window.innerHeight * 0.72 - wr.top) / span);
      }

      let timeline = 0;
      if (timelineRef.current) {
        const tr = timelineRef.current.getBoundingClientRect();
        timeline = clamp01(
          (window.innerHeight * 0.6 - tr.top) / Math.max(1, tr.height),
        );
      }

      return { hero, words, timeline };
    };

    const applyFrame = () => {
      const hero = heroRef.current;
      const hi = heroImgRef.current;
      const h1 = h1Ref.current;
      const h2 = h2Ref.current;
      const wp = wpRef.current;
      const tl = timelineRef.current;
      const tf = timelineFillRef.current;
      const pj = projRef.current;

      if (hero && hi && h1 && h2) {
        const p = state.hero;
        const exitInset = smoothstep(clamp01((p - 0.72) / 0.28));
        hi.style.clipPath = `inset(${exitInset * 3.5}% ${exitInset * 3.5}% round ${exitInset * 24}px)`;
        hi.style.transform = `scale(${1.05 - smoothstep(clamp01(p / 0.85)) * 0.05})`;

        const f = smoothstep(clamp01((p - 0.14) / 0.26));
        h1.style.opacity = String(1 - f);
        h1.style.transform = `translateY(${-f * 48}px) scale(${1 - f * 0.05})`;
        h1.style.filter = f > 0.01 ? `blur(${(f * 8).toFixed(2)}px)` : "none";

        const a = smoothstep(clamp01((p - 0.42) / 0.22));
        const b = smoothstep(clamp01((p - 0.86) / 0.14));
        h2.style.opacity = String(a * (1 - b));
        h2.style.transform = `translateY(${(1 - a) * 38}px)`;
        h2.style.filter =
          a < 0.99 ? `blur(${((1 - a) * 8).toFixed(2)}px)` : "none";
      }

      if (wp) {
        const spans = wp.querySelectorAll("span");
        const n = spans.length;
        const head = state.words * (n + 2.4);
        for (let i = 0; i < n; i++) {
          const t = smoothstep(clamp01((head - i) / 2.6));
          spans[i].style.opacity = (0.14 + 0.86 * t).toFixed(3);
        }
      }

      if (wordsBarRef.current) {
        wordsBarRef.current.style.transform = `scaleX(${clamp01(state.words).toFixed(4)})`;
      }

      if (tl && tf) {
        tf.style.height = `${state.timeline * 100}%`;
        const items = tl.querySelectorAll<HTMLDivElement>(".vi");
        const threshold = window.innerHeight * 0.62;
        for (let i = 0; i < items.length; i++) {
          items[i].classList.toggle(
            "on",
            items[i].getBoundingClientRect().top < threshold,
          );
        }
      }

      if (pj) {
        const slideCount = PROJECTS_CONTENT.slides.length;
        const k = Math.min(
          slideCount - 1,
          Math.floor(progress(pj) * slideCount),
        );
        if (k !== activeProjectRef.current) {
          activeProjectRef.current = k;
          setActiveProject(k);
        }
      }
    };

    const step = (now: number) => {
      const dt = lastTime ? Math.min(0.05, (now - lastTime) / 1000) : 1 / 60;
      lastTime = now;

      if (wheelActive) {
        const wheelFactor = 1 - Math.exp(-WHEEL_SPEED * dt);
        currentY += (targetY - currentY) * wheelFactor;
        if (Math.abs(targetY - currentY) < 0.4) {
          currentY = targetY;
          wheelActive = false;
        }
        window.scrollTo({ top: currentY, behavior: "instant" as ScrollBehavior });
      }

      const targets = readTargets();

      if (!initialized) {
        state.hero = targets.hero;
        state.words = targets.words;
        state.timeline = targets.timeline;
        initialized = true;
        applyFrame();
        rafId = 0;
        return;
      }

      const factor = 1 - Math.exp(-DAMP_SPEED * dt);
      state.hero += (targets.hero - state.hero) * factor;
      state.words += (targets.words - state.words) * factor;
      state.timeline += (targets.timeline - state.timeline) * factor;

      const settled =
        !wheelActive &&
        Math.abs(targets.hero - state.hero) < EPSILON &&
        Math.abs(targets.words - state.words) < EPSILON &&
        Math.abs(targets.timeline - state.timeline) < EPSILON;

      if (settled) {
        state.hero = targets.hero;
        state.words = targets.words;
        state.timeline = targets.timeline;
        applyFrame();
        rafId = 0;
        lastTime = 0;
        return;
      }

      applyFrame();
      rafId = requestAnimationFrame(step);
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

    const disconnectReveal = observeRevealElements();

    wake();
    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("pointerdown", cancelWheel, { passive: true });
    window.addEventListener("keydown", cancelWheel, { passive: true });
    window.addEventListener("hashchange", cancelWheel);
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("resize", wake);

    return () => {
      disconnectReveal();
      cancelAnimationFrame(rafId);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("pointerdown", cancelWheel);
      window.removeEventListener("keydown", cancelWheel);
      window.removeEventListener("hashchange", cancelWheel);
      window.removeEventListener("scroll", wake);
      window.removeEventListener("resize", wake);
    };
  }, []);

  const handleSelectProject = (index: number) => {
    const pj = projRef.current;
    if (!pj) return;
    const rect = pj.getBoundingClientRect();
    const sectionTop = window.scrollY + rect.top;
    const scrollable = Math.max(1, pj.offsetHeight - window.innerHeight);
    const slideCount = PROJECTS_CONTENT.slides.length;
    const targetProgress = (index + 0.15) / slideCount;
    window.scrollTo({
      top: sectionTop + scrollable * Math.min(0.98, Math.max(0, targetProgress)),
      behavior: "smooth",
    });
  };

  return (
    <>
      <HeroSection
        sectionRef={heroRef}
        imageRef={heroImgRef}
        primaryRef={h1Ref}
        secondaryRef={h2Ref}
      />
      <PromiseSection
        sectionRef={wordsRef}
        paragraphRef={wpRef}
        barRef={wordsBarRef}
      />
      <AboutSection />
      <ServicesSection />
      <ValuesTimeline timelineRef={timelineRef} fillRef={timelineFillRef} />
      <BeforeAfterSection />
      <ProjectsShowcase
        sectionRef={projRef}
        activeIndex={activeProject}
        onSelectSlide={handleSelectProject}
      />
      <FaqSection />
      <ContactSection />
      <Footer />
    </>
  );
}
