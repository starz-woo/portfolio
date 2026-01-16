"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import {
  BlurText,
  GradientText,
  SpotlightCard,
  TiltCard,
  Magnet,
  RotatingText,
  DecryptedText,
} from "@/components/ui";

const skills = {
  language: {
    experienced: ["JavaScript", "TypeScript"],
    familiar: ["Python", "Kotlin", "Java"],
  },
  frontend: {
    experienced: ["React", "React Native"],
    familiar: ["CSS", "HTML", "Vue"],
  },
  backend: {
    familiar: ["Node.js", "Spring Boot"],
  },
  database: {
    familiar: ["MySQL", "Oracle"],
  },
  devOps: {
    familiar: ["Git", "GitHub", "Firebase", "Docker"],
  },
};

const projects = [
  {
    title: "Blossom 소개팅 앱",
    team: "Team Watermelon",
    period: "2024.05",
    description: "React Native 기반 모바일 소개팅 앱",
    role: "Front-End 개발 (4명)",
    tags: ["React Native", "TypeScript", "React Query", "Zustand", "Expo"],
    github: "https://github.com/watermelon-blossom",
    image: "/projects/blossom.png",
    highlights: [
      "공용 컴포넌트 구현 및 명세 작성",
      "React Native Reanimated를 사용한 프로필 카드 애니메이션 구현",
      "React Query & Axios를 이용한 API 연동",
    ],
    color: "from-pink-500 to-rose-500",
  },
  {
    title: "다중 관리 시스템",
    period: "2023.12 - 2024.01",
    description: "계정, 회원, 문서, 고유 단어 관리를 위한 통합 관리 시스템",
    role: "Front-End 개발 (3명)",
    tags: ["React", "JavaScript", "Node.js", "HTML", "CSS"],
    github: "https://github.com/Hyunwoo-CHO/ATRAN_Front",
    image: "/projects/atran.png",
    highlights: [
      "Front-end 담당",
      "무료 dashboard 템플릿을 이용한 디자인 기획",
      "계정 관리, 고유 단어 관리 페이지 구현",
    ],
    color: "from-blue-500 to-cyan-500",
  },
  {
    title: "한 번에 요양보호사 되기",
    period: "2023.07 - 2023.12",
    description: "요양보호사 시험을 위한 모의고사 및 단원별 문제 풀이 앱",
    role: "전체 개발 (1명)",
    tags: ["Kotlin", "Android Studio", "Firebase", "RESTful API"],
    github: "https://github.com/Hyunwoo-CHO/Caregiver",
    image: "/projects/caregiver.png",
    highlights: [
      "전체 디자인 및 기획",
      "카카오 및 네이버 로그인과 Firebase를 이용한 회원 관리",
      "구글 스프레드 시트 REST API를 이용한 문제 관리",
      "Android Room Database를 사용하여 개인 오답 저장",
    ],
    color: "from-emerald-500 to-teal-500",
  },
  {
    title: "온라인 게임 쇼핑몰",
    period: "2021.05 - 2021.06",
    description: "Vue & Express 통합 온라인 게임 쇼핑몰",
    role: "Front-End 개발 및 디자인 (3명)",
    tags: ["Vue", "JavaScript", "Node.js", "HTML"],
    github: "https://github.com/Ryeoly/SW_Project3",
    image: "/projects/game-shop.png",
    highlights: [
      "홈페이지 전체 UI 디자인",
      "전체적인 Front-end 담당",
      "유튜브 동영상 연동",
    ],
    color: "from-violet-500 to-purple-500",
  },
  {
    title: "건강관리 모니터링 시스템",
    period: "2020.09 - 2021.05",
    description: "딥러닝을 통한 생체 신호 분석 및 건강 지표 모니터링 시스템",
    role: "딥러닝 모델 설계 및 Android 개발 (4명)",
    tags: ["Android Studio", "Python", "TensorFlow", "Django", "RESTful API"],
    github: "https://github.com/Hyunwoo-CHO/TOG_Android",
    image: "/projects/health-monitor.png",
    highlights: [
      "BCG(심탄도) 신호를 이용한 맥박 측정 딥러닝 모델 연구 및 설계",
      "생체 신호 데이터 수집에 필요한 실험 참여",
      "맥박 및 건강 지표 모니터링 애플리케이션 데모 버전 제작",
    ],
    award: "대한 산업 생체 공학회 학술 대회 참가",
    color: "from-orange-500 to-amber-500",
  },
];

const navItems = [
  { id: "about", label: "About", num: "01" },
  { id: "career", label: "Career", num: "02" },
  { id: "skills", label: "Skills", num: "03" },
  { id: "projects", label: "Projects", num: "04" },
];

export default function Home() {
  const [activeSection, setActiveSection] = useState("about");
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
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

    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="bg-zinc-50 font-sans dark:bg-zinc-950">
      {/* Animated gradient background */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-1/2 -left-1/2 h-full w-full animate-blob rounded-full bg-gradient-to-r from-indigo-300/20 to-purple-300/20 blur-3xl dark:from-indigo-900/10 dark:to-purple-900/10" />
        <div className="animation-delay-2000 absolute -bottom-1/2 -right-1/2 h-full w-full animate-blob rounded-full bg-gradient-to-r from-pink-300/20 to-rose-300/20 blur-3xl dark:from-pink-900/10 dark:to-rose-900/10" />
        <div className="animation-delay-4000 absolute top-1/2 left-1/2 h-1/2 w-1/2 -translate-x-1/2 -translate-y-1/2 animate-blob rounded-full bg-gradient-to-r from-cyan-300/20 to-blue-300/20 blur-3xl dark:from-cyan-900/10 dark:to-blue-900/10" />
      </div>

      {/* Gradient cursor follower */}
      <div
        className="pointer-events-none fixed inset-0 z-30 transition-opacity duration-300"
        style={{
          background: `radial-gradient(600px at ${mousePosition.x}px ${mousePosition.y}px, rgba(99, 102, 241, 0.08), transparent 80%)`,
        }}
      />

      {/* Side Navigation */}
      <nav className="fixed right-8 top-1/2 z-50 hidden -translate-y-1/2 lg:block">
        <div className="flex flex-col gap-6">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className="group flex items-center gap-3"
            >
              <span
                className={`text-xs font-mono transition-all duration-300 ${
                  activeSection === item.id
                    ? "text-indigo-500 dark:text-indigo-400"
                    : "text-zinc-400 group-hover:text-zinc-600 dark:text-zinc-600 dark:group-hover:text-zinc-400"
                }`}
              >
                {item.num}
              </span>
              <div className="relative flex items-center">
                <span
                  className={`h-px transition-all duration-500 ${
                    activeSection === item.id
                      ? "w-16 bg-indigo-500 dark:bg-indigo-400"
                      : "w-8 bg-zinc-300 group-hover:w-12 group-hover:bg-zinc-400 dark:bg-zinc-700 dark:group-hover:bg-zinc-500"
                  }`}
                />
              </div>
              <span
                className={`text-sm font-medium transition-all duration-300 ${
                  activeSection === item.id
                    ? "translate-x-0 text-indigo-500 opacity-100 dark:text-indigo-400"
                    : "-translate-x-2 text-zinc-400 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                }`}
              >
                {item.label}
              </span>
            </button>
          ))}
        </div>
      </nav>

      {/* Mobile Navigation */}
      <nav className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 lg:hidden">
        <div className="flex items-center gap-2 rounded-full border border-zinc-200/50 bg-white/80 px-4 py-3 shadow-lg backdrop-blur-xl dark:border-zinc-700/50 dark:bg-zinc-900/80">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className={`h-2 w-2 rounded-full transition-all duration-300 ${
                activeSection === item.id
                  ? "w-8 bg-gradient-to-r from-indigo-500 to-purple-500"
                  : "bg-zinc-300 hover:bg-zinc-400 dark:bg-zinc-600 dark:hover:bg-zinc-500"
              }`}
              aria-label={item.label}
            />
          ))}
        </div>
      </nav>

      {/* Hero Section - Full Screen */}
      <section
        id="about"
        className="relative flex min-h-screen items-center justify-center px-6 lg:px-8"
      >
        <div className="mx-auto max-w-4xl">
          <FadeInSection>
            <div className="text-center lg:text-left">
              <div className="mb-8 flex justify-center lg:justify-start">
                <span className="inline-block animate-wave origin-[70%_70%] text-7xl">
                  👋
                </span>
              </div>

              <h1 className="mb-8 text-5xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-6xl lg:text-7xl">
                <BlurText
                  text="안녕하세요,"
                  className="text-zinc-900 dark:text-zinc-50"
                  delay={60}
                  animateBy="letters"
                />
                <br />
                <span className="mt-4 inline-block">
                  <GradientText
                    colors={["#6366f1", "#8b5cf6", "#d946ef", "#6366f1"]}
                    animationSpeed={4}
                    className="font-extrabold"
                  >
                    조현우
                  </GradientText>
                </span>
                <BlurText
                  text=" 입니다"
                  className="text-zinc-900 dark:text-zinc-50"
                  delay={60}
                  animateBy="letters"
                />
              </h1>

              <p className="mb-12 text-xl text-zinc-600 dark:text-zinc-400 sm:text-2xl">
                SW로 세상을 바꾸고 싶은{" "}
                <span className="font-semibold">
                  <RotatingText
                    texts={[
                      "프론트엔드 개발자",
                      "문제 해결사",
                      "배움을 즐기는 사람",
                    ]}
                    className="text-indigo-600 dark:text-indigo-400"
                    rotationInterval={3000}
                  />
                </span>
              </p>

              <div className="mb-16 grid gap-4 sm:grid-cols-2">
                {[
                  { icon: "🛠️", text: "유지보수가 쉬운 SW를 개발하고 싶어요" },
                  { icon: "👤", text: "항상 사용자의 입장을 생각해요" },
                  { icon: "📚", text: "React와 Next.js를 학습하고 있어요" },
                  { icon: "🎯", text: "더 나은 UX를 위해 고민해요" },
                ].map((item, index) => (
                  <SpotlightCard
                    key={index}
                    className="rounded-2xl border border-zinc-200/50 bg-white/50 p-5 backdrop-blur-sm dark:border-zinc-800/50 dark:bg-zinc-900/50"
                    spotlightColor="rgba(99, 102, 241, 0.15)"
                  >
                    <div className="flex items-center gap-4">
                      <span className="text-3xl">{item.icon}</span>
                      <span className="text-zinc-600 dark:text-zinc-400">
                        {item.text}
                      </span>
                    </div>
                  </SpotlightCard>
                ))}
              </div>

              {/* <div className="flex flex-wrap justify-center gap-4 lg:justify-start">
                <Magnet magnetStrength={0.3}>
                  <Link
                    href="mailto:gus007dn@naver.com"
                    className="group relative inline-flex items-center gap-3 overflow-hidden rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-500 px-8 py-4 text-base font-medium text-white shadow-lg shadow-indigo-500/25 transition-all duration-300 hover:shadow-xl hover:shadow-indigo-500/30"
                  >
                    <span className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-purple-600 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                    <EmailIcon className="relative z-10 h-5 w-5 transition-transform duration-300 group-hover:scale-110" />
                    <span className="relative z-10">gus007dn@naver.com</span>
                  </Link>
                </Magnet>
                <Magnet magnetStrength={0.3}>
                  <Link
                    href="https://github.com/starz-woo"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative inline-flex items-center gap-3 overflow-hidden rounded-2xl border-2 border-zinc-200 bg-white/80 px-8 py-4 text-base font-medium text-zinc-700 backdrop-blur-sm transition-all duration-300 hover:border-indigo-300 hover:shadow-lg dark:border-zinc-700 dark:bg-zinc-900/80 dark:text-zinc-300 dark:hover:border-indigo-700"
                  >
                    <GithubIcon className="h-5 w-5 transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110" />
                    <span>GitHub</span>
                  </Link>
                </Magnet>
              </div> */}
            </div>
          </FadeInSection>

          {/* Scroll indicator */}
          <div className="absolute bottom-12 left-1/2 -translate-x-1/2">
            <button
              onClick={() => scrollToSection("career")}
              className="flex flex-col items-center gap-2 text-zinc-400 transition-colors hover:text-zinc-600 dark:text-zinc-600 dark:hover:text-zinc-400"
            >
              <span className="text-xs font-medium uppercase tracking-widest">
                Scroll
              </span>
              <div className="flex h-10 w-6 items-start justify-center rounded-full border-2 border-current p-1">
                <div className="h-2 w-1 animate-bounce rounded-full bg-current" />
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* Career Section - Full Screen */}
      <section
        id="career"
        className="relative flex min-h-screen items-center justify-center px-6 lg:px-8"
      >
        <div className="mx-auto w-full max-w-4xl py-20">
          <FadeInSection>
            <div className="mb-16 text-center">
              <span className="mb-4 inline-block font-mono text-sm text-indigo-500 dark:text-indigo-400">
                02
              </span>
              <h2 className="text-4xl font-bold text-zinc-900 dark:text-zinc-50 sm:text-5xl">
                <DecryptedText
                  text="경력 및 학력"
                  speed={30}
                  maxIterations={15}
                />
              </h2>
            </div>
          </FadeInSection>

          <div className="space-y-8">
            <FadeInSection delay={100}>
              <TiltCard
                className="rounded-3xl"
                tiltMaxAngleX={5}
                tiltMaxAngleY={5}
                glareEnable={false}
              >
                <SpotlightCard className="rounded-3xl border border-zinc-200/50 bg-white/70 p-8 backdrop-blur-sm dark:border-zinc-800/50 dark:bg-zinc-900/70">
                  <TimelineCard
                    title="사운드마인드"
                    subtitle="MX팀 매니저 - Android Application 개발"
                    period="2025.02 - 현재"
                    tags={["React", "Next", "Android", "Docker", "Spring Boot"]}
                    icon="💼"
                    gradient="from-emerald-500 to-green-500"
                  />
                </SpotlightCard>
              </TiltCard>
            </FadeInSection>
            <FadeInSection delay={200}>
              <TiltCard
                className="rounded-3xl"
                tiltMaxAngleX={5}
                tiltMaxAngleY={5}
                glareEnable={false}
              >
                <SpotlightCard className="rounded-3xl border border-zinc-200/50 bg-white/70 p-8 backdrop-blur-sm dark:border-zinc-800/50 dark:bg-zinc-900/70">
                  <TimelineCard
                    title="네오젠소프트"
                    subtitle="학부 연계 인턴 - Android Application 개발"
                    period="2021.07 - 2021.08"
                    tags={["Android", "Kotlin", "SOAP", "Oracle Database"]}
                    icon="💼"
                    gradient="from-blue-500 to-cyan-500"
                  />
                </SpotlightCard>
              </TiltCard>
            </FadeInSection>

            <FadeInSection delay={300}>
              <TiltCard
                className="rounded-3xl"
                tiltMaxAngleX={5}
                tiltMaxAngleY={5}
                glareEnable={false}
              >
                <SpotlightCard className="rounded-3xl border border-zinc-200/50 bg-white/70 p-8 backdrop-blur-sm dark:border-zinc-800/50 dark:bg-zinc-900/70">
                  <TimelineCard
                    title="광운대학교"
                    // subtitle="졸업 (학점: 3.77 / 4.5)"
                    subtitle="컴퓨터정보공학과 학사"
                    period="2016.03 - 2022.02"
                    icon="🎓"
                    gradient="from-indigo-500 to-purple-500"
                  />
                </SpotlightCard>
              </TiltCard>
            </FadeInSection>
          </div>
        </div>
      </section>

      {/* Skills Section - Full Screen */}
      <section
        id="skills"
        className="relative flex min-h-screen items-center justify-center px-6 lg:px-8"
      >
        <div className="mx-auto w-full max-w-4xl py-20">
          <FadeInSection>
            <div className="mb-16 text-center">
              <span className="mb-4 inline-block font-mono text-sm text-indigo-500 dark:text-indigo-400">
                03
              </span>
              <h2 className="text-4xl font-bold text-zinc-900 dark:text-zinc-50 sm:text-5xl">
                <DecryptedText text="기술 스택" speed={30} maxIterations={15} />
              </h2>
            </div>
          </FadeInSection>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: "Language",
                icon: "💻",
                experienced: skills.language.experienced,
                familiar: skills.language.familiar,
                gradient: "from-yellow-500 to-orange-500",
              },
              {
                title: "Frontend",
                icon: "🎨",
                experienced: skills.frontend.experienced,
                familiar: skills.frontend.familiar,
                gradient: "from-cyan-500 to-blue-500",
              },
              {
                title: "Backend",
                icon: "⚙️",
                familiar: skills.backend.familiar,
                gradient: "from-green-500 to-emerald-500",
              },
              {
                title: "Database",
                icon: "🗄️",
                familiar: skills.database.familiar,
                gradient: "from-purple-500 to-pink-500",
              },
              {
                title: "DevOps",
                icon: "🚀",
                familiar: skills.devOps.familiar,
                gradient: "from-rose-500 to-red-500",
              },
            ].map((skill, index) => (
              <FadeInSection key={skill.title} delay={index * 100}>
                <TiltCard
                  className="h-full rounded-3xl"
                  tiltMaxAngleX={8}
                  tiltMaxAngleY={8}
                  glareEnable
                  glareMaxOpacity={0.1}
                  glareColor="white"
                >
                  <SpotlightCard className="h-full rounded-3xl border border-zinc-200/50 bg-white/70 p-6 backdrop-blur-sm dark:border-zinc-800/50 dark:bg-zinc-900/70">
                    <SkillCard {...skill} />
                  </SpotlightCard>
                </TiltCard>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section - Full Screen */}
      <section
        id="projects"
        className="relative min-h-screen px-6 py-20 lg:px-8"
      >
        <div className="mx-auto w-full max-w-7xl">
          <FadeInSection>
            <div className="mb-16 text-center">
              <span className="mb-4 inline-block font-mono text-sm text-indigo-500 dark:text-indigo-400">
                04
              </span>
              <h2 className="text-4xl font-bold text-zinc-900 dark:text-zinc-50 sm:text-5xl">
                <DecryptedText text="프로젝트" speed={30} maxIterations={15} />
              </h2>
            </div>
          </FadeInSection>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, index) => (
              <FadeInSection key={project.title} delay={index * 100}>
                <ProjectCard project={project} />
              </FadeInSection>
            ))}
          </div>

          <FadeInSection>
            <div className="mt-16 text-center">
              <h3 className="mb-8 text-2xl font-bold text-zinc-900 dark:text-zinc-50">
                Contact
              </h3>
              <div className="flex flex-wrap items-center justify-center gap-4">
                <Magnet magnetStrength={0.2}>
                  <Link
                    href="https://github.com/starz-woo"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3 rounded-2xl border-2 border-zinc-200 bg-white/80 px-6 py-3 font-medium text-zinc-700 backdrop-blur-sm transition-all duration-300 hover:border-zinc-400 hover:shadow-lg dark:border-zinc-700 dark:bg-zinc-900/80 dark:text-zinc-300 dark:hover:border-zinc-500"
                  >
                    <GithubIcon className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" />
                    <span>GitHub</span>
                  </Link>
                </Magnet>
                <Magnet magnetStrength={0.2}>
                  <Link
                    href="https://www.linkedin.com/in/%ED%98%84%EC%9A%B0-%EC%A1%B0-8a6800393/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3 rounded-2xl border-2 border-zinc-200 bg-white/80 px-6 py-3 font-medium text-zinc-700 backdrop-blur-sm transition-all duration-300 hover:border-blue-400 hover:shadow-lg dark:border-zinc-700 dark:bg-zinc-900/80 dark:text-zinc-300 dark:hover:border-blue-500"
                  >
                    <LinkedInIcon className="h-5 w-5 text-blue-600 transition-transform duration-300 group-hover:scale-110" />
                    <span>LinkedIn</span>
                  </Link>
                </Magnet>
                <Magnet magnetStrength={0.2}>
                  <Link
                    href="mailto:gus007dn@naver.com"
                    className="group flex items-center gap-3 rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-500 px-6 py-3 font-medium text-white shadow-lg shadow-indigo-500/25 transition-all duration-300 hover:shadow-xl hover:shadow-indigo-500/30"
                  >
                    <EmailIcon className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" />
                    <span>gus007dn@naver.com</span>
                  </Link>
                </Magnet>
              </div>
            </div>
          </FadeInSection>

          {/* Footer */}
          <FadeInSection>
            <footer className="mt-32 border-t border-zinc-200/50 py-12 text-center dark:border-zinc-800/50">
              <p className="text-sm text-zinc-500 transition-colors hover:text-zinc-900 dark:hover:text-zinc-100">
                © 2025{" "}
                <GradientText
                  colors={["#6366f1", "#8b5cf6", "#d946ef", "#6366f1"]}
                  animationSpeed={6}
                >
                  Hyunwoo Cho
                </GradientText>
                . Built with Next.js & Tailwind CSS
              </p>
            </footer>
          </FadeInSection>
        </div>
      </section>
    </div>
  );
}

// Components

function FadeInSection({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), delay);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [delay]);

  return (
    <div
      ref={ref}
      className={`transition-all duration-1000 ease-out ${
        isVisible ? "translate-y-0 opacity-100" : "translate-y-16 opacity-0"
      }`}
    >
      {children}
    </div>
  );
}

function TimelineCard({
  title,
  subtitle,
  period,
  tags,
  icon,
  gradient,
}: {
  title: string;
  subtitle: string;
  period: string;
  tags?: string[];
  icon: string;
  gradient: string;
}) {
  return (
    <div className="flex gap-6">
      <div
        className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${gradient} text-3xl shadow-lg`}
      >
        {icon}
      </div>
      <div className="flex-1">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <h3 className="text-xl font-bold text-zinc-900 dark:text-zinc-50">
            {title}
          </h3>
          <span className="text-sm font-medium text-zinc-500">{period}</span>
        </div>
        <p className="mt-2 text-lg text-zinc-600 dark:text-zinc-400">
          {subtitle}
        </p>
        {tags && (
          <div className="mt-4 flex flex-wrap gap-2">
            {tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-zinc-100 px-4 py-1.5 text-sm font-medium text-zinc-600 transition-all duration-300 hover:scale-105 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-700"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function SkillCard({
  title,
  icon,
  experienced,
  familiar,
  gradient,
}: {
  title: string;
  icon: string;
  experienced?: string[];
  familiar?: string[];
  gradient: string;
}) {
  return (
    <div className="relative">
      <div className="mb-5 flex items-center gap-3">
        <div
          className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${gradient} text-xl shadow-md`}
        >
          {icon}
        </div>
        <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-50">
          {title}
        </h3>
      </div>
      <div className="space-y-4">
        {experienced && experienced.length > 0 && (
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-wider text-indigo-500 dark:text-indigo-400">
              Experienced
            </p>
            <div className="flex flex-wrap gap-2">
              {experienced.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 px-4 py-2 text-sm font-medium text-white shadow-md shadow-indigo-500/20 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-indigo-500/30"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}
        {familiar && familiar.length > 0 && (
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
              Familiar
            </p>
            <div className="flex flex-wrap gap-2">
              {familiar.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-zinc-200 bg-zinc-50 px-4 py-2 text-sm font-medium text-zinc-600 transition-all duration-300 hover:scale-105 hover:border-zinc-300 hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-400 dark:hover:border-zinc-600 dark:hover:bg-zinc-700"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function ProjectCard({ project }: { project: (typeof projects)[0] }) {
  return (
    <TiltCard
      className="h-full rounded-2xl"
      tiltMaxAngleX={5}
      tiltMaxAngleY={5}
      glareEnable={false}
      scale={1.02}
    >
      <SpotlightCard className="flex h-full flex-col overflow-hidden rounded-2xl border border-zinc-200/50 bg-white/70 backdrop-blur-sm transition-all duration-300 hover:shadow-xl dark:border-zinc-800/50 dark:bg-zinc-900/70">
        {/* Project Image */}
        <div className="relative aspect-video overflow-hidden">
          {project.image ? (
            <Image
              src={project.image}
              alt={project.title}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-110"
            />
          ) : (
            <div
              className={`flex h-full w-full items-center justify-center bg-gradient-to-br ${project.color}`}
            >
              <span className="text-6xl opacity-50">📁</span>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
          <span
            className={`absolute bottom-3 left-3 rounded-full bg-gradient-to-r ${project.color} px-3 py-1 text-xs font-medium text-white shadow-lg`}
          >
            {project.period}
          </span>
          {project.award && (
            <span className="absolute right-3 top-3 text-2xl">🏆</span>
          )}
        </div>

        {/* Content */}
        <div className="flex flex-1 flex-col p-5">
          <h3 className="mb-1 text-lg font-bold text-zinc-900 dark:text-zinc-50">
            {project.title}
          </h3>
          {project.team && (
            <span className="mb-2 text-xs font-medium text-indigo-500 dark:text-indigo-400">
              {project.team}
            </span>
          )}
          <p className="mb-3 line-clamp-2 text-sm text-zinc-600 dark:text-zinc-400">
            {project.description}
          </p>
          <p className="mb-4 text-xs text-zinc-500">{project.role}</p>

          {/* Tags */}
          <div className="mb-4 flex flex-wrap gap-1.5">
            {project.tags.slice(0, 4).map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-zinc-100 px-2.5 py-1 text-xs font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400"
              >
                {tag}
              </span>
            ))}
            {project.tags.length > 4 && (
              <span className="rounded-full bg-zinc-100 px-2.5 py-1 text-xs font-medium text-zinc-500 dark:bg-zinc-800">
                +{project.tags.length - 4}
              </span>
            )}
          </div>

          {/* GitHub Link */}
          <div className="mt-auto">
            <Link
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className={`group flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r ${project.color} px-4 py-2.5 text-sm font-medium text-white shadow-md transition-all duration-300 hover:shadow-lg`}
            >
              <GithubIcon className="h-4 w-4 transition-transform duration-300 group-hover:rotate-12" />
              <span>GitHub</span>
              <svg
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </Link>
          </div>
        </div>
      </SpotlightCard>
    </TiltCard>
  );
}

function EmailIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
      />
    </svg>
  );
}

function GithubIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  );
}

function LinkedInIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}
