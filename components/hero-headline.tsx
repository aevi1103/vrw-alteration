"use client";

import { useLayoutEffect, useState } from "react";
import StrokeText from "./StrokeText";

const LINES = ["Clothes that", "finally fit."];

/** Same scale as the original CSS headline: clamp(2.9rem, 9vw, 6rem). */
const MIN_SIZE = 46;
const MAX_SIZE = 96;
const VIEWPORT_RATIO = 0.09;

const sizeFor = (viewportWidth: number) =>
  Math.round(Math.min(MAX_SIZE, Math.max(MIN_SIZE, viewportWidth * VIEWPORT_RATIO)));

/**
 * Hero headline drawn with StrokeText. StrokeText stretches its SVG to the
 * container width, which would make each line a different size; instead we
 * pick one font size from the viewport so both lines render at natural size.
 */
export function HeroHeadline() {
  const [fontSize, setFontSize] = useState(MAX_SIZE);

  // Layout effect so the right size is applied before the first paint.
  useLayoutEffect(() => {
    const update = () => setFontSize(sizeFor(window.innerWidth));
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return (
    <h1 className="text-ink">
      <span className="sr-only">{LINES.join(" ")}</span>
      {/* Negative margins offset StrokeText's built-in padding (10% of the font size). */}
      <span
        aria-hidden="true"
        className="block [&_svg]:mx-0"
        style={{ marginLeft: -fontSize * 0.1 }}
      >
        {LINES.map((line, index) => (
          <StrokeText
            key={line}
            text={line}
            style={index > 0 ? { marginTop: -fontSize * 0.24 } : undefined}
            fontSize={fontSize}
            fontWeight={800}
            letterSpacing={-fontSize * 0.04}
            strokeColor="#17262c"
            strokeWidth={2}
            fillColor="#17262c"
            drawDuration={1.4}
            stagger={0.04}
            fillDelay={0.1}
          />
        ))}
      </span>
    </h1>
  );
}
