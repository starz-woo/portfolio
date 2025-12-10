"use client";

interface ShinyTextProps {
  children: React.ReactNode;
  className?: string;
  shimmerWidth?: number;
  speed?: number;
}

export function ShinyText({
  children,
  className = "",
  shimmerWidth = 100,
  speed = 3,
}: ShinyTextProps) {
  return (
    <>
      <style jsx>{`
        @keyframes shine {
          0% {
            background-position: -${shimmerWidth}% 0;
          }
          100% {
            background-position: ${shimmerWidth + 100}% 0;
          }
        }
      `}</style>
      <span
        className={`relative inline-block bg-clip-text text-transparent ${className}`}
        style={{
          backgroundImage: `linear-gradient(
            120deg,
            rgba(255, 255, 255, 0) 40%,
            rgba(255, 255, 255, 0.8) 50%,
            rgba(255, 255, 255, 0) 60%
          ),
          linear-gradient(to right, #6366f1, #8b5cf6, #d946ef)`,
          backgroundSize: `${shimmerWidth}% 100%, 100% 100%`,
          animation: `shine ${speed}s linear infinite`,
        }}
      >
        {children}
      </span>
    </>
  );
}
