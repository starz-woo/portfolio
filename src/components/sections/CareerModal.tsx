"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { X, ChevronDown, Play, Mail, Github, Linkedin } from "lucide-react";
import { WigtnIcon } from "@/components/shared/Icons";
import Image from "next/image";

type Episode = {
  num: number;
  title: string;
  period?: string;
  description: string;
  tags?: string[];
  experiencedTags?: string[];
};

type Season = {
  label: string;
  episodes: Episode[];
};

const seasons: Season[] = [
  {
    label: "Career",
    episodes: [
      {
        num: 1,
        title: "사운드마인드 - MX팀 매니저",
        period: "2025.02 - 현재",
        description:
          "Android Application 개발 및 MX팀 매니저로서 프론트엔드와 백엔드를 아우르는 풀스택 개발을 담당하고 있습니다.",
        tags: ["React", "Next.js", "Android", "Docker", "Spring Boot"],
      },
      {
        num: 2,
        title: "네오젠소프트 - 학부 연계 인턴",
        period: "2021.07 - 2021.08",
        description:
          "학부 연계 인턴십으로 Android Application 개발에 참여하며 실무 개발 경험을 쌓았습니다.",
        tags: ["Android", "Kotlin", "SOAP", "Oracle Database"],
      },
    ],
  },
  {
    label: "Education",
    episodes: [
      {
        num: 1,
        title: "광운대학교 - 컴퓨터정보공학과",
        period: "2016.03 - 2022.02",
        description:
          "컴퓨터정보공학과에서 소프트웨어 공학, 알고리즘, 데이터베이스, 인공지능 등을 학습하고 다수의 팀 프로젝트를 수행했습니다.",
      },
    ],
  },
  {
    label: "Skills",
    episodes: [
      {
        num: 1,
        title: "Language",
        description: "프로덕트 개발에 사용하는 프로그래밍 언어입니다.",
        experiencedTags: ["JavaScript", "TypeScript"],
        tags: ["Python", "Kotlin", "Java"],
      },
      {
        num: 2,
        title: "Frontend",
        description: "웹 및 모바일 프론트엔드 개발에 사용하는 기술입니다.",
        experiencedTags: ["React", "React Native"],
        tags: ["CSS", "HTML", "Vue"],
      },
      {
        num: 3,
        title: "Backend",
        description: "서버 사이드 개발에 사용하는 기술입니다.",
        tags: ["Node.js", "Spring Boot"],
      },
      {
        num: 4,
        title: "Database",
        description: "데이터 관리에 사용하는 기술입니다.",
        tags: ["MySQL", "Oracle"],
      },
      {
        num: 5,
        title: "DevOps",
        description: "개발 환경 및 배포에 사용하는 기술입니다.",
        tags: ["Git", "GitHub", "Firebase", "Docker"],
      },
    ],
  },
];

function EpisodeRow({ episode }: { episode: Episode }) {
  return (
    <div className="border-b border-zinc-800 px-4 py-4 last:border-b-0">
      <div className="flex items-start gap-3">
        {/* Thumbnail */}
        <div className="flex h-20 w-28 shrink-0 items-center justify-center rounded bg-zinc-800">
          <Play className="h-6 w-6 text-white/60" />
        </div>

        {/* Info */}
        <div className="flex-1 pt-0.5">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-semibold text-white">
              <span className="text-zinc-500">{episode.num}.</span>{" "}
              {episode.title}
            </h4>
          </div>
          {episode.period && (
            <p className="mt-0.5 text-xs text-zinc-500">{episode.period}</p>
          )}
        </div>
      </div>

      {/* Description */}
      <p className="mt-3 text-xs leading-relaxed text-zinc-400">
        {episode.description}
      </p>

      {/* Tags */}
      {(episode.experiencedTags || episode.tags) && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {episode.experiencedTags?.map((tag) => (
            <span
              key={tag}
              className="rounded bg-nf-red/15 px-2 py-0.5 text-[11px] font-medium text-nf-red"
            >
              {tag}
            </span>
          ))}
          {episode.tags?.map((tag) => (
            <span
              key={tag}
              className="rounded bg-zinc-800 px-2 py-0.5 text-[11px] text-zinc-400"
            >
              {tag}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

export function CareerModal({ onClose }: { onClose: () => void }) {
  const [activeSeason, setActiveSeason] = useState(0);
  const [activeTab, setActiveTab] = useState<"episodes" | "similar">(
    "episodes",
  );

  useEffect(() => {
    document.body.style.overflow = "hidden";
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEsc);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleEsc);
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto bg-black/70 px-4 py-6 backdrop-blur-sm sm:py-12"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg animate-[slideUp_0.3s_ease-out] overflow-hidden rounded-lg bg-[#181818] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header image */}
        <div className="relative aspect-video bg-zinc-900">
          <Image
            src="/profile.JPG"
            alt="조현우"
            fill
            className="object-contain"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#181818] via-transparent to-transparent" />

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute right-3 top-3 z-20 flex h-8 w-8 items-center justify-center rounded-full bg-[#181818]/80 text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Title area */}
        <div className="px-4 pt-3">
          <h2 className="text-xl font-bold text-white">조현우</h2>

          {/* Meta badges */}
          <div className="mt-2 flex items-center gap-2">
            <span className="text-sm font-semibold text-zinc-400">2026</span>
            <span className="rounded border border-zinc-500 px-1.5 py-0.5 text-[10px] font-bold text-zinc-400">
              WANT TO HIRE
            </span>
            <span className="text-sm text-zinc-400">
              시즌 {seasons.length}개
            </span>
          </div>

          {/* Tagline */}
          <p className="mt-2 text-sm font-semibold text-white">
            AI Product Engineer
          </p>

          {/* Description */}
          <p className="mt-4 text-sm leading-relaxed text-zinc-300">
            React, Next.js, React Native로 프로덕트를 만들고 AI를 핵심 기능으로
            활용한 서비스를 개발합니다.
          </p>
          <p className="mt-2 text-xs text-zinc-500">
            출연: React, Next.js, TypeScript, Python ... 더 보기
          </p>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-zinc-800">
          <button
            onClick={() => setActiveTab("episodes")}
            className={`flex-1 py-3 text-center text-sm font-bold ${
              activeTab === "episodes"
                ? "border-b-2 border-nf-red text-white"
                : "text-zinc-500"
            }`}
          >
            경력
          </button>
          <button
            onClick={() => setActiveTab("similar")}
            className={`flex-1 py-3 text-center text-sm font-bold ${
              activeTab === "similar"
                ? "border-b-2 border-nf-red text-white"
                : "text-zinc-500"
            }`}
          >
            연락하기
          </button>
        </div>

        {activeTab === "episodes" && (
          <>
            {/* Season selector */}
            <div className="flex items-center justify-between px-4 py-3">
              <div className="relative">
                <select
                  value={activeSeason}
                  onChange={(e) => setActiveSeason(Number(e.target.value))}
                  className="appearance-none rounded border border-zinc-700 bg-transparent py-1.5 pl-3 pr-8 text-sm font-semibold text-white focus:border-white focus:outline-none"
                >
                  {seasons.map((s, i) => (
                    <option key={s.label} value={i} className="bg-[#181818]">
                      시즌 {i + 1}: {s.label}
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-2 top-1/2 h-4 w-4 -translate-y-1/2 text-white" />
              </div>
            </div>

            {/* Episode list */}
            <div>
              {seasons[activeSeason].episodes.map((ep) => (
                <EpisodeRow key={`${activeSeason}-${ep.num}`} episode={ep} />
              ))}
            </div>
          </>
        )}

        {activeTab === "similar" && (
          <div className="px-4 py-6">
            <h3 className="mb-4 text-base font-bold text-white">연락하기</h3>
            <p className="mb-5 text-sm text-zinc-400">
              새로운 기회나 협업에 관심이 있으시다면 편하게 연락주세요.
            </p>
            <div className="space-y-2">
              <Link
                href="mailto:gus007dn@naver.com"
                className="flex items-center gap-3 rounded-md bg-zinc-800 px-4 py-3 text-sm text-zinc-300 transition-colors hover:bg-zinc-700"
              >
                <Mail className="h-5 w-5 text-nf-red" />
                gus007dn@naver.com
              </Link>
              <Link
                href="https://github.com/starz-woo"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-md bg-zinc-800 px-4 py-3 text-sm text-zinc-300 transition-colors hover:bg-zinc-700"
              >
                <Github className="h-5 w-5 text-white" />
                GitHub
              </Link>
              <Link
                href="https://www.linkedin.com/in/%ED%98%84%EC%9A%B0-%EC%A1%B0-8a6800393/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-md bg-zinc-800 px-4 py-3 text-sm text-zinc-300 transition-colors hover:bg-zinc-700"
              >
                <Linkedin className="h-5 w-5 text-blue-500" />
                LinkedIn
              </Link>
              <Link
                href="https://wigtn.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-md bg-zinc-800 px-4 py-3 text-sm text-zinc-300 transition-colors hover:bg-zinc-700"
              >
                <WigtnIcon className="h-5 w-5 text-purple-400" />
                WIGTN
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
