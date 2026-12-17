import type { RefObject } from "react";
import { PROJECTS_CONTENT } from "@/data/siteContent";

interface ProjectsShowcaseProps {
  sectionRef: RefObject<HTMLElement | null>;
  activeIndex: number;
  onSelectSlide: (index: number) => void;
}

export default function ProjectsShowcase({
  sectionRef,
  activeIndex,
  onSelectSlide,
}: ProjectsShowcaseProps) {
  const activeSlide =
    PROJECTS_CONTENT.slides[activeIndex] ?? PROJECTS_CONTENT.slides[0];

  return (
    <>
      <section className="proj-intro">
        <h2 className="t" data-reveal="">
          {PROJECTS_CONTENT.introHeading}
        </h2>
      </section>
      <section id="proj" ref={sectionRef}>
        <div className="stage">
          <div id="pi">
            {PROJECTS_CONTENT.slides.map((slide, index) => (
              <div
                key={slide.number}
                className={`bg graded-media${index === activeIndex ? " on" : ""}`}
                style={{ backgroundImage: `url(${slide.image})` }}
              />
            ))}
          </div>
          <div id="pl">
            <div className="proj-top">
              <div id="pnum" key={`num-${activeSlide.number}`} className="swap">
                {activeSlide.number}
              </div>
              <div
                className="proj-nav"
                role="tablist"
                aria-label="Project slides"
              >
                {PROJECTS_CONTENT.slides.map((slide, index) => {
                  const isActive = index === activeIndex;
                  return (
                    <button
                      key={slide.number}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`View project ${slide.number}: ${slide.title}`}
                      className={`proj-pill${isActive ? " is-active" : ""}`}
                      onClick={() => onSelectSlide(index)}
                    >
                      <span>{slide.number}</span>
                    </button>
                  );
                })}
              </div>
            </div>
            <div key={`copy-${activeSlide.number}`} className="swap">
              <h3 id="pt">{activeSlide.title}</h3>
              <p id="pd">{activeSlide.description}</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
