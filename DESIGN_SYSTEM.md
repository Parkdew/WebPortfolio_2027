# PARK YISEL Portfolio — Design System

## 1. Design Philosophy
- **Editorial Minimalism**: 불필요한 장식, 과도한 그림자, 섹션 간 구분선을 배제하고 **여백(Whitespace), 타이포그래피 위계, 고해상도 비주얼**만으로 서사를 전달합니다.
- **Reference Synthesis**:
  - **SAM SEOUL / Design Samsung**: 2단 상단 내비게이션, 오프화이트 스튜디오 캔버스, 3열 직각 그리드 아카이브
  - **Designfever**: 풀블리드 키비주얼 히어로, 좌측 메타데이터 + 우측 내러티브, 섹션별 스토리텔링 케이스 스터디

---

## 2. Color Tokens
| Token | Hex | Usage |
| :--- | :--- | :--- |
| `--background` | `#f7f7f7` | 아카이브(`/works`), 홈(`/`) 스튜디오 캔버스 배경 |
| `--surface` | `#ffffff` | 상세 페이지(`/works/[slug]`), 푸터, 드로어 배경 |
| `--foreground` | `#111111` | 메인 타이포그래피, 활성 탭, 스크롤 프로그레스 바, Next Project 밴드 |
| `--muted` | `#6e6e73` | 서브 헤딩, 캡션, 메타데이터 라벨 |
| `--muted-light` | `#9ca3af` | 비활성 내비게이션 아이템 |
| `--border` | `#e5e5e7` | 헤더·푸터 경계선 (상세 페이지 본문 내 구분선 사용 금지) |

---

## 3. Typography
- **Primary Font**: `Pretendard Variable` (한글·영문·숫자 통합 1순위 서체)
- **Fallback**: `Plus Jakarta Sans`, `-apple-system`, `BlinkMacSystemFont`, `sans-serif`
- **Scale & Tracking**:
  - **Page Title**: `36px ~ 48px`, `font-weight: 700`, `letter-spacing: -0.03em`
  - **Section Heading**: `24px ~ 32px`, `font-weight: 700`, `letter-spacing: -0.02em`
  - **Card Title**: `15px ~ 16px`, `font-weight: 700`, `letter-spacing: -0.01em`
  - **Body Copy**: `14px ~ 16px`, `line-height: 1.75 ~ 1.85`
  - **Meta Label**: `11px`, `uppercase`, `letter-spacing: 0.12em ~ 0.16em`

---

## 4. Layout & Grid Rules
- **Container Max Width**: `1440px` (`mx-auto max-w-[1440px]`)
- **Horizontal Padding**: `px-6` (Mobile) / `sm:px-10` (Tablet) / `lg:px-14` (Desktop)
- **Archive Grid**: 3열 직각 카드 (`grid-cols-1 sm:grid-cols-2 lg:grid-cols-3`, `aspect-[16/10]`, `rounded-none`)
- **No Divider Lines in Case Studies**: 상세 페이지 본문 섹션 사이는 보더 라인 대신 충분한 수직 여백(`py-16 sm:py-24`)으로 호흡을 만듭니다.

---

## 5. Motion & Interaction System
- **Scroll Progress Bar**: 최상단 `2.5px` 고정 바(`scaleX` GPU 가속)로 페이지 전체 스크롤 진행도 시각화
- **Sticky Expanding Hero**: 스크롤 초기에는 중앙 라운드 사각형(`50~52vw`, `radius: 20px`)으로 시작해, 스크롤이 진행되는 동안 뷰포트에 고정(`sticky`)된 채 `100vw × 100%`(`radius: 0px`) 풀블리드로 확장된 뒤 본문으로 전환
- **Reveal on Scroll**: `IntersectionObserver` 기반 `opacity` + `translateY` 트랜지션 (`cubic-bezier(0.22, 1, 0.36, 1)`)
- **Hover Micro-Interactions**:
  - 카드 썸네일: `scale-[1.05]` 확대 + 딤 오버레이 + 우측 하단 `View Case ↗` 배지
  - 3원형 콘셉트 다이어그램: `-translate-y-2` + `scale-[1.04]` + 소프트 섀도우
