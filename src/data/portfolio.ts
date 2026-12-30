export type ProjectCategory = "UI/UX" | "Exhibition" | "Project";

export interface CaseStudySection {
  number: string;
  title: string;
  heading: string;
  body: string;
  highlights?: { label: string; description: string }[];
  images?: {
    src: string;
    caption: string;
  }[];
}

export interface ProjectItem {
  slug: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  categoryLabel: string;
  tags: string[];
  year: string;
  client: string;
  typeLabel?: string;
  tools?: string;
  role: string;
  deliverables: string[];
  thumbImage?: string;
  heroImage: string;
  splitVisualImage?: string;
  dualPhoneImage?: string;
  handMockupImage?: string;
  darkShowcaseImage?: string;
  responsiveShowcaseImage?: string;
  extraShowcaseImages?: string[];
  figmaFullSections?: {
    src: string;
    width: number;
    height: number;
    alt: string;
    constrained?: boolean;
  }[];
  featured?: boolean;
  summary: string;
  keyConcepts?: {
    title: string;
    description: string;
    accent?: boolean;
  }[];
  colorTokens?: {
    group: string;
    items: { name: string; hex: string }[];
  }[];
  sections: CaseStudySection[];
  impactMetrics?: { value: string; label: string }[];
}

export interface CareerEntry {
  period: string;
  company: string;
  role: string;
  location: string;
  summary: string;
  highlights: string[];
}

export interface ExhibitionRecord {
  year: string;
  title: string;
  venue: string;
  role: string;
}

export const PORTFOLIO_PROFILE = {
  brand: "PARK YISEL",
  nameKr: "박이슬",
  roleTitle: "Product Designer",
  headline: "경험의 맥락을 설계하는\nProduct & Experience Designer",
  subheadline:
    "디지털 프로덕트(UI·UX, 디자인 시스템)부터 브랜드 아이덴티티, 글로벌 전시 그래픽까지 9년 이상의 실무 경험을 바탕으로 사용자와 브랜드가 만나는 모든 접점을 정교하게 설계합니다.",
  keywords: [
    "#디자인을 사랑하는",
    "#손이 빠른",
    "#ISFJ",
    "#PM을 서포트할 수 있는",
    "#지구력 있는",
    "#성장을 좋아하는",
    "#집요한",
    "#꼼꼼한",
  ],
  phone: "+82 010 2626 2340",
  email: "dewalice1216@gmail.com",
  linkedin: "https://linkedin.com",
  portfolioDownloadUrl: "/park-yisel-resume.pdf",
  location: "Seoul, South Korea",
};

export const CATEGORY_META: Record<
  ProjectCategory,
  {
    title: string;
    subline: string;
    description: string;
  }
> = {
  "UI/UX": {
    title: "UI/UX",
    subline: "UX Strategy, Design System, Mobile & Web Product",
    description: "사용자의 맥락과 여정을 설계한 디지털 프로덕트 프로젝트를 기록합니다.",
  },
  Exhibition: {
    title: "Exhibition",
    subline: "Brand Strategy & Identity, Naming, Brand Concept",
    description: "Brand Strategy & Identity, Naming, Brand Concept",
  },
  Project: {
    title: "AI Project",
    subline: "Brand Strategy & Identity, AI Product, Design Concept",
    description: "AI 기반 서비스 및 기타 디자인 프로젝트 참여를 기록합니다.",
  },
};

export const CAREER_HISTORY: CareerEntry[] = [
  {
    period: "2026.01 — Present",
    company: "(주)소타텍 코리아",
    role: "Product Designer (이동의 즐거움 EZL 파견 근무)",
    location: "Seoul",
    summary:
      "파견지인 이동의즐거움(EZL) 내 핵심 서비스의 프로덕트 디자이너로서 UI/UX 디자인 전반을 전담하고 있습니다.",
    highlights: [
      "복지팀 '행복더하기' 앱 → '행복포유' 전면 리뉴얼 프로젝트 UI/UX 디자인 총괄",
      "기존 앱의 사용성 이슈 및 정보 구조(IA) 개선을 통해 사용자 편의성 강화",
      "기획·개발 부서와의 긴밀한 협업을 위해 피그마 기반 디자인 시스템 구축 및 배포",
    ],
  },
  {
    period: "2024.04 — 2025.12",
    company: "(주)피네보 (Finevo)",
    role: "Brand & Product Designer (1년 9개월)",
    location: "Seoul",
    summary:
      "자사 브랜드 아이덴티티 구축부터 공식 웹사이트 전면 리뉴얼, 신규 PG(결제 대행) 서비스 UI/UX 디자인까지 브랜드와 프로덕트 전반을 담당했습니다.",
    highlights: [
      "기업 브랜드 아이덴티티 구축: 신규 로고, 컬러 팔레트, 타이포그래피, BI Application(명함·사원증·소개서) 제작",
      "자사 공식 웹사이트 리뉴얼: 정보 구조(IA) 재설계, PC/Mobile 반응형 레이아웃 및 Figma 컴포넌트 라이브러리 정립",
      "PG(결제 대행) 서비스 UX/UI: 보안성과 신뢰감을 강조한 가시성 중심 결제 모듈 및 User Flow 설계",
    ],
  },
  {
    period: "2020.10 — 2022.11",
    company: "(주)크리에이티브 엘로우",
    role: "UI·UX Designer",
    location: "Seoul",
    summary:
      "English Land Smart TV 가상공간 영어회화 교육 앱과 다양한 모바일·AR 학습 플랫폼의 UX/UI 디자인 및 기획 서포트를 수행했습니다.",
    highlights: [
      "English Land Smart TV 가상공간 영어회화 교육 앱 UX/UI 디자인",
      "AR 단어·문장 스터디 앱, 모바일 단어 앱, 화상 프로그램 및 각종 콘텐츠 디자인",
      "서비스 기획 서포트 및 외부 클라이언트 미팅 참여",
    ],
  },
  {
    period: "2019.11 — 2020.09",
    company: "(주)시디넛",
    role: "UI·UX Designer",
    location: "Seoul",
    summary:
      "VR 기반 영어 회화 앱 서비스(KT Pico G2 런칭)의 UI 디자인과 교육 콘텐츠 기획, 웹사이트 구축을 담당했습니다.",
    highlights: [
      "Live at ease VR 앱 서비스 디자인 (KT Pico G2 런칭)",
      "Tutorial / AI Tutor / Live / VR book UI 디자인 및 기획",
      "YBM·연세대 제안 VR 프로젝트 시안 UI 디자인 및 자사 홈페이지(cdnut.co.kr) 제작",
    ],
  },
  {
    period: "2017.09 — 2019.05",
    company: "(주)아이엔어소시에이츠",
    role: "Exhibition Graphic & UI Designer (1년 8개월)",
    location: "Seoul / Global",
    summary:
      "LG화학, LG전자, LG CNS, 현대중공업, 두산, LS전선 등 국내외 41개 글로벌 전시 프로젝트의 그래픽 디자인과 로봇 UI 디자인을 수행했습니다.",
    highlights: [
      "CES 2019(LG Innotek), Chinaplas 2019(LG Chem), Electronica 2018, Gstar 2018 등 글로벌 전시 그래픽",
      "LS전선 미국·폴란드 쇼룸, 두산 연간전시, 현대중공업·현대그린에너지·셀트리온 등 부스 그래픽 디자인",
      "LG CNS 로봇 UI Design 참여",
    ],
  },
  {
    period: "2015.12 — 2017.02",
    company: "(주)지코디",
    role: "Brand & Web Graphic Designer",
    location: "Seoul",
    summary:
      "아이웨어 브랜드 NORMZ의 전반적인 브랜딩, 룩북, 자사몰 웹 디자인 및 국내외 전시 부스 디자인을 담당했습니다.",
    highlights: [
      "NORMZ 브랜드 전반 디자인, 2016 룩북 및 영문·국문·중문 브랜드 소개서 제작",
      "NORMZ 자사 사이트 메인 배너·상세페이지 디자인 및 컨셉북 제작",
      "국내 인디브랜드 페어 및 일본·중국 전시회 부스 디자인, 마케팅 콘텐츠 제작",
    ],
  },
];

export const EDUCATION_HISTORY = [
  {
    period: "한국공학대학교 4년제",
    school: "한국공학대학교 (Tech University of Korea)",
    major: "산업디자인공학과 · 학점 4.18 / 4.5",
    note: "교육역량강화사업 특별장학금 · 가족회사 산학협력 장학생 · 성적우수 장학금 다수 수혜",
  },
];

export const UNIVERSITY_ACTIVITIES = [
  {
    title: "졸업 작품 & 수상",
    items: [
      "팀 졸업 작품: 1인승 자율 주행 운송기기 이사장상 수상 (한국공학대학교 산학협력단) 및 외관 디자인·목업 작업",
      "개인 졸업 작품: 비행기 좌석 디자인",
    ],
  },
  {
    title: "ZEN 디자인 연구소 현장실습",
    items: [
      "경기요트전시회 ZEN 연구소 카달로그·포스터 디자인 참여",
      "Cesco Tool Grinder 디자인 최종 선정 및 모델링",
      "로보월드 전시회 로고 디자인 및 CGV 홍보용 디자인 스툴 제작",
    ],
  },
  {
    title: "Mo-D 운송기기 디자인 동아리 (2013)",
    items: [
      "교내 동아리 제안 및 1,000만원 지원금 획득",
      "공모전 참여, Alias 특강, 현직 디자이너 선배 강연 및 전시회 관람",
    ],
  },
  {
    title: "해외 탐방 & 어학",
    items: [
      "Global Challenger Program 싱가포르 탐방 (도시 디자인 박물관, Red Dot 박물관, 난양공대 방문)",
      "우수학생 일본 큐슈(2013.01) 및 도쿄(2013.04) 디자인 연구소·명소 탐방",
      "TOEIC 865 / TOEIC Speaking 150 (Intermediate High)",
    ],
  },
];

export const EXHIBITION_AWARDS: ExhibitionRecord[] = [
  {
    year: "2019",
    title: "CES 2019 (LG Innotek) · Chinaplas 2019 (LG Chem)",
    venue: "Las Vegas, USA / Guangzhou, China",
    role: "Global Exhibition Graphic Design",
  },
  {
    year: "2018",
    title: "Electronica 2018 · Gstar 2018 · 사물인터넷박람회 (LG CNS)",
    venue: "Munich, Germany / Busan & Seoul",
    role: "Exhibition Graphic & UI Design",
  },
  {
    year: "2017—19",
    title: "LS전선 미국 쇼룸 · 현대중공업·두산·셀트리온 글로벌 전시 41건",
    venue: "Global Exhibitions",
    role: "Exhibition Graphic Designer",
  },
];

export const CAPABILITIES = [
  {
    category: "Product & UI·UX",
    items: [
      "Service Renewal & UX Architecture (IA)",
      "Figma Design System & Alias Tokens",
      "Responsive Web (PC/Mobile) & PG Flow",
      "Smart TV · VR · Robot UI Design",
    ],
  },
  {
    category: "Brand & Exhibition",
    items: [
      "Brand Identity, Logo & BI Application",
      "Global Exhibition Booth & Showroom Graphic",
      "Lookbook, Brand Book & Concept Direction",
      "3D Product & Transportation Modeling",
    ],
  },
  {
    category: "Tools & Collaboration",
    items: [
      "Figma, Adobe Creative Cloud",
      "WIX, Claude (AI-Assisted Workflow)",
      "Alias, KeyShot & 3D Mockup",
      "PM · Engineering Cross-Functional Spec",
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  // UI/UX Projects
  {
    slug: "happy4u",
    title: "행복포유 앱 리뉴얼",
    subtitle: "꾸준한 관심으로 삶의 온도를 높여주는 복지 서비스, 행복포유",
    category: "UI/UX",
    categoryLabel: "Product Design, Branding Design",
    tags: ["UI/UX", "Design System", "Branding", "App & Web"],
    year: "2026",
    client: "(주)이동의 즐거움",
    typeLabel: "Product Design, Branding Design",
    tools: "Figma, Adobe, Claude",
    role: "Product Design, Branding Design",
    deliverables: [
      "Brand Concept ('봄날의 햇살')",
      "Alias Token Design System",
      "User App & Back-office UI/UX",
    ],
    thumbImage: "/images/projects/happy4u-thumb.png",
    heroImage: "/images/happy4u/hero.png",
    splitVisualImage: "/images/happy4u/mockup-split.png",
    dualPhoneImage: "/images/happy4u/dual-phones.png",
    handMockupImage: "/images/happy4u/hand-mockup.png",
    darkShowcaseImage: "/images/happy4u/screens-dark.png",
    featured: true,
    summary:
      "'행복포유'는 복잡하고 멀게만 느껴졌던 공공·지자체 복지 제도를 사용자의 일상과 가장 가깝게 연결하는 맞춤형 복지 플랫폼입니다. 방대한 행정 정보와 까다로운 조건 속에서 사각지대에 놓이기 쉬운 사용자들이, 자신의 상황에 맞는 혜택을 쉽고 직관적으로 찾아 누릴 수 있도록 돕습니다. 우리는 단순한 정보 전달을 넘어, 디자인을 통해 따뜻한 온기를 더함으로써 모든 국민이 소외되지 않는 지속 가능한 복지 경험을 지향합니다.\n\n이러한 철학을 바탕으로 도출된 이번 리뉴얼의 디자인 콘셉트는 '봄날의 햇살'입니다. 겨울의 추위를 거두어내듯 사각지대에 놓인 이들에게 다가가는 따뜻한 온기를 시각화했습니다.\n\n이를 구현하기 위해 첫째, 심리적 안정감을 주는 파스텔톤의 다채로운 컬러 시스템으로 공공 서비스 특유의 차가운 인상을 지우고, 둘째, 지자체별로 상이한 정책 변화에 유연하게 대응할 수 있는 모듈화 기반의 확장성을 확보했습니다. 셋째, 시각적 긴장감을 낮추고 친근한 소통을 돕는 둥근 UI와 따뜻한 빛의 그리드를 적용하여, 앱을 마주하는 모든 순간이 포근한 위로가 되도록 설계했습니다.",
    keyConcepts: [
      {
        title: "파스텔톤\n컬러 시스템",
        description: "심리적 안정감을 주는 파스텔톤 컬러로 공공 서비스 특유의 차가운 인상 해소",
      },
      {
        title: "봄날의\n햇살 콘셉트",
        description: "겨울의 추위를 거두어내듯 사각지대에 놓인 이들에게 다가가는 따뜻한 온기 시각화",
        accent: true,
      },
      {
        title: "모듈화 기반\n확장성",
        description: "지자체별로 상이한 정책 변화에 유연하게 대응할 수 있는 모듈형 UI 구조",
      },
    ],
    colorTokens: [
      {
        group: "Brand Color",
        items: [
          { name: "primary (primary yellow/500)", hex: "#FFCB00" },
          { name: "sub (primary yellow/200)", hex: "#FFE580" },
          { name: "secondary (orange/500)", hex: "#FF8A00" },
          { name: "accent (vivid_orange/500)", hex: "#FF5C00" },
          { name: "primary-light01", hex: "#FFFAE5" },
          { name: "primary-light02", hex: "#FFFAE2" },
        ],
      },
      {
        group: "Brand / primary-alpha",
        items: [
          { name: "90 (opacity 90%)", hex: "#FFCB00E6" },
          { name: "80 (opacity 80%)", hex: "#FFCB00CC" },
          { name: "70 (opacity 70%)", hex: "#FFCB00B3" },
          { name: "60 (opacity 60%)", hex: "#FFCB0099" },
          { name: "50 (opacity 50%)", hex: "#FFCB0080" },
          { name: "40 (opacity 40%)", hex: "#FFCB0066" },
          { name: "30 (opacity 30%)", hex: "#FFCB004D" },
        ],
      },
    ],
    impactMetrics: [
      { value: "봄날의 햇살", label: "리뉴얼 핵심 디자인 콘셉트" },
      { value: "Alias Token", label: "지자체별 멀티 테마 확장 가능한 변수 체계" },
      { value: "Rounded Grid", label: "시각적 긴장감을 낮추고 친근한 소통을 돕는 UI" },
    ],
    sections: [
      {
        number: "01",
        title: "Design Concept — 봄날의 햇살",
        heading: "일상 속으로 먼저 다가가는 따뜻한 복지 알림 경험",
        body: "‘신혼 부부 내 집 마련 지원금 복지 신청 기간이 3일 남았어요!’, ‘출산 육아 지원비 신청이 내일 부터 시작이에요!’, ‘2026년 독거 노인 도시락 지원 사업 예산이 증가되었어요!’처럼 사용자의 생애주기와 상황에 맞춘 맞춤형 복지 알림을 따뜻한 카드 UI로 전달합니다.",
      },
      {
        number: "02",
        title: "Design System Architecture",
        heading: "변수를 통해서 지자체별 디자인 시스템 관리 (Alias Token _ Main)",
        body: "지자체마다 다른 브랜드 컬러와 정책 구성을 단일 코드베이스 위에서 유연하게 수용할 수 있도록 Primary / Sub / Secondary / Accent 및 Primary-Alpha(10%~90%) 스케일 기반의 시맨틱 토큰 아키텍처를 설계했습니다.",
      },
    ],
  },
  {
    slug: "finevo-web",
    title: "피네보 웹 디자인",
    subtitle: "Design Strategy & Concept — Finevo Financial Evolution",
    category: "UI/UX",
    categoryLabel: "Design Strategy & Concept",
    tags: ["UI/UX", "Web Design", "Fintech"],
    year: "2024",
    client: "Finevo (Financial Evolution)",
    typeLabel: "Web Design, Brand Identity, Responsive UI",
    tools: "Figma, Adobe Illustrator, Photoshop",
    role: "Web UI·UX & Brand Concept",
    keyConcepts: [
      {
        title: "PC · Mobile\n반응형 설계",
        description: "데스크톱과 모바일 뷰포트 모두에 최적화된 그리드 및 컴포넌트",
      },
      {
        title: "신뢰감 있는\n핀테크 아이덴티티",
        description: "블루 컬러 시스템과 육각형 심볼로 금융 기술의 견고함 표현",
        accent: true,
      },
      {
        title: "어플리케이션\n확장성",
        description: "웹, 앱 아이콘, 옥외 미디어까지 일관된 브랜드 시그니처 적용",
      },
    ],
    colorTokens: [
      {
        group: "Brand Blue Scale",
        items: [
          { name: "Finevo Blue", hex: "#2563EB" },
          { name: "Sky Accent", hex: "#60A5FA" },
          { name: "Deep Navy", hex: "#1E293B" },
          { name: "Pure White", hex: "#FFFFFF" },
        ],
      },
    ],
    deliverables: [
      "Corporate Web Experience",
      "Brand Visual Identity",
      "Responsive Layout System",
    ],
    thumbImage: "/images/finevo/hero-logo.png",
    heroImage: "/images/finevo/office-mockup-hd.png",
    figmaFullSections: [
      {
        src: "/images/finevo/responsive-1.png",
        width: 1410,
        height: 3112,
        alt: "Finevo Responsive Web & Mobile — Section 1",
        constrained: true,
      },
      {
        src: "/images/finevo/responsive-2.png",
        width: 1410,
        height: 3143,
        alt: "Finevo Responsive Web & Mobile — Section 2",
        constrained: true,
      },
      {
        src: "/images/finevo/responsive-3.png",
        width: 1410,
        height: 4136,
        alt: "Finevo Responsive Web & Mobile — Section 3",
        constrained: true,
      },
      {
        src: "/images/finevo/logo-var-1.png",
        width: 1920,
        height: 1189,
        alt: "Finevo Brand Identity Variation 1",
      },
      {
        src: "/images/finevo/logo-var-2.png",
        width: 1920,
        height: 1189,
        alt: "Finevo Brand Identity Variation 2",
      },
      {
        src: "/images/finevo/logo-var-3.png",
        width: 1920,
        height: 1088,
        alt: "Finevo Brand Identity Variation 3",
      },
      {
        src: "/images/finevo/logo-var-4.png",
        width: 1920,
        height: 1088,
        alt: "Finevo Brand Identity Variation 4",
      },
      {
        src: "/images/finevo/hoarding-hd.png",
        width: 1920,
        height: 1440,
        alt: "Finevo Outdoor Hoarding Mockup",
      },
    ],
    featured: true,
    summary:
      "금융 기술의 신뢰감과 혁신성을 명확한 타이포그래피와 직관적인 정보 구조로 풀어낸 Finevo(Financial Evolution) 웹 디자인 프로젝트입니다.",
    sections: [
      {
        number: "01",
        title: "Overview",
        heading: "복잡한 금융 솔루션을 명료하게 전달하는 웹 아키텍처",
        body: "방문자가 브랜드의 핵심 가치와 기술력을 첫 화면에서 즉시 이해할 수 있도록 시각적 위계와 여백을 정교하게 조율했습니다.",
      },
    ],
  },
  {
    slug: "mobius-app",
    title: "모든 탈 것의 연결, 모비우스 앱",
    subtitle: "Design Strategy & Concept — 통합 모빌리티 연결 경험",
    category: "UI/UX",
    categoryLabel: "Design Strategy & Concept",
    tags: ["UI/UX", "Mobility", "Mobile App"],
    year: "2024",
    client: "Mobius Mobility",
    role: "UI·UX Design & Strategy",
    deliverables: [
      "Mobile App UI/UX",
      "Mobility Flow Architecture",
      "Iconography & Motion",
    ],
    heroImage: "/images/projects/mobius-thumb.png",
    featured: false,
    summary:
      "다양한 이동 수단을 하나의 흐름으로 연결하는 모빌리티 플랫폼 ‘모비우스’의 앱 경험 설계 프로젝트입니다.",
    sections: [
      {
        number: "01",
        title: "Overview",
        heading: "끊김 없는 이동을 위한 심리스 내비게이션",
        body: "출발부터 도착까지 여러 교통수단을 전환할 때 발생하는 인지 부하를 최소화하고, 한눈에 경로와 상태를 파악할 수 있는 인터페이스를 설계했습니다.",
      },
    ],
  },
  {
    slug: "hihome-app",
    title: "내집 관리를 한큐에, Hi Home 앱",
    subtitle: "Design Strategy & Concept — 스마트 홈 라이프스타일 앱",
    category: "UI/UX",
    categoryLabel: "Design Strategy & Concept",
    tags: ["UI/UX", "Smart Home", "Mobile App"],
    year: "2023",
    client: "Hi,home",
    role: "UI·UX Designer",
    deliverables: ["App UX Flow", "Home Control UI", "Visual System"],
    heroImage: "/images/monolith-audio.jpg",
    featured: false,
    summary:
      "주거 공간과 일상을 더 편리하게 연결하는 스마트 홈 서비스 ‘Hi,home’ 모바일 앱 UI/UX 프로젝트입니다.",
    sections: [
      {
        number: "01",
        title: "Overview",
        heading: "생활 동선에 맞춘 직관적인 홈 컨트롤",
        body: "복잡한 기기 설정 대신 사용자의 하루 루틴에 맞춘 카드형 대시보드로 누구나 쉽게 공간을 제어할 수 있도록 구성했습니다.",
      },
    ],
  },

  // Exhibition Projects
  {
    slug: "lg-ise-2018",
    title: "LS 전자 _ 2018 ISE 네덜란드",
    subtitle: "Design Strategy & Concept — 글로벌 디스플레이 전시 공간 디자인",
    category: "Exhibition",
    categoryLabel: "Design Strategy & Concept",
    tags: ["Exhibition", "Spatial", "Global"],
    year: "2018",
    client: "LG Electronics",
    role: "Exhibition Space Designer",
    deliverables: [
      "Global Exhibition Booth Design",
      "Media Wall & Lighting Direction",
      "Visitor Circulation Plan",
    ],
    heroImage: "/images/projects/exhibition-doosan.png",
    featured: true,
    summary:
      "네덜란드 암스테르담에서 열린 세계 최대 상업용 디스플레이 전시회(ISE 2018)의 메인 전시 부스 공간 디자인 및 비주얼 연출 프로젝트입니다.",
    impactMetrics: [
      { value: "ISE 2018", label: "네덜란드 암스테르담 글로벌 전시" },
      { value: "Spatial", label: "대형 커브드 미디어 월 중심 동선 설계" },
    ],
    sections: [
      {
        number: "01",
        title: "Overview & Concept",
        heading: "디스플레이 기술이 공간의 몰입감으로 확장되는 순간",
        body: "전시장에 들어서는 관람객의 시선을 단번에 사로잡는 대형 미디어 월 구조와 빛의 반사를 고려한 공간 마감으로 압도적인 현장 경험을 구현했습니다.",
      },
    ],
  },
  {
    slug: "doosan-machine-greatness",
    title: "두산_MachineGreatness",
    subtitle: "Design Strategy & Concept — 브랜드 아이덴티티 기반 산업 전시 부스",
    category: "Exhibition",
    categoryLabel: "Design Strategy & Concept",
    tags: ["Exhibition", "Branding", "B2B"],
    year: "2019",
    client: "Doosan",
    role: "Exhibition & Brand Designer",
    deliverables: [
      "Exhibition Booth Architecture",
      "Brand Signage & Graphics",
      "VIP Lounge & Consultation Zone",
    ],
    heroImage: "/images/projects/exhibition-lgchem.png",
    featured: false,
    summary:
      "두산의 산업 기술력과 ‘MachineGreatness’ 캠페인 메시지를 명쾌한 구조물과 컬러 아이덴티티로 시각화한 전시 디자인입니다.",
    sections: [
      {
        number: "01",
        title: "Spatial Strategy",
        heading: "강렬한 브랜드 파사드와 효율적인 비즈니스 라운지",
        body: "원거리에서도 브랜드가 명확히 인지되는 상부 파사드 구조와 바이어 미팅을 위한 개방형 상담 존을 균형 있게 배치했습니다.",
      },
    ],
  },
  {
    slug: "lg-chem-exhibition",
    title: "LG Chem_",
    subtitle: "Design Strategy & Concept — 글로벌 전시 배너 및 공간 아이덴티티",
    category: "Exhibition",
    categoryLabel: "Design Strategy & Concept",
    tags: ["Exhibition", "Outdoor Graphic", "Identity"],
    year: "2019",
    client: "LG Chem",
    role: "Exhibition & Graphic Designer",
    deliverables: [
      "Venue Banner & Wayfinding",
      "Exhibition Graphic System",
    ],
    heroImage: "/images/projects/exhibition-hyundai.png",
    featured: false,
    summary:
      "국제 전시회장 진입 동선부터 부스 내부까지 일관된 브랜드 메시지를 전달한 LG화학 전시 그래픽 및 공간 프로젝트입니다.",
    sections: [
      {
        number: "01",
        title: "Overview",
        heading: "전시장 외부에서 내부로 이어지는 브랜드 경험",
        body: "대형 행잉 배너와 사이니지 시스템을 통해 관람객이 전시장에 도착하는 순간부터 브랜드의 핵심 슬로건을 자연스럽게 접하도록 설계했습니다.",
      },
    ],
  },
  {
    slug: "hyundai-green-energy",
    title: "현대 그린에너지 전시 디자인",
    subtitle: "Design Strategy & Concept — 친환경 에너지 솔루션 파빌리온",
    category: "Exhibition",
    categoryLabel: "Design Strategy & Concept",
    tags: ["Exhibition", "Green Energy", "Spatial"],
    year: "2019",
    client: "Hyundai Green Energy",
    role: "Spatial & Exhibition Designer",
    deliverables: [
      "Pavilion Structure Design",
      "Product Display & Info-graphic",
    ],
    heroImage: "/images/projects/exhibition-lscable.png",
    featured: false,
    summary:
      "친환경 에너지 기술의 미래지향적 이미지를 유선형 파빌리온 구조와 개방감 있는 화이트·블루 톤으로 풀어낸 전시 프로젝트입니다.",
    sections: [
      {
        number: "01",
        title: "Overview",
        heading: "유기적인 곡선 구조로 표현한 지속가능성",
        body: "개방형 동선과 친환경 소재감을 살린 마감재를 적용해 방문객이 쾌적하게 솔루션을 체험할 수 있는 공간을 구축했습니다.",
      },
    ],
  },
  {
    slug: "ls-cable-showroom",
    title: "LS 전선 미국, 폴란드 쇼룸 디자인",
    subtitle: "Design Strategy & Concept — 글로벌 법인 상설 쇼룸 공간 설계",
    category: "Exhibition",
    categoryLabel: "Design Strategy & Concept",
    tags: ["Exhibition", "Showroom", "Global"],
    year: "2020",
    client: "LS Cable & System",
    role: "Showroom Spatial Designer",
    deliverables: [
      "Showroom Interior & Lighting",
      "Global Network Map Graphic",
      "Product Showcase Wall",
    ],
    heroImage: "/images/projects/exhibition-lscable-real.png",
    featured: false,
    summary:
      "LS전선의 미국 및 폴란드 거점에 구축된 상설 쇼룸으로, 브랜드 히스토리와 글로벌 네트워크, 핵심 케이블 기술을 한눈에 조망할 수 있도록 설계했습니다.",
    sections: [
      {
        number: "01",
        title: "Overview",
        heading: "기술의 신뢰를 담아낸 미니멀 쇼룸",
        body: "간접 조명과 정갈한 인포그래픽 월을 결합해 글로벌 바이어들에게 회사의 역량과 비전을 직관적으로 전달하는 프라이빗 쇼룸을 완성했습니다.",
      },
    ],
  },

  // Project (기타 프로젝트 & 대학교)
  {
    slug: "42dot-ai-rebranding",
    title: "42dot_AI 리브랜딩",
    subtitle: "Design Strategy & Concept — 브랜드 전략 및 아이덴티티 리뉴얼",
    category: "Project",
    categoryLabel: "Design Strategy & Concept",
    tags: ["Project", "Branding", "AI"],
    year: "2024",
    client: "42dot",
    role: "Brand Strategy & Concept Designer",
    deliverables: [
      "Brand Strategy & Concept",
      "Visual Identity System",
      "Application Guidelines",
    ],
    heroImage: "/images/aether-os.jpg",
    featured: false,
    summary:
      "자율주행 및 모빌리티 AI 기업의 정체성을 보다 명료하고 미래지향적인 시각 언어로 재해석한 브랜드 리뉴얼 프로젝트입니다.",
    sections: [
      {
        number: "01",
        title: "Brand Concept",
        heading: "기술의 복잡함을 덜어낸 명쾌한 아이덴티티",
        body: "AI 기술이 일상의 이동 경험에 자연스럽게 스며드는 방향성을 중심으로 브랜드 내러티브와 그래픽 시스템을 정립했습니다.",
      },
    ],
  },
  {
    slug: "insomnia-club",
    title: "Insomnia Club",
    subtitle: "Design Strategy & Concept — 새벽 3시의 고독감을 치유하는 수면테크 라운지",
    category: "Project",
    categoryLabel: "Design Strategy & Concept",
    tags: ["Project", "Product", "Web App"],
    year: "2025",
    client: "Own Product",
    role: "Product & Art Direction",
    deliverables: ["Brand Philosophy", "UI·UX System", "Interactive Sound"],
    heroImage: "/images/insomnia-club.jpg",
    featured: false,
    summary:
      "잠들지 못하는 밤, 홀로 깨어있는 사람들의 외로움을 따뜻한 연결감으로 전환하는 심야 소셜 라운지 프로덕트입니다.",
    sections: [
      {
        number: "01",
        title: "Overview",
        heading: "잠을 강요하지 않는 다정한 심야 쉼터",
        body: "딥 트와일라잇 네이비(#081026)와 5대 수면 메이트 캐릭터 세계관을 결합해 새벽 시간대의 정서적 안도감을 설계했습니다.",
      },
    ],
  },
  {
    slug: "monolith-audio-graduation",
    title: "Monolith Audio (대학교 졸업작품)",
    subtitle: "Design Strategy & Concept — 아날로그 촉각을 되살린 오디오 시스템",
    category: "Project",
    categoryLabel: "Design Strategy & Concept",
    tags: ["대학교", "Product", "Interaction"],
    year: "2021",
    client: "University Studio",
    role: "Product & Interaction Design",
    deliverables: ["Hardware CMF Study", "Rotary Dial UI", "1:1 Mockup"],
    heroImage: "/images/monolith-audio.jpg",
    featured: false,
    summary:
      "스트리밍 시대에 사라져가는 음악 감상의 물리적 의식을 탐구한 대학교 스튜디오 프로젝트입니다.",
    sections: [
      {
        number: "01",
        title: "Background",
        heading: "손끝의 감각으로 듣는 음악",
        body: "아노다이징 알루미늄 로터리 다이얼과 월넛 우드 바디를 결합해 직관적이고 촉각적인 오디오 인터페이스를 구현했습니다.",
      },
    ],
  },
];
