"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Play, Award } from "lucide-react";
import { FadeInSection } from "@/components/shared/FadeInSection";
import { projects, aiProjects, workProjects } from "@/data/portfolio";
import { ProjectDetailModal, type ProjectDetail } from "./ProjectDetailModal";
import { getYouTubeId } from "@/utils/youtube";

/** AI project card - YouTube thumbnail or gradient */
function VideoThumbnailCard({
  title,
  color,
  video,
  image,
  award,
  onClick,
}: {
  title: string;
  color: string;
  video?: string;
  image?: string;
  award?: string;
  onClick: () => void;
}) {
  const ytId = video ? getYouTubeId(video) : null;
  const isLocalVideo = !!video && !ytId && /\.(mp4|webm|mov)$/i.test(video);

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
              draggable={false}
              className="pointer-events-none object-cover transition-transform duration-500 group-hover:scale-110"
              unoptimized
            />
          ) : isLocalVideo ? (
            <video
              src={video}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              draggable={false}
              className="pointer-events-none absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
          ) : image ? (
            <Image
              src={image}
              alt={title}
              fill
              draggable={false}
              className="pointer-events-none object-cover transition-transform duration-500 group-hover:scale-110"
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

          {/* Award badge */}
          {award && (
            <span
              title={award}
              className="absolute right-2 top-2 flex items-center gap-1 rounded bg-yellow-400 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-black shadow-lg"
            >
              <Award className="h-3 w-3" strokeWidth={2.5} />
              수상
            </span>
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

/** Work project card - company badge + gradient */
function WorkProjectCard({
  title,
  company,
  category,
  color,
  image,
  onClick,
}: {
  title: string;
  company: string;
  category: "B2B" | "Assignment";
  color: string;
  image?: string;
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
                draggable={false}
                className="pointer-events-none object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            </>
          ) : (
            <div className={`h-full w-full bg-gradient-to-br ${color}`} />
          )}

          {/* Company badge */}
          <span className="absolute left-2 top-2 rounded bg-[#4ca1af] px-1.5 py-0.5 text-[10px] font-bold tracking-wider text-white">
            {company}
          </span>

          <div className="absolute inset-x-0 bottom-0 p-3">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-300 drop-shadow">
              {category}
            </p>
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
  award,
  onClick,
}: {
  title: string;
  image?: string;
  color: string;
  award?: string;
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
                draggable={false}
                className="pointer-events-none object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
            </>
          ) : (
            <div className={`h-full w-full bg-gradient-to-br ${color}`} />
          )}

          {/* Award badge */}
          {award && (
            <span
              title={award}
              className="absolute right-2 top-2 flex items-center gap-1 rounded bg-yellow-400 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-black shadow-lg"
            >
              <Award className="h-3 w-3" strokeWidth={2.5} />
              수상
            </span>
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
  const dragState = useRef({
    isDown: false,
    startX: 0,
    scrollLeft: 0,
    moved: 0,
  });

  const scroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({
      left: direction === "left" ? -300 : 300,
      behavior: "smooth",
    });
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!scrollRef.current) return;
    dragState.current.isDown = true;
    dragState.current.startX = e.pageX - scrollRef.current.offsetLeft;
    dragState.current.scrollLeft = scrollRef.current.scrollLeft;
    dragState.current.moved = 0;
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!dragState.current.isDown || !scrollRef.current) return;
    e.preventDefault();
    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = x - dragState.current.startX;
    dragState.current.moved = Math.abs(walk);
    scrollRef.current.scrollLeft = dragState.current.scrollLeft - walk;
  };

  const endDrag = () => {
    dragState.current.isDown = false;
  };

  // Block click if user dragged more than threshold
  const handleClickCapture = (e: React.MouseEvent<HTMLDivElement>) => {
    if (dragState.current.moved > 5) {
      e.stopPropagation();
      e.preventDefault();
    }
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
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={endDrag}
        onMouseLeave={endDrag}
        onClickCapture={handleClickCapture}
        className="scrollbar-hide flex cursor-grab select-none gap-2 overflow-x-auto px-6 py-2 active:cursor-grabbing sm:gap-3 lg:px-12"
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
      {/* Work Experience row */}
      <div className="mb-8">
        <div className="px-6 lg:px-12">
          <FadeInSection>
            <h2 className="mb-4 text-xl font-bold text-white">
              Work Experience - Soundmind
            </h2>
          </FadeInSection>
        </div>

        <FadeInSection delay={100}>
          <ScrollRow>
            {workProjects.map((p) => (
              <WorkProjectCard
                key={p.title}
                title={p.title}
                company={p.company}
                category={p.category}
                color={p.color}
                image={p.image}
                onClick={() => setSelected(p)}
              />
            ))}
          </ScrollRow>
        </FadeInSection>
      </div>

      {/* AI-Native Projects row */}
      <div className="mb-8">
        <div className="px-6 lg:px-12">
          <FadeInSection>
            <h2 className="mb-4 text-xl font-bold text-white">
              AI-Native Projects - WIGTN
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
                image={p.image}
                award={p.award}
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
                award={p.award}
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
