"use client";

import { useState, useEffect, useRef } from "react";
import { Building2, Code2, Palette, User, ChevronDown } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { navItems, profiles as profileData } from "@/data/portfolio";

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

export function Navigation({
  activeSection,
  scrollToSection,
  profile,
  onProfileChange,
}: {
  activeSection: string;
  scrollToSection: (id: string) => void;
  profile: string;
  onProfileChange: (name: string) => void;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menu on outside click
  useEffect(() => {
    if (!menuOpen) return;
    const handleClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [menuOpen]);

  const currentProfile =
    profiles.find((p) => p.name === profile) ?? profiles[3];
  const CurrentIcon = currentProfile.Icon;

  return (
    <nav
      className={`fixed top-0 z-50 w-full transition-all duration-500 ${
        scrolled
          ? "bg-[#141414]/95 shadow-lg backdrop-blur-sm"
          : "bg-gradient-to-b from-black/80 to-transparent"
      }`}
    >
      <div className="flex items-center px-6 py-4 lg:px-12">
        {/* Left: Logo + Nav links */}
        <div className="flex items-center gap-8">
          <button
            onClick={() => scrollToSection("about")}
            className="text-xl font-black tracking-wider text-nf-red transition-opacity hover:opacity-80"
          >
            DEVFLIX
          </button>

          <div className="hidden items-center gap-5 md:flex">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`text-sm font-medium transition-colors duration-200 ${
                  activeSection === item.id
                    ? "text-white"
                    : "text-zinc-400 hover:text-zinc-200"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Right */}
        <div className="ml-auto flex items-center gap-4">
          {/* Mobile nav */}
          <div className="flex items-center gap-3 md:hidden">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`text-xs font-medium transition-colors ${
                  activeSection === item.id ? "text-white" : "text-zinc-500"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Profile avatar + dropdown */}
          <div className="relative" ref={menuRef}>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="flex items-center gap-1.5"
            >
              <div
                className="flex h-8 w-8 items-center justify-center rounded"
                style={{ backgroundColor: currentProfile.bg }}
              >
                <CurrentIcon
                  className="h-4 w-4 text-white"
                  strokeWidth={2}
                />
              </div>
              <ChevronDown
                className={`h-3.5 w-3.5 text-white transition-transform duration-200 ${
                  menuOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {/* Dropdown menu */}
            {menuOpen && (
              <div className="absolute right-0 top-full mt-2 w-52 overflow-hidden rounded-md border border-zinc-700 bg-[#141414]/95 py-1 shadow-xl backdrop-blur-sm">
                {/* Other profiles */}
                {profiles
                  .filter((p) => p.name !== profile)
                  .map((p) => (
                    <button
                      key={p.name}
                      onClick={() => {
                        onProfileChange(p.name);
                        setMenuOpen(false);
                      }}
                      className="flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm text-zinc-300 transition-colors hover:bg-zinc-800 hover:text-white"
                    >
                      <div
                        className="flex h-7 w-7 shrink-0 items-center justify-center rounded"
                        style={{ backgroundColor: p.bg }}
                      >
                        <p.Icon
                          className="h-3.5 w-3.5 text-white"
                          strokeWidth={2}
                        />
                      </div>
                      {p.name}
                    </button>
                  ))}

                <div className="my-1 border-t border-zinc-700" />

                {/* Manage profiles */}
                <button
                  onClick={() => {
                    onProfileChange("__switch__");
                    setMenuOpen(false);
                  }}
                  className="flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm text-zinc-400 transition-colors hover:text-white"
                >
                  프로필 전환
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
