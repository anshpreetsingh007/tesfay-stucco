import type { RefObject } from "react";
import { HERO_CONTENT, IMAGES } from "@/data/siteContent";

interface HeroSectionProps {
  sectionRef: RefObject<HTMLElement | null>;
  imageRef: RefObject<HTMLDivElement | null>;
  primaryRef: RefObject<HTMLDivElement | null>;
  secondaryRef: RefObject<HTMLDivElement | null>;
}

export default function HeroSection({
  sectionRef,
  imageRef,
  primaryRef,
  secondaryRef,
}: HeroSectionProps) {
  return (
    <section id="hero" ref={sectionRef}>
      <div className="stage">
        <div
          id="heroimg"
          ref={imageRef}
          className="bg graded-media"
          style={{ backgroundImage: `url(${IMAGES.hero})` }}
        />
        <div className="h" id="h1" ref={primaryRef}>
          <span className="tag">{HERO_CONTENT.tag}</span>
          <h1>
            {HERO_CONTENT.headlineTop}
            <br />
            {HERO_CONTENT.headlineBottom}
          </h1>
          <p>{HERO_CONTENT.subtitle}</p>
          <a className="btn" href={HERO_CONTENT.ctaHref}>
            {HERO_CONTENT.ctaLabel}
          </a>
        </div>
        <div className="h" id="h2" ref={secondaryRef}>
          <h2>
            {HERO_CONTENT.secondaryHeadlineTop}
            <br />
            {HERO_CONTENT.secondaryHeadlineBottom}
          </h2>
        </div>
      </div>
    </section>
  );
}
