"use client";

import { useEffect, useRef } from "react";

const PROMISE_WORDS =
  "Every wall is a promise. We prepare it, coat it, and finish it so it keeps looking sharp, season after season.".split(
    " ",
  );

const PROJECTS = [
  {
    src: "/images/work-warehouse.jpg",
    title: "Warehouse bays, brown and white finish",
  },
  {
    src: "/images/work-commercial.jpg",
    title: "Two-storey commercial building",
  },
  {
    src: "/images/work-door.jpg",
    title: "Overhead door surround, clean edges",
  },
];

const SERVICES = [
  {
    title: "Commercial stucco",
    desc: "Warehouses, retail and multi-unit buildings.",
  },
  {
    title: "Residential stucco",
    desc: "New builds and full re-coats for homes.",
  },
  {
    title: "Repairs and patching",
    desc: "Cracks, damage and matched textures.",
  },
  {
    title: "Colour and texture",
    desc: "Finishes chosen to suit the building.",
  },
];

function clamp01(x: number) {
  return Math.max(0, Math.min(1, x));
}

function progress(el: HTMLElement) {
  const r = el.getBoundingClientRect();
  return clamp01(-r.top / (r.height - window.innerHeight));
}

function easeOutQuart(t: number) {
  return 1 - Math.pow(1 - t, 4);
}

function smoothstep(t: number) {
  return t * t * (3 - 2 * t);
}

export default function StuccoShowcase() {
  const heroRef = useRef<HTMLElement>(null);
  const heroImgRef = useRef<HTMLDivElement>(null);
  const h1Ref = useRef<HTMLDivElement>(null);
  const h2Ref = useRef<HTMLDivElement>(null);
  const wpRef = useRef<HTMLParagraphElement>(null);
  const galRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const baRef = useRef<HTMLElement>(null);
  const bforeRef = useRef<HTMLDivElement>(null);
  const bdivRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reducedMotion) return;

    const state = {
      hero: 0,
      words: 0,
      gal: 0,
      ba: 0,
    };

    let initialized = false;
    let rafId = 0;
    let lastTime = 0;
    const DAMP_SPEED = 5.5;
    const EPSILON = 0.00035;

    const readTargets = () => {
      const hero = heroRef.current ? progress(heroRef.current) : 0;
      const gal = galRef.current ? progress(galRef.current) : 0;
      const ba = baRef.current ? progress(baRef.current) : 0;

      let words = 0;
      if (wpRef.current) {
        const r = wpRef.current.getBoundingClientRect();
        words = clamp01(
          (window.innerHeight * 0.85 - r.top) / (window.innerHeight * 0.95),
        );
      }

      return { hero, words, gal, ba };
    };

    const applyFrame = () => {
      const hero = heroRef.current;
      const hi = heroImgRef.current;
      const h1 = h1Ref.current;
      const h2 = h2Ref.current;
      const wp = wpRef.current;
      const gal = galRef.current;
      const tr = trackRef.current;
      const ba = baRef.current;
      const bf = bforeRef.current;
      const bd = bdivRef.current;

      if (hero && hi && h1 && h2) {
        const p = state.hero;
        const e = easeOutQuart(clamp01(p / 0.54));
        const ins = 1 - e;
        hi.style.clipPath = `inset(${ins * 16}% ${ins * 20}% round ${ins * 28}px)`;
        hi.style.transform = `scale(${1 + ins * 0.12})`;

        const f = smoothstep(clamp01((p - 0.36) / 0.18));
        h1.style.opacity = String(1 - f);
        h1.style.transform = `translateY(${-f * 52}px) scale(${1 - f * 0.07})`;

        const a = smoothstep(clamp01((p - 0.58) / 0.18));
        const b = smoothstep(clamp01((p - 0.9) / 0.1));
        h2.style.opacity = String(a * (1 - b));
        h2.style.transform = `translateY(${(1 - a) * 44}px)`;
      }

      if (wp) {
        const spans = wp.querySelectorAll("span");
        const n = spans.length;
        for (let i = 0; i < n; i++) {
          spans[i].style.opacity = state.words * n > i + 0.45 ? "1" : "0.16";
        }
      }

      if (gal && tr) {
        const g = smoothstep(state.gal);
        const mx = Math.max(0, tr.scrollWidth - window.innerWidth);
        tr.style.transform = `translate3d(${-g * mx}px, 0, 0)`;
      }

      if (ba && bf && bd) {
        const s = easeOutQuart(clamp01((state.ba - 0.1) / 0.8));
        bf.style.clipPath = `inset(0 ${s * 100}% 0 0)`;
        bd.style.left = `${100 - s * 100}%`;
      }
    };

    const step = (now: number) => {
      const targets = readTargets();

      if (!initialized) {
        state.hero = targets.hero;
        state.words = targets.words;
        state.gal = targets.gal;
        state.ba = targets.ba;
        initialized = true;
        applyFrame();
        rafId = 0;
        return;
      }

      const dt = lastTime ? Math.min(0.05, (now - lastTime) / 1000) : 1 / 60;
      lastTime = now;
      const factor = 1 - Math.exp(-DAMP_SPEED * dt);

      state.hero += (targets.hero - state.hero) * factor;
      state.words += (targets.words - state.words) * factor;
      state.gal += (targets.gal - state.gal) * factor;
      state.ba += (targets.ba - state.ba) * factor;

      const settled =
        Math.abs(targets.hero - state.hero) < EPSILON &&
        Math.abs(targets.words - state.words) < EPSILON &&
        Math.abs(targets.gal - state.gal) < EPSILON &&
        Math.abs(targets.ba - state.ba) < EPSILON;

      if (settled) {
        state.hero = targets.hero;
        state.words = targets.words;
        state.gal = targets.gal;
        state.ba = targets.ba;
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

    wake();
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("resize", wake);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", wake);
      window.removeEventListener("resize", wake);
    };
  }, []);

  return (
    <>
      <section id="hero" className="pin" ref={heroRef}>
        <div className="stage">
          <div
            id="heroimg"
            ref={heroImgRef}
            style={{ backgroundImage: "url(/images/hero.jpg)" }}
          />
          <div className="h" id="h1" ref={h1Ref}>
            <h1>
              Quality stucco.
              <br />
              Solid finish.
            </h1>
            <p>Commercial and residential stucco in Calgary.</p>
          </div>
          <div className="h" id="h2" ref={h2Ref}>
            <h2>
              Built for Alberta weather.
              <br />
              Finished to last.
            </h2>
          </div>
        </div>
      </section>

      <section id="words">
        <p id="wp" ref={wpRef}>
          {PROMISE_WORDS.map((word, index) => (
            <span key={`${word}-${index}`}>
              {word}
              {index < PROMISE_WORDS.length - 1 ? " " : ""}
            </span>
          ))}
        </p>
      </section>

      <section id="gal" className="pin" ref={galRef}>
        <div className="stage">
          <h2 id="work">Recent work</h2>
          <div id="track" ref={trackRef}>
            {PROJECTS.map((project) => (
              <div key={project.title} className="card">
                <div
                  className="card-bg"
                  style={{ backgroundImage: `url(${project.src})` }}
                />
                <b>{project.title}</b>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="ba" className="pin" ref={baRef}>
        <div className="stage">
          <h2>From sheathing to finish</h2>
          <div id="bframe">
            <div
              id="bafter"
              style={{ backgroundImage: "url(/images/work-warehouse.jpg)" }}
            />
            <div
              id="bfore"
              ref={bforeRef}
              style={{ backgroundImage: "url(/images/work-commercial.jpg)" }}
            />
            <span id="bdiv" ref={bdivRef} />
            <i id="bl">In progress</i>
            <i id="br">Finished</i>
          </div>
        </div>
      </section>

      <section id="services">
        <h2>What we do</h2>
        <div className="g">
          {SERVICES.map((service) => (
            <div key={service.title}>
              <h3>{service.title}</h3>
              <p>{service.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="contact">
        <h2>Let’s talk about your wall.</h2>
        <p>Tell us about the job and we’ll get back to you.</p>
        <a className="btn" href="mailto:info@example.com">
          Request a quote
        </a>
      </section>

      <footer>
        <span>© 2026 Tesfay Stucco Inc</span>
        <span>Calgary, Alberta</span>
      </footer>
    </>
  );
}
