"use client";

import { useMemo } from "react";

function useStarfield(count: number, seed: number, sizeBias: "small" | "medium" | "large" | "xlarge") {
  return useMemo(() => {
    const stars: { left: number; top: number; w: number; h: number; duration: number; delay: number }[] = [];
    let s = seed;
    const rand = () => {
      s = (s * 9301 + 49297) % 233280;
      return s / 233280;
    };
    const biasRanges = {
      small: () => {
        const size = rand() * 0.8 + 0.4;
        return [size, size];
      },
      medium: () => {
        const size = rand() * 1.2 + 0.8;
        return [size, size];
      },
      large: () => {
        const size = rand() * 1.8 + 1.2;
        return [size, size];
      },
      xlarge: () => {
        const size = rand() * 2.5 + 1.8;
        return [size, size];
      },
    };
    for (let i = 0; i < count; i++) {
      const [w, h] = biasRanges[sizeBias]();
      stars.push({
        left: rand() * 100,
        top: rand() * 100,
        w: Math.max(w, 0.4),
        h: Math.max(h, 0.4),
        duration: rand() * 2 + 2,
        delay: rand() * 4,
      });
    }
    return stars;
  }, [count, seed, sizeBias]);
}

export default function Starfield() {
  const starsSmall = useStarfield(60, 10, "small");
  const starsMedium = useStarfield(70, 11, "medium");
  const starsLarge = useStarfield(55, 12, "large");
  const starsXLarge = useStarfield(35, 13, "xlarge");

  return (
    <div className="fixed inset-0 pointer-events-none z-[1] overflow-hidden" aria-hidden>
      <div className="absolute inset-0">
        {starsSmall.map((star, i) => (
          <div
            key={`s-${i}`}
            className="absolute animate-twinkle"
            style={{
              left: `${star.left}%`,
              top: `${star.top}%`,
              width: `${star.w}px`,
              height: `${star.h}px`,
              background: "#f5f0e6",
              borderRadius: "50%",
              boxShadow: "0 0 10px #f5f0e6, 0 0 20px rgba(245,240,230,0.8)",
              animationDuration: `${star.duration}s`,
              animationDelay: `${star.delay}s`,
            }}
          />
        ))}
        {starsMedium.map((star, i) => (
          <div
            key={`m-${i}`}
            className="absolute animate-twinkle-slow"
            style={{
              left: `${star.left}%`,
              top: `${star.top}%`,
              width: `${star.w}px`,
              height: `${star.h}px`,
              background: "#f5f0e6",
              borderRadius: "50%",
              boxShadow: "0 0 14px #f5f0e6, 0 0 28px rgba(245,240,230,0.9)",
              animationDuration: `${star.duration + 1}s`,
              animationDelay: `${star.delay}s`,
            }}
          />
        ))}
        {starsLarge.map((star, i) => (
          <div
            key={`l-${i}`}
            className="absolute animate-twinkle"
            style={{
              left: `${star.left}%`,
              top: `${star.top}%`,
              width: `${star.w}px`,
              height: `${star.h}px`,
              background: "#f5f0e6",
              borderRadius: "50%",
              boxShadow: "0 0 18px #f5f0e6, 0 0 36px rgba(245,240,230,0.9)",
              animation: `twinkle ${star.duration}s ${star.delay}s infinite, drift-slow ${star.duration * 3}s ${star.delay}s infinite ease-in-out`,
            }}
          />
        ))}
        {starsXLarge.map((star, i) => (
          <div
            key={`xl-${i}`}
            className="absolute animate-twinkle-slow"
            style={{
              left: `${star.left}%`,
              top: `${star.top}%`,
              width: `${star.w}px`,
              height: `${star.h}px`,
              background: "#f5f0e6",
              borderRadius: "50%",
              boxShadow: "0 0 22px #f5f0e6, 0 0 44px rgba(245,240,230,0.9)",
              animation: `twinkle ${star.duration}s ${star.delay}s infinite, drift-slow ${star.duration * 3}s ${star.delay}s infinite ease-in-out`,
            }}
          />
        ))}
      </div>
    </div>
  );
}
