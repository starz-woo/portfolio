"use client";

import { useEffect, useState } from "react";

interface RotatingTextProps {
  texts: string[];
  className?: string;
  rotationInterval?: number;
  mainClassName?: string;
  staggerDuration?: number;
  staggerFrom?: "first" | "last" | "center";
  transition?: {
    type?: string;
    stiffness?: number;
    damping?: number;
    mass?: number;
  };
}

export function RotatingText({
  texts,
  className = "",
  rotationInterval = 3000,
  mainClassName = "",
  staggerDuration = 0.025,
  staggerFrom = "first",
}: RotatingTextProps) {
  const [isMounted, setIsMounted] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (!isMounted) return;

    const interval = setInterval(() => {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % texts.length);
        setIsAnimating(false);
      }, 300);
    }, rotationInterval);

    return () => clearInterval(interval);
  }, [texts.length, rotationInterval, isMounted]);

  const currentText = texts[currentIndex];
  const chars = currentText.split("");

  const getStaggerDelay = (index: number) => {
    switch (staggerFrom) {
      case "last":
        return (chars.length - 1 - index) * staggerDuration;
      case "center":
        return Math.abs(index - Math.floor(chars.length / 2)) * staggerDuration;
      default:
        return index * staggerDuration;
    }
  };

  // SSR: 초기 렌더링 시에는 첫 번째 텍스트를 보여줌
  if (!isMounted) {
    return (
      <span className={`inline-flex overflow-hidden ${mainClassName}`}>
        {texts[0].split("").map((char, index) => (
          <span key={index} className={`inline-block ${className}`}>
            {char === " " ? "\u00A0" : char}
          </span>
        ))}
      </span>
    );
  }

  return (
    <span className={`inline-flex overflow-hidden ${mainClassName}`}>
      {chars.map((char, index) => (
        <span
          key={`${currentIndex}-${index}`}
          className={`inline-block transition-all duration-300 ease-out ${className}`}
          style={{
            transitionDelay: `${getStaggerDelay(index)}s`,
            transform: isAnimating ? "translateY(-100%)" : "translateY(0)",
            opacity: isAnimating ? 0 : 1,
          }}
        >
          {char === " " ? "\u00A0" : char}
        </span>
      ))}
    </span>
  );
}
