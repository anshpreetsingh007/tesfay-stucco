"use client";

import { useRef, useState } from "react";
import { BEFORE_AFTER_CONTENT } from "@/data/siteContent";

export default function BeforeAfterSection() {
  const frameRef = useRef<HTMLDivElement>(null);
  const [percent, setPercent] = useState(50);
  const [isDragging, setIsDragging] = useState(false);

  const updateFromClientX = (clientX: number) => {
    const rect = frameRef.current?.getBoundingClientRect();
    if (!rect || rect.width <= 0) return;
    const next = ((clientX - rect.left) / rect.width) * 100;
    setPercent(Math.max(0, Math.min(100, next)));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerEnd = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    setIsDragging(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const step = e.shiftKey ? 10 : 4;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setPercent((prev) => Math.max(0, prev - step));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setPercent((prev) => Math.min(100, prev + step));
    } else if (e.key === "Home") {
      e.preventDefault();
      setPercent(0);
    } else if (e.key === "End") {
      e.preventDefault();
      setPercent(100);
    }
  };

  return (
    <section id="ba">
      <div className="ba-wrap">
        <h2 data-reveal="">{BEFORE_AFTER_CONTENT.heading}</h2>
        <div
          id="bframe"
          ref={frameRef}
          role="slider"
          tabIndex={0}
          aria-label="Drag left or right to compare in progress and finished stucco"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(percent)}
          data-dragging={isDragging ? "true" : "false"}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerEnd}
          onPointerCancel={handlePointerEnd}
          onKeyDown={handleKeyDown}
        >
          <div
            className="bg graded-media"
            style={{
              backgroundImage: `url(${BEFORE_AFTER_CONTENT.afterImage})`,
            }}
          />
          <div
            id="bfore"
            className="bg graded-media"
            style={{
              backgroundImage: `url(${BEFORE_AFTER_CONTENT.beforeImage})`,
              clipPath: `inset(0 ${100 - percent}% 0 0)`,
            }}
          />
          <span id="bdiv" style={{ left: `${percent}%` }}>
            <span id="bknob" aria-hidden="true">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="9 18 4 12 9 6" />
                <polyline points="15 6 20 12 15 18" />
              </svg>
            </span>
          </span>
          <i id="bl">{BEFORE_AFTER_CONTENT.beforeLabel}</i>
          <i id="br">{BEFORE_AFTER_CONTENT.afterLabel}</i>
        </div>
      </div>
    </section>
  );
}
