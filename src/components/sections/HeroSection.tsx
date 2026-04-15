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
              조현우 - AI Product Engineer
            </h1>
          </div>

          {/* Description */}
          <div
            className={`transition-all delay-400 duration-700 ${
              mounted ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
          >
            <p className="mb-6 text-sm font-medium leading-relaxed text-zinc-200 sm:text-base">
              {`IT 업계에서 프론트엔드 개발자로 커리어를 시작해, 사용자 경험과
              인터페이스 설계에 대한 깊이 있는 감각을 쌓아왔습니다. 이후 단순히
              화면을 구현하는 역할을 넘어 제품 전반의 문제를 이해하고 해결하는
              데 관심을 두게 되었고, 현재는 Product Engineer로서 프론트엔드와
              백엔드를 아우르는 풀스택 개발자로 성장하고 있습니다.`}
            </p>
            <p className="mb-6 text-sm font-medium leading-relaxed text-zinc-200 sm:text-base">
              {`기술 스택의 경계를 넘나들며 기획·디자인·엔지니어링이 맞닿는 지점에서
            일하고 있으며, 단순한 기능 구현을 넘어 "왜 이 제품을 만드는가"라는
            질문에 답할 수 있는 엔지니어가 되는 것을 지향합니다. 사용자 관점에서
            출발해 비즈니스 임팩트까지 연결되는 엔드투엔드 개발 경험을 통해,
            제품의 가치를 직접 만들어내는 개발자로 커리어를 확장해 나가고
            있습니다.`}
            </p>
          </div>

          {/* Buttons */}
          <div
            className={`flex items-center gap-3 transition-all delay-600 duration-700 ${
              mounted ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
          >
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded bg-white px-5 py-2 text-sm font-bold text-black transition-colors hover:bg-white/80 sm:px-7 sm:py-2.5"
            >
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
              Resume
            </a>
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
