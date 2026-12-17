"use client";

import { useState } from "react";
import { FAQ_CONTENT } from "@/data/siteContent";

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="pad faq-section">
      <div className="faq-wrap">
        <div className="faq-head" data-reveal="">
          <span className="faq-eyebrow">{FAQ_CONTENT.eyebrow}</span>
          <h2 className="t faq-heading">
            {FAQ_CONTENT.headingPrefix}{" "}
            <span className="services-heading-accent">
              {FAQ_CONTENT.headingAccent}
            </span>
          </h2>
          <p className="faq-sub">{FAQ_CONTENT.subtitle}</p>
        </div>

        <div className="faq-list">
          {FAQ_CONTENT.items.map((item, index) => {
            const isOpen = openIndex === index;
            const panelId = `faq-panel-${index}`;
            return (
              <div
                key={item.question}
                className="faq-reveal-slot"
                data-reveal=""
                style={{ transitionDelay: `${index * 65}ms` }}
              >
                <div
                  className={`liquid-glass-card faq-item${isOpen ? " is-open" : ""}`}
                >
                  <button
                    type="button"
                    className="faq-trigger"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() =>
                      setOpenIndex((prev) => (prev === index ? null : index))
                    }
                  >
                    <span className="faq-q">{item.question}</span>
                    <span className="faq-plus" aria-hidden="true">
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                      >
                        <line x1="12" y1="5" x2="12" y2="19" />
                        <line x1="5" y1="12" x2="19" y2="12" />
                      </svg>
                    </span>
                  </button>
                  <div
                    id={panelId}
                    className="faq-panel"
                    aria-hidden={!isOpen}
                  >
                    <div className="faq-panel-inner">
                      <p>{item.answer}</p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
