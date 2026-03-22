"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";
import { FadeInSection } from "@/components/shared/FadeInSection";
import { projects, aiProjects } from "@/data/portfolio";
import { ProjectDetailModal, type ProjectDetail } from "./ProjectDetailModal";
import { getYouTubeId } from "@/utils/youtube";

/** AI project card - YouTube thumbnail or gradient */
function VideoThumbnailCard({
  title,
  color,
  video,
  onClick,
}: {
  title: string;
  color: string;
  video?: string;
  onClick: () => void;
}) {
  const ytId = video ? getYouTubeId(video) : null;

  return (
    <button
      onClick={onClick}
      className="group w-[260px] shrink-0 snap-start sm:w-[300px] lg:w-[340px]"
    >
      <div className="overflow-hidden rounded-md transition-all duration-300 group-hover:scale-105 group-hover:shadow-2xl group-hover:shadow-black/50">
        <div className="relative aspect-video bg-zinc-900">
          {ytId ? (
            <Image
              src={`https://img.youtube.com/vi/${ytId}/hqdefault.jpg`}
              alt={title}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-110"
              unoptimized
            />
          ) : (
            <div className={`absolute inset-0 bg-gradient-to-br ${color}`} />
          )}

          {/* Play icon on hover */}
          {ytId && (
            <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/90">
                <Play className="h-6 w-6 text-black" fill="currentColor" />
              </div>
            </div>
          )}

          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-4">
            <span className="text-sm font-bold text-white drop-shadow-lg sm:text-base">
              {title}
            </span>
          </div>
        </div>
      </div>
    </button>
  );
}

/** Regular project card - image thumbnail */
function ImageThumbnailCard({
  title,
  image,
  color,
  onClick,
}: {
  title: string;
  image?: string;
  color: string;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="group w-[260px] shrink-0 snap-start sm:w-[300px] lg:w-[340px]"
    >
      <div className="overflow-hidden rounded-md transition-all duration-300 group-hover:scale-105 group-hover:shadow-2xl group-hover:shadow-black/50">
        <div className="relative aspect-video">
          {image ? (
            <>
              <Image
                src={image}
                alt={title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
            </>
          ) : (
            <div className={`h-full w-full bg-gradient-to-br ${color}`} />
          )}
          <div className="absolute bottom-0 p-3">
            <span className="text-sm font-bold text-white drop-shadow-lg sm:text-base">
              {title}
            </span>
          </div>
        </div>
      </div>
    </button>
  );
}

function ScrollRow({ children }: { children: React.ReactNode }) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({
      left: direction === "left" ? -300 : 300,
      behavior: "smooth",
    });
  };

  return (
    <div className="group/row relative">
      <button
        onClick={() => scroll("left")}
        className="absolute left-1 top-1/2 z-10 hidden -translate-y-1/2 rounded-full bg-black/70 p-1.5 text-white opacity-0 transition-opacity group-hover/row:opacity-100 hover:bg-black/90 md:flex"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        onClick={() => scroll("right")}
        className="absolute right-1 top-1/2 z-10 hidden -translate-y-1/2 rounded-full bg-black/70 p-1.5 text-white opacity-0 transition-opacity group-hover/row:opacity-100 hover:bg-black/90 md:flex"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      <div
        ref={scrollRef}
        className="scrollbar-hide flex gap-2 overflow-x-auto px-6 py-2 sm:gap-3 lg:px-12"
      >
        {children}
      </div>
    </div>
  );
}

export function ProjectsSection() {
  const [selected, setSelected] = useState<ProjectDetail | null>(null);

  return (
    <section id="projects" className="scroll-mt-20 py-10">
      {/* AI-Native Projects row */}
      <div className="mb-8">
        <div className="px-6 lg:px-12">
          <FadeInSection>
            <h2 className="mb-4 text-xl font-bold text-white">
              AI-Native Projects
            </h2>
          </FadeInSection>
        </div>

        <FadeInSection delay={100}>
          <ScrollRow>
            {aiProjects.map((p) => (
              <VideoThumbnailCard
                key={p.title}
                title={p.title}
                color={p.color}
                video={p.video}
                onClick={() =>
                  setSelected({ ...p, github: p.github, demo: p.demo })
                }
              />
            ))}
          </ScrollRow>
        </FadeInSection>
      </div>

      {/* Regular Projects row */}
      <div>
        <div className="px-6 lg:px-12">
          <FadeInSection>
            <h2 className="mb-4 text-xl font-bold text-white">Projects</h2>
          </FadeInSection>
        </div>

        <FadeInSection delay={100}>
          <ScrollRow>
            {projects.map((p) => (
              <ImageThumbnailCard
                key={p.title}
                title={p.title}
                image={p.image}
                color={p.color}
                onClick={() => setSelected(p)}
              />
            ))}
          </ScrollRow>
        </FadeInSection>
      </div>

      {selected && (
        <ProjectDetailModal
          project={selected}
          onClose={() => setSelected(null)}
        />
      )}
    </section>
  );
}
