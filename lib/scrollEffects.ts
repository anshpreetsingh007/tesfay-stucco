export function observeRevealElements(): () => void {
  const revealTargets = Array.from(
    document.querySelectorAll<HTMLElement>("[data-reveal]"),
  );

  if (revealTargets.length === 0) {
    return () => {};
  }

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  if (reducedMotion || typeof IntersectionObserver === "undefined") {
    for (const el of revealTargets) {
      el.classList.add("in-view");
    }
    return () => {};
  }

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.14, rootMargin: "0px 0px -36px 0px" },
  );

  for (const el of revealTargets) {
    observer.observe(el);
  }

  return () => observer.disconnect();
}
