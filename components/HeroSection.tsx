import type { RefObject } from "react";
import RevealWords from "@/components/RevealWords";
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
  const tagWords = HERO_CONTENT.tag.split(" ").length;
  const topWords = HERO_CONTENT.headlineTop.split(" ").length;
  const bottomWords = HERO_CONTENT.headlineBottom.split(" ").length;
  const subStart = tagWords + topWords + bottomWords;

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
          <div className="tag-wrap">
            <span className="tag-line tag-line-l" aria-hidden="true" />
            <span className="tag">
              <RevealWords text={HERO_CONTENT.tag} startIndex={0} stepMs={45} />
            </span>
            <span className="tag-line tag-line-r" aria-hidden="true" />
          </div>
          <h1>
            <span className="h1-primary">
              <RevealWords
                text={HERO_CONTENT.headlineTop}
                startIndex={tagWords}
                stepMs={65}
              />
            </span>
            <br />
            <span className="h1-accent">
              <RevealWords
                text={HERO_CONTENT.headlineBottom}
                startIndex={tagWords + topWords}
                stepMs={65}
              />
            </span>
          </h1>
          <p>
            <RevealWords
              text={HERO_CONTENT.subtitle}
              startIndex={subStart}
              stepMs={36}
            />
          </p>
          <a className="btn btn-hero" href={HERO_CONTENT.ctaHref}>
            <span>{HERO_CONTENT.ctaLabel}</span>
            <span className="btn-arrow" aria-hidden="true">
              →
            </span>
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
