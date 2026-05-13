# activetheory.net 클론 — 설계 문서

- 작성일: 2026-05-13
- 작업자: hyungrae0907
- 대상 사이트: https://activetheory.net (v6 빌드, cache key `1778129964370`)
- 목적: 학습용 클론 — 실제 사이트가 사용하는 기술 스택을 그대로 따라가며 인트로/히어로/프로젝트 그리드의 주요 인터랙션을 직접 구현한다.

## 1. 배경

activetheory.net 의 메인 번들(`app.1778129964370.js`, 약 1.8MB)을 분석한 결과 다음의 자체 엔진/모듈이 식별됐다.

- 3D 엔진: `Hydra`, `Base3D`, `Mesh`, `BoxGeometry`, `PerspectiveCamera`, `ShaderMaterial` 등 — Three.js 와 동일 네이밍의 사내 fork
- GPGPU 파티클: `Antimatter`, `AntimatterFBO`, `AntimatterPass`, `AntimatterSpawn`, `LogoParticle`, `ParticleDistributor`
- 유체 시뮬레이션: `Fluid`, `FluidFBO`, `FluidScene`, `MouseFluid`
- GL 기반 UI: `GLUI`, `GLUIStage`, `GLUIText`, `GLUIBatchText`, `GLUIElement`
- 포스트 프로세싱: `FXAA`, `HydraBloom`, `HydraLensStreak`, `BlitPass`
- 스크롤: `FXScroll`, `FXScrollUI`
- 라우팅/상태: `PushState`, `AppState`, `AppStore`, `DerivedState`
- 트윈: `MathTween`, `FrameTween`, `Interpolation`
- 로더: `AssetLoader`, `GLTFLoader`, `LoaderGLUI`, `LoaderView`
- 오디오: `Audio3D*`, `Audio3DResonance` — 본 클론 범위에서는 제외

HTML 본문은 거의 비어있고 `#Stage` 캔버스 하나에 모든 것이 WebGL 로 렌더된다. 빌드 산출물은 단일 `app.[cache].js` 와 `assets/data/uil.[cache].json`(UI Layout) 의 형태.

## 2. 범위

본 클론에서 **포함**하는 것:

1. 로딩 인트로 — 점들이 모여 로고/타이포를 만드는 GPGPU 파티클 시퀀스
2. 히어로 섹션 — 마우스 인터랙션 기반 2D 유체 시뮬레이션 (Stable Fluids)
3. 프로젝트 그리드 — 스크롤 시 카드들이 displacement 와 함께 등장하는 GL 텍스트/이미지 레이아웃
4. 단일 렌더 루프 / 단일 풀스크린 캔버스 (사이트와 동일 구조)
5. 포스트 프로세싱 체인 — FXAA → Bloom → Lens Streak

본 클론에서 **제외**하는 것:

- 3D 오디오 (`Audio3DResonance`)
- AR 기능 (`ARRenderer`, `ARCamera`)
- CMS 연동 (`CMSData`, `Bridge`) — 프로젝트 데이터는 정적 JSON 으로 하드코딩
- About / Chat / Assistant 페이지

## 3. 모노레포 구조 (P-in-P)

기존 루트의 단일 TypeScript 셋업을 npm workspaces 기반 P-in-P 로 재구성한다. 이번 작업으로 만들어지는 첫 하위 프로젝트는 `projects/activetheory`.

```
web-lab/
├── package.json              # workspaces 선언
├── tsconfig.base.json        # 공통 컴파일러 옵션
├── projects/
│   └── activetheory/
│       ├── package.json
│       ├── index.html
│       ├── vite.config.ts
│       ├── tsconfig.json
│       ├── public/
│       │   ├── fonts/
│       │   └── textures/
│       └── src/
│           ├── main.ts
│           ├── app/        App.ts, State.ts, Router.ts, Stage.ts
│           ├── core/       RenderManager.ts, AssetLoader.ts, Tween.ts, Smoothed.ts, Input.ts
│           ├── postfx/     Composer.ts, FXAAPass.ts, BloomPass.ts, LensStreakPass.ts
│           ├── particles/  GPGPU.ts, ParticleSystem.ts, shaders/*.glsl
│           ├── fluid/      FluidSim.ts, MouseFluid.ts, shaders/*.glsl
│           ├── glui/       GLUIStage.ts, GLUIText.ts, GLUIElement.ts
│           ├── scenes/     LoaderScene.ts, HeroScene.ts, ProjectGridScene.ts
│           └── shaders/lib/  noise.glsl, hsv.glsl, sdf.glsl
└── docs/superpowers/specs/2026-05-13-activetheory-clone-design.md
```

기존 `src/index.ts`, `tsconfig.json`, `package.json` 은 루트 워크스페이스 셋업으로 옮기거나 정리한다.

## 4. 의존성

원본 사이트가 사용하는 것과 1:1 로 대응되는 최소 집합만 사용한다.

| 패키지 | 역할 |
|---|---|
| `three` | Hydra 의 기반. 원본과 동일 |
| `typescript` | 타입 |
| `vite` | dev 서버, 번들러 — 단일 `app.[hash].js` 산출에 가까운 결과 |
| `vite-plugin-glsl` | `.glsl` import |
| `troika-three-text` | MSDF 텍스트 (`GLUIText` 대응) |

GSAP, Lenis, postprocessing(npm), React, Vue 등은 원본이 쓰지 않으므로 사용하지 않는다. tween/scroll/state/router 는 모두 직접 작성.

## 5. 아키텍처

### 5.1 단일 렌더 루프

```
App.start()
  └─ RAF →  Input.update()         마우스, 스크롤, 키보드 상태 갱신
            State.tick()           트윈, smoothed 값 진행
            currentScene.update()  씬별 시뮬레이션 (fluid, particles)
            Composer.render()      offscreen → FXAA → Bloom → Streak → screen
```

`#Stage` 캔버스는 하나. `Scene` 객체가 교체될 뿐 렌더러/컴포저는 살아있다.

### 5.2 씬 상태 머신

```
boot → loader (LoaderScene) → hero (HeroScene)
                                   ↕ scroll
                              project-grid (ProjectGridScene)
                                   ↑ click
                              project-detail (out of scope, 빈 스텁만)
```

전환은 `State.set('scene', 'hero')` 형태. 씬 객체는 `enter()` / `exit()` / `update(dt)` 를 가지며 페이드 트윈은 공용 `Tween` 으로 처리.

### 5.3 GPGPU 파티클 (Antimatter 대응)

ping-pong RGBA float 텍스처 2장 (position / velocity). 각 프레임 fragment shader 로 위치·속도를 갱신한 뒤, instanced point cloud 로 렌더링.

- `LogoScene` 단계에서 타깃 위치를 SDF 로고에서 샘플링 → curl noise + spring force 로 수렴
- `HeroScene` 단계에서는 fluid 시뮬레이션의 velocity 텍스처를 advect 입력으로 사용

### 5.4 유체 시뮬레이션 (Fluid 대응)

Jos Stam 의 Stable Fluids 알고리즘을 GLSL 로 직접 작성:

1. advection — velocity 텍스처로 자기 자신을 이류
2. mouse force — `MouseFluid` 가 마우스 delta 를 외력으로 주입
3. divergence → Jacobi pressure solve (20~30 iter)
4. gradient subtract → projection
5. 결과 velocity 를 dye/particle advection 에 재사용

### 5.5 GLUI (GL 기반 UI)

DOM 대신 GL 평면 위에 텍스트/이미지 카드를 그린다.

- `troika-three-text` 로 MSDF 텍스트 — 임의 크기 확대에도 선명
- 카드 메쉬는 인스턴싱된 `PlaneGeometry`, 텍스처 아틀라스에서 UV 잘라 사용
- 히트 테스트는 ray pick (`RayManager` 대응)

### 5.6 포스트 프로세싱 체인

`EffectComposer` 를 직접 구성하지 않고 손으로 작성:

1. main scene → `RenderTarget A`
2. FXAA pass → `RenderTarget B`
3. bright pass + blur (separable Gaussian, 2 mips) → bloom 합성
4. lens streak (anamorphic streak, horizontal 1D blur with chromatic offset)
5. 최종 blit → default framebuffer

### 5.7 스크롤 (FXScroll 대응)

native scroll 을 가로채지 않고 `wheel` / touch delta 를 RAF 안에서 lerp 한 가상 스크롤 값으로 사용. ProjectGridScene 의 카메라/카드 오프셋이 이 값에 매핑.

## 6. 데이터 흐름

```
Input (mouse, wheel, touch)
   │
   ├── MouseFluid  ──► FluidSim.velocity  ──┐
   │                                          │
   ├── Smoothed scroll  ──► ProjectGrid 카메라 │
   │                                          │
   └── State (scene, t)  ──► Scenes ──► Composer ──► Stage canvas
                                          ▲
                          AssetLoader ────┘
```

State 는 단순한 `Map<string, any>` + subscribe 패턴. 라우터(`PushState` 대응)는 `popstate` 와 `history.pushState` 만 감싼다.

## 7. 에러 / 폴백 처리

- WebGL2 미지원 → `unsupported.html` 로 리다이렉트 (원본 동일 패턴)
- `OES_texture_float_linear` 미지원 → 유체/파티클 정밀도 fallback (float → half-float, linear → nearest)
- 텍스처 로드 실패 → 1×1 회색 텍스처로 폴백, 콘솔 경고
- prefers-reduced-motion → 인트로 파티클 시퀀스를 짧은 페이드로 대체

## 8. 테스트 전략

학습 목적 클론이므로 e2e 풀스택 테스트는 두지 않는다. 대신:

- **smoke**: 각 씬을 1초씩 띄우고 콘솔 에러 / WebGL context lost 가 없는지 확인하는 vitest + playwright 스크립트 1개
- **unit**: `Tween`, `Smoothed`, `State` 등 순수 로직만 vitest 로 테스트
- **수동 verification**: 인트로 → 히어로 → 그리드 흐름을 Chrome 에서 직접 확인 (verification-before-completion 스킬 적용)

## 9. 마일스톤

1. 모노레포 셋업 (workspaces, tsconfig.base, projects/activetheory 스캐폴드)
2. core (RenderManager, Tween, Smoothed, Input, AssetLoader) + main RAF
3. postfx 체인 (FXAA / Bloom / LensStreak)
4. particles GPGPU + LoaderScene
5. fluid sim + HeroScene
6. glui + ProjectGridScene + 가상 스크롤
7. router / state 연결, smoke 테스트, 수동 검증

각 마일스톤은 그 자체로 `npm run dev` 로 확인 가능한 시각적 산출물을 가진다.

## 10. 비목표 (Non-goals)

- 픽셀 퍼펙트 재현 — 폰트, 색상, 카피, 프로젝트 사진은 원본을 그대로 가져오지 않는다 (저작권 회피, 학습 목적 명시)
- CMS 연동 / 다국어 / 분석 (GA)
- AR / 오디오 / Chat
- 모바일 터치 인터랙션 풀세트 — 최소 동작만 보장
