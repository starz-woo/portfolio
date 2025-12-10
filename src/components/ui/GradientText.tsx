"use client";

interface GradientTextProps {
  children: React.ReactNode;
  className?: string;
  colors?: string[];
  animationSpeed?: number;
  showBorder?: boolean;
}

export function GradientText({
  children,
  className = "",
  colors = ["#6366f1", "#8b5cf6", "#d946ef", "#6366f1"],
  animationSpeed = 8,
  showBorder = false,
}: GradientTextProps) {
  const gradientStyle = {
    backgroundImage: `linear-gradient(90deg, ${colors.join(", ")})`,
    backgroundSize: "300% 100%",
    animation: `gradient-shift ${animationSpeed}s ease infinite`,
  };

  return (
    <>
      <style jsx>{`
        @keyframes gradient-shift {
          0%,
          100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }
      `}</style>
      <span
        className={`bg-clip-text text-transparent ${showBorder ? "border-b-2 border-current" : ""} ${className}`}
        style={gradientStyle}
      >
        {children}
      </span>
    </>
  );
}
