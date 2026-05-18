# TokePet 랜딩 페이지 — Design Spec

**Date:** 2026-05-18
**Location:** `sites/tokepet/`
**Stack:** Next.js 14 (App Router) · TypeScript · Tailwind 3.4 · Framer Motion 11 · Radix UI

---

## 1. 제품 개요

**TokePet**은 Claude Code, Gemini CLI, Codex 같은 AI 개발 도구의 토큰 사용량을 수집하고, 그 사용량을 먹이/경험치로 변환해 사용자의 데스크탑 펫을 성장시키는 macOS/Windows 데스크탑 앱.

이 spec은 제품 자체가 아닌 **랜딩 페이지**의 디자인을 정의한다.

## 2. 목표 및 성공 기준

- 단일 페이지 마케팅 사이트로 다운로드 유도 및 제품 가치 전달
- 개발자 청중 타겟 (다크 테크 톤, CLI/터미널 감성)
- Lighthouse 성능 90+, Accessibility 95+
- 모바일 우선, 320px ~ 1920px 반응형
- 빌드 시간 ≤ 30s, FCP < 1.5s, LCP < 2.5s

## 3. 아키텍처

### 디렉토리 구조

```
sites/tokepet/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── globals.css
│   └── opengraph-image.tsx
├── components/
│   ├── nav/StickyNav.tsx
│   ├── hero/Hero.tsx
│   ├── hero/PetCanvas.tsx
│   ├── features/FeatureGrid.tsx
│   ├── social/LogoStrip.tsx
│   ├── pricing/PricingTable.tsx
│   ├── faq/FAQ.tsx
│   ├── footer/Footer.tsx
│   └── ui/ (button, badge, accordion 등 21st.dev 베이스)
├── lib/
│   ├── motion.ts (FM variants 공유)
│   └── utils.ts (cn 헬퍼)
├── public/
│   ├── logos/
│   └── og.png
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── postcss.config.js
└── next.config.mjs
```

### 스택 결정

- **Next.js 14.2 App Router** — 요구사항. RSC + 정적 마크업으로 LCP 보호.
- **Tailwind 3.4** — 토큰을 CSS 변수로 정의하고 Tailwind에 매핑.
- **Framer Motion 11** — 모든 reveal/hover. 단, 성능을 위해 below-the-fold 섹션은 `dynamic` import.
- **Radix UI** — Accordion (FAQ), 접근성 보장.
- **lucide-react** — 아이콘. 트리 셰이크.
- **`next/font`** — Geist Sans + Geist Mono self-host.

### 성능 가드레일

- Hero above-the-fold: 정적 SSR 마크업. Framer Motion은 mount 후 enhance.
- Below-the-fold (Features, Pricing, FAQ, Footer): `dynamic(() => import(...))` + `whileInView` once.
- 모든 motion variants는 `viewport={{ once: true, margin: '-10%' }}`.
- `useReducedMotion()` 존중.
- 이미지: `next/image` AVIF/WebP, blur placeholder.
- 폰트: `next/font` self-host, `display: 'swap'`, preload hero에서 쓰는 weight만.

## 4. 디자인 토큰

### 컬러 (`globals.css` CSS 변수 + Tailwind 매핑)

```
--bg:            #0A0A0B
--bg-elev:       #111114
--bg-elev-2:     #18181C
--border:        #26262C
--border-bright: #3A3A44
--fg:            #F4F4F5
--fg-muted:      #A1A1AA
--fg-dim:        #71717A
--accent:        #A3E635       (라임 그린 — CTA, 강조)
--accent-glow:   rgba(163, 230, 53, 0.35)
--accent-soft:   #1F2A0E       (배지 배경용 다크 틴트)
--danger:        #F87171
```

### 타이포그래피

- `font-sans`: Geist Sans
- `font-mono`: Geist Mono (숫자, 라벨, CLI 텍스처)
- Hero 헤드라인: `clamp(40px, 7vw, 84px)`, `tracking-tight`, `font-medium`
- Body: `text-base leading-relaxed text-fg-muted`

### 스페이싱 & 레이아웃

- 컨테이너: `max-w-6xl mx-auto px-6 lg:px-8`
- 섹션 패딩: `py-24 lg:py-32`
- 카드: `rounded-2xl border border-border`

### 모션 (`lib/motion.ts`)

- `fadeUp`: y: 24 → 0, opacity 0 → 1, duration 0.6, ease `[0.22, 1, 0.36, 1]`
- `stagger`: `delayChildren: 0.1, staggerChildren: 0.08`
- 호버: scale 1.02, glow box-shadow 트랜지션
- 모든 reveal trigger: `whileInView` + `viewport={{ once: true, margin: '-10%' }}`

### 시그니처 디테일

- 라임 글로우 (`box-shadow: 0 0 80px var(--accent-glow)`) — CTA, 펫 캔버스
- SVG noise overlay 5% opacity (body)
- Hero 배경 dotted grid (`radial-gradient`)
- 섹션 헤더에 모노 라벨 (`[ FEATURES ]` 스타일)

## 5. 섹션 명세

### Sticky Navbar
- 좌: 라임 점 + `TokePet` 워드마크 (모노)
- 중: `Features` / `Pricing` / `FAQ` (앵커)
- 우: `Download` 라임 솔리드 버튼
- 스크롤 0~40px: 투명. 40px+: `bg-bg/70 backdrop-blur-xl border-b border-border`
- 모바일: 햄버거 → 풀스크린 시트

### Hero
- Eyebrow (모노): `[ DESKTOP PET • macOS / WINDOWS ]`
- Headline: **"AI가 토큰을 쓸 때마다, 펫이 자란다."**
- Sub: "Claude Code, Gemini CLI, Codex의 토큰 사용량을 먹이로 변환해 데스크탑 펫을 키우세요. 코딩할수록 귀여워집니다."
- 1차 CTA: `Download for macOS` (OS 감지로 라벨 스왑)
- 2차: `▶ See it in action` (모달 데모 — phase 2)
- 시각: CRT 모니터 프레임 안 펫 캔버스 + 떠다니는 토큰 카운터 칩 `+1,284 tokens`
- 백그라운드: dotted grid + 좌상단 라임 라디얼 글로우
- 애니: 헤드라인 단어별 stagger fadeUp, 펫 캔버스 `y: [0, -8, 0]` 4s loop

### Social Proof (Logo Strip)
- 모노 라벨: `[ WORKS WITH ]`
- 5개 로고 그레이스케일: **Claude Code · Gemini CLI · Codex · Cursor · Aider**
- 호버시 라임 틴트
- 하단 한 줄: `소중한 토큰, 헛되이 보내지 마세요. 곧 출시.`

### Features (3개 카드)
1. **자동 토큰 트래킹** — "백그라운드에서 CLI 로그를 감지해 사용량을 자동 수집. 설정 0초." (아이콘: Activity)
2. **펫 성장 시스템** — "토큰 = 경험치. 100k 토큰마다 진화. 30+ 단계, 레어 스킨 언락." (아이콘: Sparkles)
3. **데일리 통계** — "어떤 모델에 얼마 썼는지 한눈에. 일/주/월 리포트 + 비용 추정." (아이콘: BarChart3)
- 카드: `bg-bg-elev border border-border rounded-2xl p-8`
- 호버: 라임 보더 + lift
- 진입 stagger 0.08s

### Pricing (2단)
- 라벨: `[ PRICING ]` + 헤드라인 "심플한 가격."
- **Free** — `$0` · "취미 개발자 / 가볍게 시작하기 좋은"
  - 펫 1마리 / 기본 진화 트리 / 기본 통계 / macOS·Windows
- **Pro** — `$4.99/mo` · 라임 보더 + `Popular` 배지
  - 펫 무제한 / 레어 스킨 & 아이템 / 멀티 펫 룸 / 클라우드 동기화 / 우선 지원
  - CTA: `Start Pro` (라임 솔리드)
- 캡션: "언제든 취소. 연 결제 시 2개월 무료."

### FAQ (Radix Accordion)
좌측 헤딩 + 우측 아코디언 (lg+ 2컬럼)
1. TokePet은 정확히 어떤 토큰을 트래킹하나요?
2. 내 API 키나 프롬프트가 어디로 전송되나요? (답: 100% 로컬, 클라우드 동기화는 옵션)
3. 어떤 AI 도구를 지원하나요?
4. macOS와 Windows 모두에서 동작하나요?
5. 오프라인에서도 펫이 자라나요?
6. Pro로 업그레이드하면 기존 펫은 어떻게 되나요?
7. 환불 정책은요?

### Footer
- 4컬럼: Product / Company / Legal / Social
- 하단: 라임 점 로고 + `© 2026 TokePet. Built with ☕ and tokens.`
- 모노 텍스처: `v0.1.0 · build a3f9c2`

## 6. 반응형

- 320px: 단일 컬럼, 햄버거 nav, hero pet canvas 하단 배치
- 768px: 2컬럼 features, 2컬럼 footer
- 1024px: 3컬럼 features, hero 좌우 split, footer 4컬럼
- 1280px+: max-width 6xl 유지

## 7. 접근성

- 모든 인터랙티브 요소 focus-visible 라임 outline
- Radix Accordion 키보드 네비
- `prefers-reduced-motion` → motion off
- 컬러 대비: fg-muted (#A1A1AA) on #0A0A0B = AA pass
- Skip-to-content 링크

## 8. 메타 / SEO

- title: `TokePet — AI가 토큰을 쓸 때마다, 펫이 자란다`
- description: 서브헤드 그대로
- OG 이미지: `app/opengraph-image.tsx` 자동 생성, 다크 BG + 라임 글로우 + 헤드라인
- favicon: 라임 점 (16/32/180)
- robots.txt, sitemap.xml

## 9. 구현 범위 (Phase 1)

**Phase 1 (이 spec)**:
- 위 모든 섹션 정적 마크업 + 모션
- OS 감지 다운로드 버튼 (링크는 `#` placeholder)
- 메타데이터, OG 이미지, favicon
- Lighthouse 90+ 검증

**Phase 2 (out of scope)**:
- 실제 다운로드 링크 (`.dmg`/`.exe`)
- 데모 비디오 모달
- waitlist 백엔드 연결
- 다국어 (현재 한국어/영어 혼용 카피)

## 10. 의존성

```json
{
  "dependencies": {
    "next": "14.2.x",
    "react": "18.3.x",
    "react-dom": "18.3.x",
    "framer-motion": "^11",
    "@radix-ui/react-accordion": "^1.2",
    "lucide-react": "^0.400",
    "clsx": "^2.1",
    "tailwind-merge": "^2.3"
  },
  "devDependencies": {
    "typescript": "^5.5",
    "tailwindcss": "^3.4",
    "postcss": "^8.4",
    "autoprefixer": "^10.4",
    "@types/react": "^18",
    "@types/node": "^20"
  }
}
```
