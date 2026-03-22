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
  highlights: string[];
  aiModel: string;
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
  {
    title: "WIGVU - YouTube AI 분석",
    period: "2026.01 - Present",
    description:
      "YouTube 자막 추출, 번역, AI 기반 영상 분석(요약, 시청 점수, 키워드, 하이라이트)을 제공하는 서비스",
    role: "팀 개발",
    tags: ["Next.js", "NestJS", "FastAPI", "PostgreSQL", "Docker", "Nginx"],
    github: "https://github.com/wigtn/wigvu",
    highlights: [
      "GPT-4o-mini 기반 자동 번역 및 영상 분석",
      "WhisperX STT 폴백으로 자막 없는 영상 지원",
      "Circuit Breaker 패턴 적용 마이크로서비스 아키텍처",
      "실시간 자막-영상 동기화 및 플로팅 노트 UI",
    ],
    aiModel: "GPT-4o-mini + WhisperX",
    color: "from-red-500 to-orange-500",
  },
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
    aiModel: "Claude (Anthropic)",
    color: "from-violet-500 to-purple-500",
  },
];
