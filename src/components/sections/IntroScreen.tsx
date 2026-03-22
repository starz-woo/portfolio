"use client";

import { useState, useEffect } from "react";

export function IntroScreen({ onComplete }: { onComplete: () => void }) {
  const [phase, setPhase] = useState<"logo" | "fade">("logo");

  useEffect(() => {
    const t1 = setTimeout(() => setPhase("fade"), 2800);
    const t2 = setTimeout(() => onComplete(), 3500);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-black transition-opacity duration-700 ${
        phase === "fade" ? "opacity-0" : "opacity-100"
      }`}
    >
      <div className="nf-intro-logo">
        <span className="nf-intro-text text-6xl font-black tracking-wider text-[#E50914] sm:text-8xl lg:text-9xl">
          DEVFLIX
        </span>
      </div>
    </div>
  );
}
