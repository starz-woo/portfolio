"use client";

import { useRef, useState } from "react";

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  tiltMaxAngleX?: number;
  tiltMaxAngleY?: number;
  perspective?: number;
  scale?: number;
  transitionSpeed?: number;
  glareEnable?: boolean;
  glareMaxOpacity?: number;
  glareColor?: string;
}

export function TiltCard({
  children,
  className = "",
  tiltMaxAngleX = 10,
  tiltMaxAngleY = 10,
  perspective = 1000,
  scale = 1.02,
  transitionSpeed = 400,
  glareEnable = true,
  glareMaxOpacity = 0.2,
  glareColor = "white",
}: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState("");
  const [glareStyle, setGlareStyle] = useState({
    opacity: 0,
    transform: "rotate(0deg) translate(-50%, -50%)",
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const mouseX = e.clientX - centerX;
    const mouseY = e.clientY - centerY;

    const rotateX = (-mouseY / (rect.height / 2)) * tiltMaxAngleX;
    const rotateY = (mouseX / (rect.width / 2)) * tiltMaxAngleY;

    setTransform(
      `perspective(${perspective}px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(${scale}, ${scale}, ${scale})`
    );

    if (glareEnable) {
      const glareAngle =
        Math.atan2(mouseY, mouseX) * (180 / Math.PI) + 90;
      const glareOpacity =
        (Math.sqrt(mouseX * mouseX + mouseY * mouseY) /
          Math.sqrt(
            (rect.width / 2) * (rect.width / 2) +
              (rect.height / 2) * (rect.height / 2)
          )) *
        glareMaxOpacity;

      setGlareStyle({
        opacity: glareOpacity,
        transform: `rotate(${glareAngle}deg) translate(-50%, -50%)`,
      });
    }
  };

  const handleMouseLeave = () => {
    setTransform("");
    setGlareStyle({
      opacity: 0,
      transform: "rotate(0deg) translate(-50%, -50%)",
    });
  };

  return (
    <div
      ref={ref}
      className={`relative ${className}`}
      style={{
        transform,
        transition: `transform ${transitionSpeed}ms ease-out`,
        transformStyle: "preserve-3d",
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {children}
      {glareEnable && (
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 h-[200%] w-[200%]"
          style={{
            background: `linear-gradient(0deg, transparent 0%, ${glareColor} 100%)`,
            opacity: glareStyle.opacity,
            transform: glareStyle.transform,
            transition: `opacity ${transitionSpeed}ms ease-out`,
          }}
        />
      )}
    </div>
  );
}
