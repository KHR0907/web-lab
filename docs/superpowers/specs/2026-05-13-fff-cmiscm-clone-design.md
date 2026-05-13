# fff.cmiscm.com 인터랙션 클론 — 학습용 설계 문서

날짜: 2026-05-13
대상: web-lab 모노 디렉터리 내 `sites/fff-cmiscm/`
목적: **학습용 클론 코딩**. 원본의 시그니처 인터랙션(마우스를 따라 움직이는 파리떼/벌레떼)을 Canvas 2D + TypeScript 로 직접 구현하면서 게임 루프, 벡터 수학, 행동 기반 애니메이션, 캔버스 렌더링을 익힌다.

---

## 1. 프로젝트 구조 (web-lab 전체)

```
web-lab/
├── sites/
│   └── fff-cmiscm/            # 첫 번째 사이트 클론. 각 사이트는 독립 프로젝트.
│       ├── package.json
│       ├── vite.config.ts
│       ├── tsconfig.json
│       ├── index.html
│       ├── README.md          # 학습 포인트 정리
│       └── src/
│           ├── main.ts        # 부트스트랩 (캔버스 마운트, 루프 시작)
│           ├── stage.ts       # 캔버스/리사이즈/DPR 관리
│           ├── pointer.ts     # 마우스/터치 위치 추적
│           ├── vec2.ts        # 2D 벡터 헬퍼 (학습용으로 직접 구현)
│           ├── fly.ts         # 파리 한 마리의 상태/행동
│           ├── swarm.ts       # 파리떼(여러 마리) 관리
│           └── styles.css
└── docs/superpowers/specs/...
```

이후 다른 사이트를 클론할 때마다 `sites/<사이트명>/` 을 새로 만든다.

---

## 2. 클론 대상 인터랙션 (스코프)

원본 사이트는 메인 페이지에 **수많은 파리/벌레가 화면을 날아다니다가 마우스 커서에 반응**(쫓아오거나 흩어짐)하는 게 시그니처다. 이 한 가지만 정확하게 따라 만든다. 학습용이므로 다음은 **명시적으로 스코프 밖**:

- 사운드/음악
- 라우팅(#!/main 등), 다른 페이지
- 로딩 인트로 시퀀스
- WebGL/Three.js (원본은 더 복잡한 렌더링을 쓰지만 학습 우선순위 낮음)
- 실제 파리 사진/스프라이트 — 검은 타원 + 날개 깜빡임으로 추상화

대신 다음 행동은 반드시 구현:

1. **wander**: 마우스가 멀 때 각 파리는 부드럽게 무작위 방향으로 떠다닌다.
2. **seek**: 마우스가 일정 반경 안에 들어오면 마우스를 향해 가속한다.
3. **flee** (옵션, 토글): 마우스 클릭 시 마우스에서 도망간다.
4. **속도 제한 / 회전 보간**: 급격하지 않게 자연스럽게 방향 전환.
5. **화면 경계 wrap-around**: 화면 끝으로 나가면 반대편에서 등장.
6. **DPR / 리사이즈 대응**: 레티나에서 깔끔, 창 크기 변경 시 재계산.

---

## 3. 아키텍처

### 3.1 모듈 책임

| 모듈 | 책임 | 의존 |
|---|---|---|
| `vec2.ts` | 2D 벡터 연산 (add/sub/scale/normalize/limit/distance). 순수 함수. | 없음 |
| `stage.ts` | `<canvas>` 생성, 리사이즈 + DPR 처리, 2d context 제공 | 없음 |
| `pointer.ts` | window 의 mousemove/touchmove 를 듣고 현재 포인터 위치(`Vec2 | null`) 노출 | `vec2` |
| `fly.ts` | 단일 파리: `position`, `velocity`, `update(dt, ctx)`, `draw(ctx2d)` | `vec2`, `pointer`, `stage` |
| `swarm.ts` | 파리 N마리 생성/업데이트/렌더 일괄 호출 | `fly` |
| `main.ts` | DOM 마운트, requestAnimationFrame 루프, dt 계산, swarm 초기화 | 위 전체 |

### 3.2 데이터 흐름

```
브라우저 이벤트(mousemove) ──▶ pointer.ts (현재 위치 저장)
                                    │
       requestAnimationFrame ──▶ main.ts (dt 계산)
                                    │
                                    ▼
                              swarm.update(dt) ──▶ 각 fly.update(dt)
                                                         │
                                                         ├─ pointer 위치 조회
                                                         ├─ wander / seek / flee 결정
                                                         ├─ velocity 누적 + 속도 제한
                                                         └─ position += velocity * dt
                                    ▼
                              swarm.draw(ctx) ──▶ 각 fly.draw(ctx)
```

### 3.3 게임 루프 (main.ts 의사코드)

```ts
let last = performance.now()
function frame(now: number) {
  const dt = Math.min((now - last) / 1000, 0.05) // 큰 점프 방지
  last = now
  stage.clear()
  swarm.update(dt)
  swarm.draw(stage.ctx)
  requestAnimationFrame(frame)
}
requestAnimationFrame(frame)
```

`dt` 기반 업데이트를 쓰는 이유: 모니터 주사율(60Hz/120Hz)에 무관하게 같은 속도로 움직이게 하는 게 게임 루프의 기본기. (학습 포인트)

### 3.4 파리 1마리 행동 알고리즘 (fly.ts 의사코드)

```ts
update(dt, pointer):
  desired = wander()                          // 매 프레임 살짝 회전하는 목표 속도
  if pointer != null:
    d = distance(self.position, pointer)
    if d < SEEK_RADIUS:
      desired = (pointer - self.position).normalized() * MAX_SPEED
    if isClicking and d < FLEE_RADIUS:
      desired = (self.position - pointer).normalized() * MAX_SPEED

  steering = (desired - self.velocity).limit(MAX_FORCE)
  self.velocity = (self.velocity + steering * dt).limit(MAX_SPEED)
  self.position += self.velocity * dt
  wrapAround(self.position, stageWidth, stageHeight)
```

이건 Craig Reynolds 의 *steering behaviors* 의 가장 단순한 형태. 학습용으로 딱이다.

### 3.5 렌더링 (fly.draw)

```ts
draw(ctx):
  ctx.save()
  ctx.translate(self.position.x, self.position.y)
  ctx.rotate(atan2(velocity.y, velocity.x))
  // 몸통: 검은 타원
  ctx.fillStyle = '#111'
  ctx.beginPath(); ctx.ellipse(0,0, 4, 2, 0, 0, PI*2); ctx.fill()
  // 날개: 반투명 흰 타원 2개, 시간에 따라 sin 으로 깜빡
  const wing = 0.5 + 0.5 * sin(time * 30)
  ctx.fillStyle = `rgba(200,200,255,${0.3*wing})`
  ctx.beginPath(); ctx.ellipse(-1, -3, 3, 1.5, -0.4, 0, PI*2); ctx.fill()
  ctx.beginPath(); ctx.ellipse(-1,  3, 3, 1.5,  0.4, 0, PI*2); ctx.fill()
  ctx.restore()
```

---

## 4. 파라미터 (튜닝 표)

| 상수 | 값(초안) | 의미 |
|---|---|---|
| `FLY_COUNT` | 120 | 파리 마리수 |
| `MAX_SPEED` | 140 px/s | 최대 속도 |
| `MAX_FORCE` | 380 px/s² | 한 프레임에 가할 수 있는 가속도 한계 |
| `SEEK_RADIUS` | 220 px | 마우스 추적 반경 |
| `FLEE_RADIUS` | 160 px | 클릭 시 도망 반경 |
| `WANDER_JITTER` | 4 rad/s | wander 방향 변화 강도 |

값은 처음엔 직감으로 박고, 학습자가 직접 만져보며 느낌을 익히도록 README 에 명시.

---

## 5. 에러/엣지 케이스

- **창 크기 0 또는 매우 작음**: stage 가 최소 1×1 보장, 음수 좌표 wrap 처리.
- **포인터가 한 번도 안 움직임**: `pointer.position` 은 `null`. 모든 파리가 wander 만 수행.
- **dt 큰 점프** (탭 백그라운드 후 복귀): `dt = min(dt, 0.05)` 로 클램프해 폭주 방지.
- **DPR 변경** (창을 다른 모니터로): `resize` 핸들러에서 다시 계산.

---

## 6. 빌드 / 개발 도구

- **Vite 5** + **TypeScript 5** — 학습용 최소 셋업. HMR 가능.
- 의존성: `vite`, `typescript`. **그 외 없음** (캔버스/벡터 라이브러리 안 씀 — 직접 만드는 게 학습 포인트).
- scripts: `dev`, `build`, `preview`.

---

## 7. 학습 포인트 (README 에서 강조할 것)

1. **requestAnimationFrame + dt 게임 루프** — 왜 dt 가 필요한가
2. **벡터 수학 직접 구현** — `Vec2.normalize / limit` 의 의미
3. **Steering behaviors** — 단순한 규칙 + 가속도 누적이 어떻게 "살아있는" 움직임을 만드는지
4. **Canvas 2D 변환** — `translate + rotate` 로 객체 로컬 좌표계
5. **DPR / 리사이즈** — 캔버스가 흐릿한 이유와 해결
6. **성능** — 파리 수를 늘리면 어디가 먼저 깨지나, 왜 그런가

---

## 8. 검증 계획

- `npm run dev` 로 브라우저에서 페이지 열기
- 마우스 멀리: 파리들이 부드럽게 떠다님
- 마우스 가까이: 일부 파리가 따라옴
- 마우스 클릭 유지: 근처 파리들이 도망감
- 창 크기 변경: 캔버스가 즉시 크기 맞춤, 흐려지지 않음
- 탭 백그라운드 → 포그라운드: 파리가 폭주하지 않음

---

## 9. 향후 확장(스코프 밖, 학습 과제로 README 에 적어둠)

- 파리끼리 충돌 회피(seperation) → 진짜 boid 군집
- 화면 끝에 닿으면 wrap 대신 bounce
- WebGL 렌더러로 마이그레이션 (수천 마리)
- 파리 → 다른 생물(나비/물고기) 스프라이트 교체
