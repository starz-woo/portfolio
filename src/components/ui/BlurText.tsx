"use client";

import { useEffect, useRef, useState } from "react";

interface BlurTextProps {
  text: string;
  className?: string;
  delay?: number;
  animateBy?: "words" | "letters";
  direction?: "top" | "bottom" | "left" | "right";
  threshold?: number;
  rootMargin?: string;
  onAnimationComplete?: () => void;
}

export function BlurText({
  text,
  className = "",
  delay = 100,
  animateBy = "words",
  direction = "bottom",
  threshold = 0.1,
  rootMargin = "-50px",
  onAnimationComplete,
}: BlurTextProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [isMounted, setIsMounted] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const getTransform = () => {
    switch (direction) {
      case "top":
        return "translateY(-20px)";
      case "bottom":
        return "translateY(20px)";
      case "left":
        return "translateX(-20px)";
      case "right":
        return "translateX(20px)";
      default:
        return "translateY(20px)";
    }
  };

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (!isMounted) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold, rootMargin }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [threshold, rootMargin, isMounted]);

  useEffect(() => {
    if (isVisible && onAnimationComplete) {
      const items = animateBy === "words" ? text.split(" ") : text.split("");
      const timeout = setTimeout(
        onAnimationComplete,
        items.length * delay + 500
      );
      return () => clearTimeout(timeout);
    }
  }, [isVisible, text, delay, animateBy, onAnimationComplete]);

  const items = animateBy === "words" ? text.split(" ") : text.split("");

  // SSR: 초기 렌더링 시에는 보이는 상태로 표시
  if (!isMounted) {
    return (
      <span ref={ref} className={`inline-flex flex-wrap ${className}`}>
        {items.map((item, index) => (
          <span key={index} className="inline-block">
            {item}
            {animateBy === "words" && index < items.length - 1 && "\u00A0"}
          </span>
        ))}
      </span>
    );
  }

  return (
    <span ref={ref} className={`inline-flex flex-wrap ${className}`}>
      {items.map((item, index) => (
        <span
          key={index}
          className="inline-block transition-all duration-700 ease-out"
          style={{
            opacity: isVisible ? 1 : 0,
            filter: isVisible ? "blur(0px)" : "blur(10px)",
            transform: isVisible ? "translateY(0)" : getTransform(),
            transitionDelay: isVisible ? `${index * delay}ms` : "0ms",
          }}
        >
          {item}
          {animateBy === "words" && index < items.length - 1 && "\u00A0"}
        </span>
      ))}
    </span>
  );
}
