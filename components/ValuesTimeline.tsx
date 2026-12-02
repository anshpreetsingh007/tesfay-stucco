import type { RefObject } from "react";
import { VALUES_CONTENT } from "@/data/siteContent";

interface ValuesTimelineProps {
  timelineRef: RefObject<HTMLDivElement | null>;
  fillRef: RefObject<HTMLDivElement | null>;
}

export default function ValuesTimeline({
  timelineRef,
  fillRef,
}: ValuesTimelineProps) {
  return (
    <section id="values" className="pad">
      <h2 className="t values-heading" data-reveal="">
        {VALUES_CONTENT.heading}
      </h2>
      <div id="tl" ref={timelineRef}>
        <div id="tf" ref={fillRef} />
        {VALUES_CONTENT.items.map((item) => (
          <div key={item.title} className="vi">
            <div className="c">
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <div
                className="im bg graded-media"
                style={{ backgroundImage: `url(${item.image})` }}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
