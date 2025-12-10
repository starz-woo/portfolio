"use client";

import { useEffect, useRef, useState, useCallback } from "react";

interface DecryptedTextProps {
  text: string;
  className?: string;
  speed?: number;
  maxIterations?: number;
  sequential?: boolean;
  revealDirection?: "start" | "end" | "center";
  characters?: string;
  parentClassName?: string;
  encryptedClassName?: string;
  animateOn?: "view" | "hover";
}

export function DecryptedText({
  text,
  className = "",
  speed = 50,
  maxIterations = 10,
  sequential = true,
  revealDirection = "start",
  characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz!@#$%^&*()_+-=[]{}|;:,.<>?",
  parentClassName = "",
  encryptedClassName = "text-indigo-500",
  animateOn = "view",
}: DecryptedTextProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [isMounted, setIsMounted] = useState(false);
  const [displayText, setDisplayText] = useState(text);
  const [isAnimating, setIsAnimating] = useState(false);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const scramble = useCallback(
    (originalText: string, revealedCount: number): string => {
      return originalText
        .split("")
        .map((char, index) => {
          if (char === " ") return " ";

          let shouldReveal = false;
          switch (revealDirection) {
            case "start":
              shouldReveal = index < revealedCount;
              break;
            case "end":
              shouldReveal = index >= originalText.length - revealedCount;
              break;
            case "center":
              const center = Math.floor(originalText.length / 2);
              const distance = Math.abs(index - center);
              shouldReveal = distance >= center - revealedCount / 2;
              break;
          }

          if (shouldReveal) {
            return char;
          }

          return characters[Math.floor(Math.random() * characters.length)];
        })
        .join("");
    },
    [revealDirection, characters]
  );

  const startAnimation = useCallback(() => {
    if (isAnimating || hasAnimated) return;
    setIsAnimating(true);

    let iteration = 0;
    let revealedCount = 0;

    const animate = () => {
      if (revealedCount >= text.length) {
        setDisplayText(text);
        setIsAnimating(false);
        setHasAnimated(true);
        return;
      }

      const scrambled = scramble(text, revealedCount);
      setDisplayText(scrambled);

      iteration++;
      if (sequential) {
        if (iteration >= maxIterations / text.length) {
          iteration = 0;
          revealedCount++;
        }
      } else {
        if (iteration >= maxIterations) {
          revealedCount = text.length;
        }
      }

      setTimeout(animate, speed);
    };

    animate();
  }, [isAnimating, hasAnimated, text, scramble, sequential, maxIterations, speed]);

  useEffect(() => {
    if (!isMounted || animateOn !== "view") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          startAnimation();
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [animateOn, isMounted, startAnimation]);

  // SSR: 초기 렌더링 시에는 원본 텍스트 표시
  if (!isMounted) {
    return (
      <span ref={ref} className={`inline-block ${parentClassName}`}>
        {text.split("").map((char, index) => (
          <span key={index} className={`inline-block ${className}`}>
            {char}
          </span>
        ))}
      </span>
    );
  }

  return (
    <span
      ref={ref}
      className={`inline-block ${parentClassName}`}
      onMouseEnter={animateOn === "hover" ? startAnimation : undefined}
    >
      {displayText.split("").map((char, index) => {
        const isEncrypted = isAnimating && char !== text[index] && char !== " ";
        return (
          <span
            key={index}
            className={`inline-block ${className} ${isEncrypted ? encryptedClassName : ""}`}
          >
            {char}
          </span>
        );
      })}
    </span>
  );
}
