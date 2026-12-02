import type { CSSProperties, RefObject } from "react";
import { Fragment } from "react";
import { HERO_CONTENT, IMAGES } from "@/data/siteContent";

interface HeroSectionProps {
  sectionRef: RefObject<HTMLElement | null>;
  imageRef: RefObject<HTMLDivElement | null>;
  primaryRef: RefObject<HTMLDivElement | null>;
  secondaryRef: RefObject<HTMLDivElement | null>;
}

function renderRevealWords(text: string, startIndex: number, stepMs = 45) {
  const words = text.split(" ");
  return words.map((word, index) => (
    <Fragment key={`${word}-${startIndex + index}`}>
      <span
        className="word-reveal"
        style={
          {
            "--wd": `${(startIndex + index) * stepMs}ms`,
          } as CSSProperties
        }
      >
        {word}
      </span>
      {index < words.length - 1 ? " " : ""}
    </Fragment>
  ));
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
              {renderRevealWords(HERO_CONTENT.tag, 0, 45)}
            </span>
            <span className="tag-line tag-line-r" aria-hidden="true" />
          </div>
          <h1>
            <span className="h1-primary">
              {renderRevealWords(HERO_CONTENT.headlineTop, tagWords, 65)}
            </span>
            <br />
            <span className="h1-accent">
              {renderRevealWords(
                HERO_CONTENT.headlineBottom,
                tagWords + topWords,
                65,
              )}
            </span>
          </h1>
          <p>{renderRevealWords(HERO_CONTENT.subtitle, subStart, 36)}</p>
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
