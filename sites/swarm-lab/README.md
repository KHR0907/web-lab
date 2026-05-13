# swarm-lab — steering behavior 학습

마우스를 따라다니는 파리떼 인터랙션을 **Canvas 2D + TypeScript** 로 직접 구현한 학습용 데모. 외부 라이브러리(p5, three 등) 없음. 학습 목적은 게임 루프 / 벡터 수학 / steering behavior / 캔버스 렌더링을 머리와 손으로 익히는 것.

> 처음에는 `fff.cmiscm.com` 클론이라는 이름으로 만들었지만, 실제 사이트는 갤러리 형태라 무관한 데모였음. 인터랙션 학습 자체는 가치가 있어 `swarm-lab` 으로 이름만 분리해 보존.

## 실행

```bash
cd sites/swarm-lab
npm install
npm run dev
```

브라우저에서 http://localhost:5173 열기. 마우스를 움직이면 파리들이 반응한다. 클릭하면 도망간다.

## 파일 구조와 학습 순서

이 순서대로 읽으면 머리에 잘 들어온다.

1. **`src/vec2.ts`** — 2D 벡터 헬퍼. `normalize`, `limit` 가 왜 필요한지 손으로 그려보자.
2. **`src/stage.ts`** — `<canvas>` 만들고 DPR/리사이즈 처리. 레티나에서 흐릿한 이유와 `setTransform(dpr,...)` 의 역할.
3. **`src/pointer.ts`** — 마우스/터치 좌표 캡처. 단순한 옵저버.
4. **`src/fly.ts`** — **핵심**. 파리 한 마리. wander → seek → flee 의 3단 분기와 가속도 누적.
5. **`src/swarm.ts`** — 파리 N마리를 배열로 들고 일괄 update/draw.
6. **`src/main.ts`** — `requestAnimationFrame` 루프와 `dt`.

## 핵심 개념 정리

### 1. dt 기반 게임 루프

```ts
const dt = Math.min((now - last) / 1000, 0.05)
```

`dt` = 이전 프레임으로부터 흐른 시간(초). 60Hz/120Hz 모니터에서 같은 속도로 보이려면 위치를 `velocity * dt` 만큼 더해야 한다. 탭을 백그라운드로 돌렸다가 돌아오면 `dt` 가 수 초로 튈 수 있으니 `0.05` 로 클램프해 폭주를 막는다.

### 2. Steering Behavior (Craig Reynolds)

각 프레임마다 세 줄이 전부다:

```
desired = (가고 싶은 방향) * maxSpeed
steering = limit(desired - velocity, maxForce)
velocity = limit(velocity + steering * dt, maxSpeed)
```

- `desired` 만 바꾸면 모든 행동이 표현된다: wander, seek, flee, arrive, …
- `maxForce` 가 작을수록 굼뜨게, 클수록 민첩하게 보인다.
- `maxSpeed` 는 최종 속력 한계.

### 3. DPR 처리

레티나 디스플레이는 CSS 1px ≠ 물리 1px. `canvas.width = cssWidth * dpr` 로 픽셀 버퍼를 키우고, `ctx.setTransform(dpr, ...)` 로 좌표계를 다시 1:1 처럼 쓰게 한다. 안 하면 그림이 흐릿하다.

### 4. wrap-around

화면 밖으로 나가면 반대편에서 등장. `if (x > width) x = 0` 처럼 단순하게 처리. 보더에서 -10/+10 여유를 둬서 깜빡임을 줄였다.

## 튜닝 포인트 (값을 바꿔보며 감 잡기)

`src/main.ts` 와 `src/fly.ts` 의 `DEFAULT_CONFIG`:

| 값 | 기본 | 바꿔보면 |
|---|---|---|
| `count` | 120 | 500 으로 올리면? 1000은? 어디서 끊기나? |
| `maxSpeed` | 140 | 작게: 거북이. 크게: 정신없음 |
| `maxForce` | 380 | 작게: 굼뜬 추적. 크게: 즉각 반응 |
| `seekRadius` | 220 | 작게: 마우스 매우 가까이만 반응 |
| `wanderJitter` | 4 | 0 으로 두면 직선만, 크면 정신없이 떨림 |

## 학습 과제 (직접 확장해 보기)

쉬운 것부터 어려운 순으로:

1. **색상 다양화** — 파리마다 약간씩 다른 색조를 주기 (생성 시 `hue` 저장).
2. **세퍼레이션** — 파리끼리 너무 가까우면 살짝 밀어내기 (진짜 boid 의 첫걸음).
3. **트레일** — `clearRect` 대신 `fillRect(0,0,w,h, 'rgba(245,241,234,0.1)')` 로 잔상.
4. **bounce 모드** — wrap 대신 벽에 부딪히면 반사 (`velocity.x *= -1`).
5. **WebGL 이식** — 5000마리. instanced rendering 공부.
6. **사운드** — 파리떼 거리/속도에 따라 윙윙 소리(WebAudio).

## 의식적으로 안 한 것

- 원본 사이트의 인트로/라우팅/사운드/3D 모델 — 학습 우선순위가 낮아 잘라냈다.
- 외부 라이브러리 — `Vec2` 도 직접 만든 게 핵심 학습 포인트라서.

## 참고 자료

- Craig Reynolds, *Steering Behaviors For Autonomous Characters* (1999)
- *The Nature of Code* — Daniel Shiffman, Ch. 5 ~ 6
- MDN, *Canvas API* / `requestAnimationFrame`
