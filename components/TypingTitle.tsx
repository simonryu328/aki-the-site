"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

const FULL_TEXT = "Your quiet companion in a noisy universe";
const LINE_BREAK_AT = "Your quiet companion".length;

export default function TypingTitle() {
  const [displayLength, setDisplayLength] = useState(0);

  useEffect(() => {
    if (displayLength >= FULL_TEXT.length) return;
    const t = setTimeout(() => {
      setDisplayLength((n) => n + 1);
    }, 85);
    return () => clearTimeout(t);
  }, [displayLength]);

  const beforeBreak = FULL_TEXT.slice(0, Math.min(displayLength, LINE_BREAK_AT));
  const afterBreak =
    displayLength > LINE_BREAK_AT
      ? FULL_TEXT.slice(LINE_BREAK_AT, displayLength)
      : "";

  return (
    <div className="relative">
      {/* Planet Background */}
      <div className="absolute -left-12 -top-28 sm:-left-16 sm:-top-40 md:-left-24 md:-top-60 w-[110%] sm:w-[120%] max-w-[800px] aspect-square pointer-events-none -z-10">
        {/* Soft black fade to blend edges into black background */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/25 to-black/80" />

        <Image
          src="/artworks_for_inspiration/planet_v2.png"
          alt=""
          fill
          className="object-contain opacity-60 blur-[0.3px]"
          priority
        />
      </div>

      {/* Text Content */}
      <h1
        className="relative z-10 font-display text-5xl md:text-6xl lg:text-7xl font-bold leading-tight text-cream tracking-tight"
        style={{ wordSpacing: '-0.05em' }}
        aria-label={FULL_TEXT}
      >
        <span className="invisible block select-none" aria-hidden>
          Your quiet companion
          <br />
          in a noisy universe
        </span>

        <span className="absolute left-0 top-0 block w-full">
          {beforeBreak}
          {displayLength > LINE_BREAK_AT && (
            <>
              <br />
              {afterBreak}
            </>
          )}
          <span
            className="inline-block w-0.5 h-[0.9em] align-baseline bg-cream ml-0.5 animate-cursor-blink"
            aria-hidden
          />
        </span>
      </h1>
    </div>
  );
}
