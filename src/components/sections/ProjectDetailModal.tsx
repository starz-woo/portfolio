"use client";

import { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { X, Github, ExternalLink, Award, Play } from "lucide-react";
import { getYouTubeId } from "@/utils/youtube";

export type ProjectDetail = {
  title: string;
  period: string;
  description: string;
  role: string;
  tags: string[];
  github?: string;
  demo?: string;
  video?: string;
  image?: string;
  highlights: string[];
  color: string;
  team?: string;
  award?: string;
  aiModel?: string;
};

export function ProjectDetailModal({
  project,
  onClose,
}: {
  project: ProjectDetail;
  onClose: () => void;
}) {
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
      className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto bg-black/70 px-4 py-10 backdrop-blur-sm sm:py-16"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl animate-[slideUp_0.3s_ease-out] overflow-hidden rounded-lg bg-[#181818] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute right-3 top-3 z-20 flex h-8 w-8 items-center justify-center rounded-full bg-[#181818]/80 text-white transition-colors hover:bg-zinc-700"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Hero: YouTube embed > image > gradient fallback */}
        <div className="relative aspect-video overflow-hidden">
          {project.video && getYouTubeId(project.video) ? (
            <iframe
              src={`https://www.youtube.com/embed/${getYouTubeId(project.video)}?autoplay=1&mute=1&loop=1&playlist=${getYouTubeId(project.video)}`}
              allow="autoplay; encrypted-media"
              allowFullScreen
              sandbox="allow-scripts allow-same-origin allow-presentation"
              title={`${project.title} video`}
              className="h-full w-full"
            />
          ) : project.video && /\.(mp4|webm|mov)$/i.test(project.video) ? (
            <video
              src={project.video}
              autoPlay
              muted
              loop
              playsInline
              controls
              className="h-full w-full object-cover"
            />
          ) : project.image ? (
            <Image
              src={project.image}
              alt={project.title}
              fill
              className="object-cover"
            />
          ) : (
            <div
              className={`h-full w-full bg-gradient-to-br ${project.color}`}
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#181818] via-transparent to-transparent" />

          {/* Title overlay */}
          <div className="absolute bottom-0 left-0 p-6">
            <h2 className="text-2xl font-bold text-white sm:text-3xl">
              {project.title}
            </h2>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Meta row */}
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <span className="text-sm font-semibold text-green-400">
              {project.period}
            </span>
            {project.aiModel && (
              <span className="rounded bg-nf-red/20 px-2 py-0.5 text-xs font-bold text-nf-red">
                {project.aiModel}
              </span>
            )}
            {project.award && (
              <span className="flex items-center gap-1 text-xs text-amber-400">
                <Award className="h-3.5 w-3.5" />
                {project.award}
              </span>
            )}
            {project.team && (
              <span className="text-xs text-zinc-400">{project.team}</span>
            )}
          </div>

          {/* Description */}
          <p className="mb-5 text-sm leading-relaxed text-zinc-300">
            {project.description}
          </p>

          {/* Role */}
          <p className="mb-5 text-xs text-zinc-500">{project.role}</p>

          {/* Highlights */}
          {project.highlights.length > 0 && (
            <ul className="mb-5 space-y-2">
              {project.highlights.map((h) => (
                <li
                  key={h}
                  className="flex items-start gap-2 text-sm text-zinc-400"
                >
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-nf-red" />
                  {h}
                </li>
              ))}
            </ul>
          )}

          {/* Tags */}
          <div className="mb-6 flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded bg-zinc-800 px-2.5 py-1 text-xs text-zinc-400"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Links */}
          <div className="flex gap-3">
            {project.github && (
              <Link
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded bg-white px-5 py-2 text-sm font-bold text-black transition-colors hover:bg-white/80"
              >
                <Github className="h-4 w-4" />
                GitHub
              </Link>
            )}
            {project.video && (
              <Link
                href={project.video}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded bg-nf-red px-5 py-2 text-sm font-bold text-white transition-colors hover:bg-nf-red-hover"
              >
                <Play className="h-4 w-4" fill="currentColor" />
                영상
              </Link>
            )}
            {project.demo && (
              <Link
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded bg-zinc-600/70 px-5 py-2 text-sm font-bold text-white transition-colors hover:bg-zinc-600"
              >
                <ExternalLink className="h-4 w-4" />
                Demo
              </Link>
            )}
          </div>
        </div>
      </div>

    </div>
  );
}
