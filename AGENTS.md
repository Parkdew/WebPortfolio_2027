# PARK YISEL Portfolio — Agent & Engineering Rules

본 프로젝트(`/Users/tashi/workspace/park-yisel-portfolio`)에서 코드를 작성하거나 수정할 때 아래 규칙을 반드시 준수합니다.

1. **디자인 시스템 준수**: 모든 컬러, 타이포그래피, 여백, 모션은 [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md)에 정의된 토큰과 원칙을 따릅니다.
2. **서체 원칙**: 기본 서체는 항상 `Pretendard Variable`을 1순위로 사용합니다.
3. **고화질 에셋 원칙**: 피그마에서 가져온 상세 페이지 쇼케이스 이미지(`figmaFullSections` 등)는 `public/images/`에 로컬 저장한 뒤 `unoptimized` 속성으로 원본 해상도 손실 없이 렌더링합니다. 임시 피그마 URL을 코드에 남기지 않습니다.
4. **상세 페이지 여백 원칙**: 케이스 스터디 상세 페이지(`/works/[slug]`) 본문에는 양쪽/가로 구분선(`border`, `divide-y`)을 넣지 않고 여백으로 구분합니다.
5. **Next.js 16 Cache Components 규칙**: `params` 및 `searchParams`를 읽는 컴포넌트는 반드시 `<Suspense>` 경계 내부에 배치하고, 작업 완료 후 `npm run build`로 정적 페이지 생성 및 타입 오류 없음을 검증합니다.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
