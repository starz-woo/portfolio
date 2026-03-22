"use client";

import { useState, useEffect, useRef } from "react";
import { Info, VolumeX, Volume2 } from "lucide-react";
import { CareerModal } from "./CareerModal";

export function HeroSection({
  scrollToSection,
}: {
  scrollToSection: (id: string) => void;
}) {
  const [mounted, setMounted] = useState(false);
  const [muted, setMuted] = useState(true);
  const [showCareer, setShowCareer] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section
      id="about"
      className="relative flex min-h-[85vh] items-end overflow-hidden pb-16 lg:min-h-screen lg:pb-24"
    >
      {/* Video / fallback background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 hero-gradient-bg" />
        <video
          ref={videoRef}
          autoPlay
          loop
          muted={muted}
          playsInline
          className="relative h-full w-full object-cover"
        >
          <source src="/hero-video.mp4" type="video/mp4" />
        </video>
      </div>

      {/* Overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#141414] via-[#141414]/60 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-[#141414]/30" />

      {/* Maturity badge */}
      <div className="absolute right-0 top-[35%] z-20 hidden lg:block">
        <div className="border-l-[3px] border-white/40 bg-zinc-900/60 py-1.5 pl-3 pr-8 text-sm text-white">
          Portfolio
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 w-full px-6 lg:px-12">
        <div className="max-w-2xl">
          {/* Series label */}
          <div
            className={`mb-4 transition-all duration-700 ${
              mounted ? "translate-y-0 opacity-100" : "-translate-y-4 opacity-0"
            }`}
          >
            <div className="flex items-center gap-3">
              <span className="text-sm font-black tracking-wider text-nf-red">
                DEVFLIX
              </span>
              <span className="text-xs font-semibold uppercase tracking-widest text-zinc-300">
                ORIGINAL
              </span>
            </div>
          </div>

          {/* Title */}
          <div
            className={`transition-all delay-200 duration-700 ${
              mounted ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
          >
            <h1 className="mb-4 text-4xl font-black text-white sm:text-5xl lg:text-6xl">
              조현우 - AI Product Developer
            </h1>
          </div>

          {/* Description */}
          <div
            className={`transition-all delay-400 duration-700 ${
              mounted ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
          >
            <p className="mb-6 text-sm font-medium leading-relaxed text-zinc-200 sm:text-base">
              프론트엔드 개발자로 커리어를 시작해, 지금은 AI를 제품의 핵심으로 녹여내는 AI Product Engineer로 성장하고 있습니다.
              실시간 전화 통역 플랫폼, 12개 AI 에이전트를 오케스트레이션하는 Claude Code 플러그인,
              Gemini Live API 기반 박물관 큐레이터 앱까지 — React, Next.js, React Native 위에서
              AI-Native 프로덕트를 직접 설계하고 만들고 있습니다.
            </p>
          </div>

          {/* Buttons */}
          <div
            className={`flex items-center gap-3 transition-all delay-600 duration-700 ${
              mounted ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
          >
            <button
              onClick={() => scrollToSection("ai-projects")}
              className="flex items-center gap-2 rounded bg-white px-5 py-2 text-sm font-bold text-black transition-colors hover:bg-white/80 sm:px-7 sm:py-2.5"
            >
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
              Resume
            </button>
            <button
              onClick={() => setShowCareer(true)}
              className="flex items-center gap-2 rounded bg-zinc-600/70 px-5 py-2 text-sm font-bold text-white transition-colors hover:bg-zinc-600 sm:px-7 sm:py-2.5"
            >
              <Info className="h-5 w-5" />
              상세 정보
            </button>
          </div>
        </div>
      </div>

      {/* Mute/unmute */}
      <button
        onClick={() => setMuted(!muted)}
        className={`absolute bottom-24 right-12 z-20 hidden rounded-full border border-zinc-400/50 p-2 text-white transition-all hover:border-white lg:block ${
          mounted ? "opacity-100 delay-700" : "opacity-0"
        }`}
      >
        {muted ? (
          <VolumeX className="h-5 w-5" strokeWidth={1.5} />
        ) : (
          <Volume2 className="h-5 w-5" strokeWidth={1.5} />
        )}
      </button>

      {/* Career Modal */}
      {showCareer && <CareerModal onClose={() => setShowCareer(false)} />}
    </section>
  );
}
