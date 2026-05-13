# fff.cmiscm.com 메인 갤러리 클론 — 학습용

원본: https://fff.cmiscm.com/#!/main  ("Form Follows Function")

원본의 **메인 페이지(부채꼴로 펼쳐진 카드 갤러리)** 만 정밀 관찰한 뒤 재구현했다. Playwright 로 직접 DOM/CSS 값을 떠와 카드 크기, transform-origin, 회전 간격, 스케일 감쇠 등을 측정.

## 실행

```bash
cd sites/fff-cmiscm
npm install
npm run dev
```

브라우저에서 http://localhost:5173 .

조작:
- 마우스 드래그(좌우) → 호 회전
- 휠/트랙패드 → 호 회전
- `←` / `→` 키 → 한 카드씩 이동

## 학습 포인트

코드를 이 순서로 읽으면 머리에 잘 들어온다.

1. **`src/arc.ts`** — **핵심**. 카드 한 장의 transform 을 인덱스 + 호 회전각으로 계산. `sin/cos` 두 줄이 전부.
2. **`src/carousel.ts`** — 상태(target/current) 와 지수 보간(`current += (target - current) * k * dt`).
3. **`src/input.ts`** — 드래그/휠/키보드를 `targetAngleDeg` 변화로 환산.
4. **`src/render.ts`** — 카드 DOM 생성 + 매 프레임 transform 갱신.
5. **`src/main.ts`** — `requestAnimationFrame` 루프 + 리사이즈 대응.
6. **`src/data.ts`** — 카드 시드 데이터.

### 호 배치의 트릭

```ts
const local = index * stepDeg - rotationDeg   // 카드의 현재 화면 각도
const rad = local * Math.PI / 180
const x = Math.sin(rad) * radius              // 호 위의 x
const y = (1 - Math.cos(rad)) * radius        // 호 위의 y (가운데가 위로)
```

가운데 카드는 `(0, 0)`, 양옆은 `radius` 를 따라 아래로 처진다. transform-origin 이 카드 중앙이라 회전도 자연스럽다.

### 지수 보간(exponential smoothing)

```ts
state.currentAngleDeg += (state.targetAngleDeg - state.currentAngleDeg) * k * dt
```

스프링/관성 시뮬레이션 없이도 충분히 부드럽다. `k` 가 작을수록 굼뜨게, 클수록 즉각 반응. `dt` 를 곱하므로 모니터 주사율(60/120Hz)에 관계없이 동일.

## 원본과의 차이

- **카드 안 일러스트는 단순화** (색 + 큰 제목 + 번호만). 원본은 작품마다 고유 디자인.
- **클릭 후 작품 디테일 전환은 미구현** (학습 우선순위가 낮아 잘라냄).
- **사운드/프리로더/screen saver/fullscreen 메뉴 동작 미구현**.

## 튜닝 (눈으로 차이 확인하기)

`src/arc.ts` 의 `DEFAULT_ARC` 와 `src/carousel.ts` 의 `k`:

| 값 | 기본 | 바꿔보면 |
|---|---|---|
| `stepDeg` | 10 | 5: 빽빽, 20: 듬성 |
| `radius` | 360 | 200: 빠르게 휘어짐, 600: 평평 |
| `minScale` | 0.55 | 가장자리 카드 최소 크기 |
| `visibleHalfDeg` | 75 | 너머는 페이드 |
| `k` (carousel.tick) | 7 | 작을수록 굼뜨게 따라옴 |

## 확장 과제

1. **카드 클릭 → 가운데로** 스냅 + 약간의 확대 강조
2. **모멘텀**: 드래그 후 손 떼면 관성으로 계속 회전 (속도 + 감속)
3. **모달**: 가운데 카드 더블클릭 → 작품 디테일 패널
4. **카드 안 진짜 일러스트** — 원본의 작품들을 색/도형으로 추상 재현
5. **호의 휨을 perspective transform 으로** — 진짜 3D 느낌
