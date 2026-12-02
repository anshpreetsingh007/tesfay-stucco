import type { RefObject } from "react";
import { PROMISE_CONTENT } from "@/data/siteContent";

interface PromiseSectionProps {
  sectionRef: RefObject<HTMLElement | null>;
  paragraphRef: RefObject<HTMLParagraphElement | null>;
  barRef: RefObject<HTMLSpanElement | null>;
}

export default function PromiseSection({
  sectionRef,
  paragraphRef,
  barRef,
}: PromiseSectionProps) {
  return (
    <section id="words" className="pin" ref={sectionRef}>
      <div className="stage">
        <div className="words-inner">
          <div className="words-eyebrow">{PROMISE_CONTENT.eyebrow}</div>
          <p id="wp" ref={paragraphRef}>
            {PROMISE_CONTENT.words.map((word, index) => (
              <span
                key={`${word.text}-${index}`}
                className={word.accent ? "accent" : undefined}
              >
                {word.text}
                {index < PROMISE_CONTENT.words.length - 1 ? " " : ""}
              </span>
            ))}
          </p>
          <div className="words-meta">
            <div className="words-bar" aria-hidden="true">
              <span ref={barRef} />
            </div>
            <div className="words-pillars">
              {PROMISE_CONTENT.pillars.map((pillar) => (
                <span key={pillar}>{pillar}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
