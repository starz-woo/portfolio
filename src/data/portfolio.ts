export const skills = {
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

export type Project = {
  title: string;
  team?: string;
  period: string;
  description: string;
  role: string;
  tags: string[];
  github: string;
  image: string;
  highlights: string[];
  award?: string;
  color: string;
};

export const projects: Project[] = [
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

export type WorkProject = {
  title: string;
  company: string;
  period: string;
  description: string;
  role: string;
  tags: string[];
  highlights: string[];
  category: "B2B" | "Assignment";
  image?: string;
  color: string;
};

export const workProjects: WorkProject[] = [
  {
    title: "Soundmind 통합 회원 시스템",
    company: "사운드마인드",
    period: "2025 - 현재",
    description:
      "자사 제품군 공통 회원 관리 시스템. 오디야, 레디투스쿨, 모하니 서비스 연동 - 추후 서비스 추가 예정",
    role: "MX",
    tags: ["Node.js", "Authentication", "OAuth"],
    highlights: [
      "다수 서비스 통합 인증",
      "세션 관리 및 토큰 정책 설계",
      "부모 - 자녀 연동 관리",
      "통합 관리 대시보드 제작",
    ],
    image: "/projects/soundmind.png",
    category: "B2B",
    color: "from-violet-500 to-purple-600",
  },
  {
    title: "오디야 - 위치 기반 케어 서비스",
    company: "사운드마인드",
    period: "2025 - 현재",
    description:
      "자녀/부모를 위한 위치 기반 안전 모니터링 및 커뮤니케이션 앱 (Full / Light 버전)",
    role: "MX",
    tags: ["React Native", "Next.js", "Node.js", "Firebase"],
    highlights: [
      "Full / Light 버전 분리 아키텍처 설계",
      "부모 앱과 자녀 앱 실시간 위치 동기화",
      "어드민 웹 리빌딩 및 백엔드 개발",
    ],
    image: "/projects/odiya.png",
    category: "B2B",
    color: "from-emerald-500 to-green-600",
  },
  {
    title: "레디투스쿨 - 학교 생활 도우미",
    company: "사운드마인드",
    period: "2025 - 현재",
    description:
      "아이들의 등교 준비 루틴을 도와주는 부모/자녀용 모바일 앱. Expo 기반으로 재구축",
    role: "MX",
    tags: ["React Native", "Expo", "TypeScript", "Zustand", "React Query"],
    highlights: [
      "부모 앱 - 자녀 앱 구조 설계",
      "Neis API 연동 / 스케줄링 및 루틴 관리 기능 구현",
      "react-native-calendars 기반 커스텀 일정 UI",
    ],
    image: "/projects/ready2school.png",
    category: "B2B",
    color: "from-sky-500 to-indigo-500",
  },
  {
    title: "모하니 - 스마트폰 관리 서비스",
    company: "사운드마인드",
    period: "2026 - 현재",
    description:
      "어린이 전용 스마트폰 관리 서비스. 앱 차단/허용, 스케줄링, 관리자 어드민을 제공",
    role: "MX",
    tags: ["Node.js", "Admin Dashboard", "App Block"],
    highlights: [
      "앱 차단 / 허용 정책 관리 / 도메인 차단",
      "슬립타임 기능 구현",
      "관리자 / 관찰자 시스템 제어",
    ],
    image: "/projects/mohani.png",
    category: "B2B",
    color: "from-amber-500 to-orange-600",
  },
  {
    title: "KOCCA 평가 도구",
    company: "사운드마인드",
    period: "2025 - 현재",
    description:
      "한국콘텐츠진흥원(KOCCA) 평가 프로세스 지원 도구. 평가자 명단 관리 및 평가 기록 추적",
    role: "Full-Stack 개발",
    tags: ["Next.js", "TypeScript", "Prisma", "Docker"],
    highlights: [
      "Next.js + Prisma 기반 평가 관리 시스템",
      "HTTPS 자체 서명 인증 서버 운영",
      "Docker Compose 기반 배포 환경 구성",
      "Tool1 / Tool3 2종 도구 개발",
    ],
    image: "/projects/kocca.png",
    category: "Assignment",
    color: "from-cyan-500 to-blue-600",
  },
  // {
  //   title: "대한 데모 앱",
  //   company: "사운드마인드",
  //   period: "2025",
  //   description:
  //     "대한 관련 데모용 React Native 앱. API 연동 및 화면 플로우 구성",
  //   role: "Mobile 개발",
  //   tags: ["React Native", "TypeScript"],
  //   highlights: [
  //     "요구사항 기반 화면 플로우 설계 및 구현",
  //     "API 연동 및 데모 시나리오 제작",
  //   ],
  //   category: "Assignment",
  //   color: "from-slate-500 to-zinc-600",
  // },
  {
    title: "Audio Detect - 오디오 이벤트 감지",
    company: "사운드마인드",
    period: "2026 - 현재",
    description:
      "실시간 오디오 녹음 및 이벤트 감지 서버. 업로드된 오디오를 분석해 이벤트를 검출",
    role: "Backend 개발",
    tags: ["Python", "Audio Processing", "REST API"],
    highlights: [
      "Kotlin 기반 안드로이드 앱 개발",
      "Watch OS 개발 및 연동",
      "녹음 / 업로드 / 감지 파이프라인 구성",
      "FCM 연동 - Wake up 알림",
    ],
    image: "/projects/audio_detect.jpg",
    category: "Assignment",
    color: "from-fuchsia-500 to-pink-600",
  },
];

export const navItems = [
  { id: "about", label: "About", num: "01" },
  { id: "projects", label: "Projects", num: "02" },
  { id: "contact", label: "Contact", num: "03" },
];

export const profiles = [
  { name: "Recruiter", bg: "#E50914" },
  { name: "Developer", bg: "#F5A623" },
  { name: "Designer", bg: "#00B4D8" },
  { name: "누구든지", bg: "#6B7280" },
];

export type AiProject = {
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
  aiModel: string;
  award?: string;
  color: string;
};

export const aiProjects: AiProject[] = [
  {
    title: "WIGVO - AI 실시간 전화 통역",
    period: "2026.02 - Present",
    description:
      "일반 전화망(PSTN)을 통해 실시간 양방향 음성 통역을 제공하는 AI 전화 통역 플랫폼. ACL 2026 System Demonstration 논문 제출",
    role: "팀 개발",
    tags: [
      "Next.js",
      "React Native",
      "FastAPI",
      "Twilio",
      "Supabase",
      "Docker",
    ],
    github: "https://github.com/wigtn/wigvo-v2",
    video: "https://youtu.be/_ixVEnHJxjk",
    highlights: [
      "OpenAI Realtime API 듀얼 세션 아키텍처로 557ms 중앙값 지연시간 달성",
      "3단계 에코 필터링 파이프라인 (147건 프로덕션 통화 중 번역 루프 0건)",
      "Voice-to-Voice, Text-to-Voice, Agent 모드 3가지 통역 방식 지원",
      "430+ pytest 테스트 커버리지",
    ],
    aiModel: "OpenAI Realtime API",
    color: "from-blue-500 to-cyan-500",
  },
  {
    title: "TimeLens - AI 박물관 큐레이터",
    period: "2026.03 - Present",
    description:
      "카메라로 유물을 비추면 AI 큐레이터가 실시간 음성 대화로 역사적 맥락을 설명하고, 손상된 유물의 복원 이미지를 생성하는 앱",
    role: "팀 개발",
    tags: ["Next.js", "Firebase", "Google ADK", "Gemini API", "Docker"],
    github: "https://github.com/wigtn/wigtn-timelens",
    video: "https://youtu.be/ITaMtVO5jFg",
    highlights: [
      "Gemini Live API 기반 실시간 음성+영상 스트리밍 대화",
      "유물 인식 및 역사적 복원 이미지 AI 생성",
      "WebSocket 듀얼 파이프라인 (실시간 스트리밍 + REST 중량 작업)",
      "자동 생성 일러스트 방문 다이어리 기능",
    ],
    aiModel: "Gemini Live API",
    color: "from-emerald-500 to-teal-500",
  },
  // {
  //   title: "WIGVU - YouTube AI 분석",
  //   period: "2026.01 - Present",
  //   description:
  //     "YouTube 자막 추출, 번역, AI 기반 영상 분석(요약, 시청 점수, 키워드, 하이라이트)을 제공하는 서비스",
  //   role: "팀 개발",
  //   tags: ["Next.js", "NestJS", "FastAPI", "PostgreSQL", "Docker", "Nginx"],
  //   github: "https://github.com/wigtn/wigvu",
  //   highlights: [
  //     "GPT-4o-mini 기반 자동 번역 및 영상 분석",
  //     "WhisperX STT 폴백으로 자막 없는 영상 지원",
  //     "Circuit Breaker 패턴 적용 마이크로서비스 아키텍처",
  //     "실시간 자막-영상 동기화 및 플로팅 노트 UI",
  //   ],
  //   aiModel: "GPT-4o-mini + WhisperX",
  //   color: "from-red-500 to-orange-500",
  // },
  {
    title: "WIGTN Coding Plugin",
    period: "2026.01 - Present",
    description:
      "12개 전문 AI 에이전트를 병렬 오케스트레이션하여 기획부터 배포까지 개발 전 과정을 자동화하는 Claude Code 플러그인",
    role: "팀 개발",
    tags: ["Claude Code", "AI Agent", "Markdown", "TypeScript"],
    github: "https://github.com/wigtn/wigtn-plugins-with-claude-code",
    highlights: [
      "12개 병렬 AI 에이전트 (디자인, 백엔드, 프론트, 모바일, AI, Ops)",
      "17가지 디자인 시스템 프리셋 (Glassmorphism, Brutalism 등)",
      "100점 만점 코드 품질 스코어링 게이트",
      "/prd → /implement → /auto-commit 3단계 자동화 파이프라인",
    ],
    image: "/projects/wigtn_logo_banner.jpg",
    aiModel: "Claude (Anthropic)",
    color: "from-violet-500 to-purple-500",
  },
  {
    title: "WIGEX - 해외여행 가계부",
    period: "2026",
    description:
      "해외 여행 중 지출을 간편하게 기록·관리하는 모바일 앱. Monorepo + MSA 구조로 Mobile / API / Admin을 통합 관리",
    role: "팀 개발",
    tags: ["Expo", "React Native", "NestJS", "Next.js", "TypeScript", "pnpm"],
    github: "https://github.com/wigtn/wigex",
    highlights: [
      "Monorepo + MSA 아키텍처 (Mobile / API / Admin / Shared)",
      "pnpm workspaces 기반 공용 타입·상수 관리",
      "Expo Router 파일 기반 라우팅 + SQLite 로컬 DB 동기화",
      "Zustand 상태 관리 및 토큰/네트워크 서비스 분리",
    ],
    video: "/projects/wigex_video.mp4",
    aiModel: "wigtn-plugin (Claude Code)",
    color: "from-amber-500 to-orange-500",
  },
  {
    title: "WIGENT - Agent Arena",
    period: "2026",
    description:
      "AI 에이전트들이 아이디어를 두고 토론한 뒤 랜딩 페이지까지 자동 생성하는 멀티 에이전트 토론 플랫폼. Build with TRAE Seoul Hackathon 2026 대상 수상",
    role: "팀 개발",
    tags: ["Next.js 16", "TypeScript", "GPT-4o", "Multi-Agent"],
    github: "https://github.com/wigtn/wigent",
    highlights: [
      "PM 에이전트 + 주제별 자동 생성 전문가 에이전트 멀티턴 토론",
      "토론 라운드마다 에이전트 은퇴·교체 (Agent Lifecycle Orchestration)",
      "Slack 스타일 실시간 토론 UI → 랜딩 페이지 자동 생성 트랜지션",
      "7종 이상 에이전트 디자인 패턴 (Orchestrator, Specialist, Retirement 등)",
    ],
    image: "/projects/trae_hackthon_seoul.png",
    award: "Build with TRAE Seoul Hackathon 2026 대상",
    aiModel: "GPT-4o",
    color: "from-indigo-500 to-blue-500",
  },
  {
    title: "WIGTN FLAKE - 목적 기반 동네 인텔리전스",
    period: "2026",
    description:
      "사용자가 목적(창업·투자·광고·마케팅·상권 이상 감지)을 선택하면 AI 전문가 5명이 Snowflake 데이터를 교차 분석해 Top 3 동네 추천·이상 시그널·6개월 예측·실행 액션을 생성. Snowflake AI & Data Hackathon 2026 Korea",
    role: "팀 개발",
    tags: ["Next.js", "TypeScript", "Snowflake Cortex", "GPT-4o", "PLpgSQL"],
    github: "https://github.com/wigtn/wigtn-for-snowflake",
    highlights: [
      "Purpose-first UX: 5개 프리셋 + 자유 입력 목적 기반 분석",
      "Snowflake Cortex 11개 기능 활용 (Analyst / Anomaly Detection / Forecast)",
      "GPT-4o 오케스트레이터 + 목적 특화 전문가 5명 동적 소환",
      "3단계 폴백 아키텍처 (Cortex Agent → Analyst → GPT-4o Function Calling)",
    ],
    video: "https://www.youtube.com/watch?v=BHwb6zbUZuE",
    aiModel: "GPT-4o + Snowflake Cortex",
    color: "from-sky-500 to-cyan-500",
  },
  {
    title: "WIGSS - Visual AI Code Refactoring",
    period: "2026",
    description:
      "웹 페이지의 UI 컴포넌트를 드래그·리사이즈하면 소스 코드(Tailwind CSS)가 자동으로 수정되는 비주얼 리팩토링 도구. npm 패키지 배포 (npx wigss)",
    role: "팀 개발",
    tags: ["TypeScript", "Tailwind CSS", "npx", "AI Agent"],
    github: "https://github.com/wigtn/wigss",
    demo: "https://www.npmjs.com/package/wigss",
    highlights: [
      "항상 동작하는 AI 에이전트 기반 실시간 코드 재작성",
      "Drag & Resize 조작이 Tailwind 클래스로 자동 변환",
      "npx 실행 기반 Zero-Install CLI 워크플로우",
      "데모 모드 지원 (기존 프로젝트 없이 바로 체험 가능)",
    ],
    image: "/projects/wigss-npm.png",
    aiModel: "AI Agent",
    color: "from-fuchsia-500 to-pink-500",
  },
];
