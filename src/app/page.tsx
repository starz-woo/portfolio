"use client";

import { useState, useEffect, useCallback } from "react";
import { navItems } from "@/data/portfolio";
import { Navigation } from "@/components/layout/Navigation";
import {
  IntroScreen,
  ProfileSelect,
  HeroSection,
  ProjectsSection,
  ContactSection,
} from "@/components/sections";

type Phase = "intro" | "profile" | "main";

export default function Home() {
  const [phase, setPhase] = useState<Phase>("intro");
  const [profile, setProfile] = useState("Guest");
  const [activeSection, setActiveSection] = useState("about");

  const handleIntroComplete = useCallback(() => setPhase("profile"), []);
  const handleProfileSelect = useCallback((name: string) => {
    setProfile(name);
    setPhase("main");
  }, []);

  const handleProfileChange = useCallback((name: string) => {
    if (name === "__switch__") {
      setPhase("profile");
      window.scrollTo(0, 0);
    } else {
      setProfile(name);
    }
  }, []);

  useEffect(() => {
    if (phase !== "main") return;

    const handleScroll = () => {
      const sections = navItems.map((item) => document.getElementById(item.id));
      const scrollPosition = window.scrollY + window.innerHeight / 2;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(navItems[i].id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [phase]);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  useEffect(() => {
    if (phase !== "main") {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [phase]);

  return (
    <div className="bg-[#141414] font-sans text-white">
      {phase === "intro" && <IntroScreen onComplete={handleIntroComplete} />}
      {phase === "profile" && <ProfileSelect onSelect={handleProfileSelect} />}

      <div
        className={`transition-opacity duration-700 ${
          phase === "main" ? "opacity-100" : "opacity-0"
        }`}
      >
        <Navigation
          activeSection={activeSection}
          scrollToSection={scrollToSection}
          profile={profile}
          onProfileChange={handleProfileChange}
        />

        <HeroSection scrollToSection={scrollToSection} />
        <ProjectsSection />
        <ContactSection />
      </div>
    </div>
  );
}
