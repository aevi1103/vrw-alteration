"use client";

import { type CSSProperties, useLayoutEffect, useState } from "react";
import StrokeText from "./StrokeText";

const LINES = ["Clothes that", "finally fit."];

/** Same scale as the original CSS headline: clamp(2.9rem, 9vw, 6rem). */
const MIN_SIZE = 46;
const MAX_SIZE = 96;
const VIEWPORT_RATIO = 0.09;

const sizeFor = (viewportWidth: number) =>
  Math.round(Math.min(MAX_SIZE, Math.max(MIN_SIZE, viewportWidth * VIEWPORT_RATIO)));

/**
 * Font settings for the SVG text. Safari renders SVG text at a scaled internal
 * size, so automatic optical sizing and synthesized bold can make glyphs smear
 * and overlap; pin the display optical size and never fake the weight.
 */
const svgTextStyle: CSSProperties = {
  fontOpticalSizing: "none",
  fontVariationSettings: '"opsz" 96',
  fontSynthesis: "none",
};

/** iPhone, iPod, and iPad (iPadOS reports itself as a Mac with touch). */
const isIOS = () =>
  /iPad|iPhone|iPod/.test(navigator.userAgent) ||
  (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

/**
 * Hero headline drawn with StrokeText. StrokeText stretches its SVG to the
 * container and measures itself once, so we pick one font size from the
 * viewport and only mount it once that size is known (remounting if it changes).
 *
 * iOS renders StrokeText's SVG text smeared and overlapping, so iOS devices get
 * the plain, unanimated headline instead.
 */
export function HeroHeadline() {
  const [fontSize, setFontSize] = useState<number | null>(null);
  const [plain, setPlain] = useState(false);

  // Layout effect so the headline is chosen and sized before the first paint.
  useLayoutEffect(() => {
    if (isIOS()) {
      setPlain(true);
      return undefined;
    }
    const update = () => setFontSize(sizeFor(window.innerWidth));
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  if (plain) {
    return (
      <h1 className="text-[clamp(46px,9vw,96px)] font-extrabold leading-[0.95] tracking-[-0.03em] text-ink">
        {LINES.map((line) => (
          <span key={line} className="block">
            {line}
          </span>
        ))}
      </h1>
    );
  }

  return (
    <h1 className="text-ink">
      <span className="sr-only">{LINES.join(" ")}</span>
      <span
        aria-hidden="true"
        className="block [&_svg]:mx-0"
        style={{
          ...svgTextStyle,
          // Reserve the two lines' height before the size is known (matches sizeFor).
          minHeight: "calc(2 * clamp(46px, 9vw, 96px))",
          // Offset StrokeText's built-in padding (10% of the font size).
          marginLeft: fontSize ? -fontSize * 0.1 : 0,
        }}
      >
        {fontSize !== null &&
          LINES.map((line, index) => (
            <StrokeText
              key={`${line}-${fontSize}`}
              text={line}
              style={index > 0 ? { marginTop: -fontSize * 0.24 } : undefined}
              fontSize={fontSize}
              fontWeight={800}
              letterSpacing={0}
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
