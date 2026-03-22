"use client";

import { useState } from "react";
import { Building2, Code2, Palette, User } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { profiles as profileData } from "@/data/portfolio";

const profileIcons: Record<string, LucideIcon> = {
  Recruiter: Building2,
  Developer: Code2,
  Designer: Palette,
  "누구든지": User,
};

const profiles = profileData.map((p) => ({
  ...p,
  Icon: profileIcons[p.name] ?? User,
}));

export function ProfileSelect({
  onSelect,
}: {
  onSelect: (profile: string) => void;
}) {
  const [selected, setSelected] = useState<number | null>(null);

  const handleSelect = (index: number) => {
    setSelected(index);
    setTimeout(() => onSelect(profiles[index].name), 600);
  };

  return (
    <div
      className={`fixed inset-0 z-90 flex flex-col bg-[#141414] transition-opacity duration-500 ${
        selected !== null ? "opacity-0" : "opacity-100"
      }`}
    >
      {/* Top logo */}
      <div className="px-6 pt-5 lg:px-12">
        <span className="text-xl font-black tracking-wider text-nf-red">
          DEVFLIX
        </span>
      </div>

      {/* Center content */}
      <div className="flex flex-1 flex-col items-center justify-center">
        <h1 className="mb-10 text-3xl font-medium text-white sm:text-7xl">
          Who&apos;s Watching?
        </h1>

        <div className="flex items-center justify-center gap-5 sm:gap-8">
          {profiles.map((profile, index) => (
            <button
              key={profile.name}
              onClick={() => handleSelect(index)}
              className="group flex flex-col items-center gap-3"
            >
              <div
                className={`flex h-20 w-20 items-center justify-center rounded-md transition-all duration-200 sm:h-28 sm:w-28 lg:h-32 lg:w-32 ${
                  selected === index
                    ? "ring-[3px] ring-white"
                    : "group-hover:ring-[3px] group-hover:ring-zinc-400"
                }`}
                style={{ backgroundColor: profile.bg }}
              >
                <profile.Icon className="h-10 w-10 text-white/90 sm:h-14 sm:w-14 lg:h-16 lg:w-16" strokeWidth={1.5} />
              </div>
              <span className="text-xs text-zinc-400 group-hover:text-white sm:text-sm">
                {profile.name}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
