import type { CSSProperties } from "react";
import { Fragment } from "react";

interface RevealWordsProps {
  text: string;
  startIndex?: number;
  stepMs?: number;
}

export default function RevealWords({
  text,
  startIndex = 0,
  stepMs = 45,
}: RevealWordsProps) {
  const words = text.split(" ");
  return (
    <>
      {words.map((word, index) => (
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
      ))}
    </>
  );
}
