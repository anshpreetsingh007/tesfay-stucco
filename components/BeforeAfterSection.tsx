import type { RefObject } from "react";
import { BEFORE_AFTER_CONTENT } from "@/data/siteContent";

interface BeforeAfterSectionProps {
  sectionRef: RefObject<HTMLElement | null>;
  beforeRef: RefObject<HTMLDivElement | null>;
  dividerRef: RefObject<HTMLSpanElement | null>;
}

export default function BeforeAfterSection({
  sectionRef,
  beforeRef,
  dividerRef,
}: BeforeAfterSectionProps) {
  return (
    <section id="ba" ref={sectionRef}>
      <div className="stage">
        <h2>{BEFORE_AFTER_CONTENT.heading}</h2>
        <div id="bframe">
          <div
            className="bg graded-media"
            style={{ backgroundImage: `url(${BEFORE_AFTER_CONTENT.afterImage})` }}
          />
          <div
            id="bfore"
            ref={beforeRef}
            className="bg graded-media"
            style={{
              backgroundImage: `url(${BEFORE_AFTER_CONTENT.beforeImage})`,
            }}
          />
          <span id="bdiv" ref={dividerRef} />
          <i id="bl">{BEFORE_AFTER_CONTENT.beforeLabel}</i>
          <i id="br">{BEFORE_AFTER_CONTENT.afterLabel}</i>
        </div>
      </div>
    </section>
  );
}
