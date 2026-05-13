# fff.cmiscm.com 실제 클론 — 학습용 설계 문서

날짜: 2026-05-13
대상: web-lab 모노 디렉터리 내 `sites/fff-cmiscm/`
원본: https://fff.cmiscm.com/#!/main  (이번엔 **Playwright 로 실제 사이트를 직접 관찰하고** 작성)

이전 시도(`swarm-lab`)는 사이트를 안 보고 추정으로 만든 별개 데모였기에 `sites/swarm-lab/` 로 이름을 옮겨 보존했다. 이번 폴더는 **실제 fff 의 메인 페이지(아카이브 호 갤러리)** 를 학습용으로 재현하는 데 집중한다.

---

## 1. 관찰 결과 (Playwright 로 직접 확인)

- **페이지 타이틀**: "Form Follows Function"
- **루트 구조**:
  ```
  body
   ├ #preloader
   ├ #block
   ├ #root        (실제 컨텐츠가 여기)
   └ #check
  ```
- **카드 한 장**: `.items` (220×310px, transform-origin `110px 155px` = 정중앙)
- **카드 안**:
  ```html
  <div class="items" style="background: <color>; transform: matrix(...);">
    <div class="item-txt">
      <div class="item-txt-title">sheep</div>
      <div class="item-txt-date">May, thirteen</div>
    </div>
    <div class="item-button" data-id="16"></div>
  </div>
  ```
  - `.item-txt` 는 카드의 좌측 바깥쪽으로 **90° 회전된 라벨**(matrix `(0,-1,1,0,0,0)`). 카드 옆에 세워서 붙은 작은 텍스트.
  - 라벨 폰트: **Roboto 18px, 색 `rgb(188,187,197)`**, title=500 / date=300
- **카드 배치**:
  - 모든 카드의 transform 은 matrix(a, b, c, d, tx, ty) — `atan2(b,a)` 가 회전각, `hypot(a,b)` 가 스케일.
  - 관찰된 각도: -40°, -30°, -20°, -10°, 0°, +10°, +20°, +30°, +40°, +70° … → **약 10° 간격**
  - 스케일: 0° 에서 1.0, ±10° 0.93, ±20° 0.83, ±30° 0.71, ±40° 0.58 → 대략 **`cos(angle * k)` 형태로 감쇠**
  - z-index: 가운데일수록 높음 (100, 90, 80, 70, 60, 50, 30, 20)
- **하단 메뉴**: `about fff project • screen saver` / `share • fullscreen`, 16px Roboto 흰색
- **상단 로고**: 이탤릭 `fff.`
- **폰트**: 전부 Roboto

각 카드의 큰 글씨 ("Sheep" / "15") 와 작은 우측 설명은 별도 레이어로 보이지만, **학습용으로는 단색 배경 + 가운데 큰 제목 + 번호** 정도로 단순화한다(원본 그대로 모사는 학습 가치보다 노가다 가치가 크다).

---

## 2. 클론 범위 (스코프)

### 포함 (해야 함)

1. **메인 페이지의 호(arc) 카드 갤러리** 정렬
2. 카드 데이터를 배열로 정의 (id, 제목, 색, 날짜)
3. 호 회전 인터랙션: **마우스 드래그 / 휠 / 화살표 키** 로 호를 좌우 회전 → 가운데 카드가 바뀜
4. 회전 시 부드러운 보간(spring 비슷한 감쇠)
5. 카드의 transform(scale/rotate/z-index) 가 각도에 따라 동적으로 갱신
6. 카드 위 작은 라벨(.item-txt) 회전 배치
7. 상단 `fff.` 로고, 하단 메뉴 텍스트 (정적, 클릭 비활성)
8. 리사이즈 대응 (호의 반지름이 화면 폭에 맞춰 조정)

### 제외 (안 함, 학습 우선순위 낮음)

- 다른 라우트 (`#!/about`, 개별 작품 페이지 등)
- 카드 클릭 시 작품 디테일 전환 애니메이션
- 사운드, 프리로더
- 카드 안의 작품별 고유 디자인 (실제 작품 스타일 모사 X — 색 + 제목/번호로 단순화)
- "screen saver" 모드, 풀스크린

---

## 3. 아키텍처

### 3.1 모듈

```
sites/fff-cmiscm/
├── package.json   (vite + ts)
├── vite.config.ts
├── tsconfig.json
├── index.html
└── src/
    ├── main.ts          # 부트스트랩 + RAF 루프
    ├── data.ts          # 카드 데이터 배열(id, title, date, color)
    ├── arc.ts           # 각도 → 카드별 transform 계산 (순수 함수)
    ├── carousel.ts      # 상태(목표 각도, 현재 각도, 보간) + 입력 처리
    ├── render.ts        # 카드 DOM 생성/갱신
    ├── input.ts         # 마우스 드래그/휠/키보드 → 각도 델타
    └── styles.css       # 레이아웃, 폰트, 색
```

### 3.2 핵심 자료구조

```ts
type Card = { id: number; title: string; date: string; color: string }

type CarouselState = {
  currentAngleDeg: number   // 현재 호의 회전 (보간된 값)
  targetAngleDeg: number    // 입력으로 누적된 목표값
}
```

### 3.3 한 카드의 변환 계산 (arc.ts — 학습 포인트)

```ts
// index: 카드 인덱스, total: 카드 수, rotation: 호 전체 회전 (deg)
function cardTransform(index: number, rotation: number) {
  const STEP_DEG = 10                       // 카드 간 각도 간격
  const local = index * STEP_DEG - rotation // 화면상 현재 각도
  const rad = local * Math.PI / 180

  // 호의 반지름. 카드가 호 위에 놓이도록 translate.
  const R = 360
  const x = Math.sin(rad) * R
  const y = (1 - Math.cos(rad)) * R         // 가운데가 위로 올라옴

  // 가운데일수록 큼, 멀어질수록 작아짐 (cos-shaped falloff)
  const scale = Math.max(0.55, Math.cos(rad * 0.9))

  return { x, y, rot: local, scale, zIndex: Math.round(1000 - Math.abs(local) * 10) }
}
```

이게 사이트의 핵심 트릭이다. 카드는 그냥 화면 가운데에 고정 위치로 놓고, **호 위의 좌표를 sin/cos 로 계산해 translate + rotate + scale** 만 갱신.

### 3.4 상태 보간 (carousel.ts)

```ts
function tick(dt: number) {
  const k = 6 // 보간 강도 (높을수록 빨리 따라감)
  state.currentAngleDeg += (state.targetAngleDeg - state.currentAngleDeg) * Math.min(1, k * dt)
}
```

지수 보간(exponential smoothing) — 가장 단순하면서 부드럽다. dt 곱해 60/120Hz 모두에서 동일 체감.

### 3.5 입력 (input.ts)

- **마우스 드래그**: `mousedown` 시 시작 X 기록, `mousemove` 시 `(x - startX) * sensitivity` 만큼 `targetAngleDeg` 갱신, `mouseup` 종료.
- **휠**: `wheel` 이벤트의 `deltaY` 또는 `deltaX` 를 그대로 더하기. `preventDefault` 로 스크롤 차단.
- **키보드**: ←/→ 누르면 ±10°.

`targetAngleDeg` 는 자유롭게 누적되도록 두고 (원본도 무한 회전), 카드 인덱스 계산 시 모듈로로 정렬.

### 3.6 렌더 루프 (main.ts)

```ts
let last = performance.now()
function frame(now: number) {
  const dt = Math.min((now - last) / 1000, 0.05)
  last = now
  carousel.tick(dt)
  render.update(carousel.state.currentAngleDeg)
  requestAnimationFrame(frame)
}
```

---

## 4. 카드 데이터 (data.ts 시드)

관찰에서 발견된 제목들을 그대로 사용한다 (학습용이라 작품 정보는 원본을 참고만):

```ts
export const CARDS: Card[] = [
  { id: 1,  title: 'Surface Waves',     date: 'december, twelve', color: '#1d8aa3' },
  { id: 2,  title: 'Raining Men',       date: 'december, twelve', color: '#27a4be' },
  { id: 3,  title: 'Ripples on the Green', date: 'december, twelve', color: '#3aae62' },
  { id: 4,  title: 'Flip Clock',        date: 'december, twelve', color: '#83ba3a' },
  { id: 5,  title: 'The Scream',        date: 'february, thirteen', color: '#544cbb' },
  { id: 6,  title: 'Plant Trees',       date: 'december, twelve', color: '#229ba8' },
  { id: 7,  title: 'Hue Blending',      date: 'december, twelve', color: '#8dc63f' },
  { id: 8,  title: 'Wiper Typography',  date: 'january, thirteen', color: '#6557d4' },
  { id: 9,  title: 'Triangulation',     date: 'december, twelve', color: '#c98c4a' },
  { id: 10, title: 'Spiral',            date: 'december, twelve', color: '#3a6abc' },
  { id: 11, title: 'Color Pixelated',   date: 'december, twelve', color: '#ffc800' },
  { id: 12, title: 'Universe Panorama', date: 'december, twelve', color: '#c13227' },
  { id: 13, title: "Campbell's Soup 3D",date: 'november, twelve', color: '#cc372b' },
  { id: 14, title: 'Bokeh',             date: 'november, twelve', color: '#d94034' },
  { id: 15, title: 'Sheep',             date: 'May, thirteen',    color: '#5a55c0' },
]
```

---

## 5. 카드 DOM (render.ts)

```html
<div class="card" style="background: var(--bg); transform: ...">
  <div class="card-label">
    <div class="card-title">surface waves</div>
    <div class="card-date">december, twelve</div>
  </div>
  <div class="card-body">
    <div class="card-name">Surface Waves</div>
    <div class="card-num">01</div>
  </div>
</div>
```

원본의 `.item-txt` 는 카드 좌측 바깥쪽에 회전된 작은 라벨, `.card-body` 는 카드 안의 큰 제목/번호. 둘 다 흉내.

---

## 6. 스타일 (styles.css 요지)

- 폰트: `Roboto, sans-serif` — Google Fonts 로 로드
- 배경: `#111` (원본 톤. 흰 카드가 떠 보이게)
- 가운데 카드의 큰 글씨: 흰색 또는 카드 색 대비
- 카드 라벨 색: `rgb(188,187,197)` (관찰값 그대로)
- 상단 `fff.`: 이탤릭, 작게, 가운데
- 하단 메뉴: 16px 흰색, 가운데

---

## 7. 검증 계획

1. `npm run dev` → 페이지에 카드 15장이 호 모양으로 펼쳐짐
2. 마우스 드래그(좌→우) → 호가 부드럽게 회전, 가운데 카드 바뀜
3. 휠 회전 → 동일 결과
4. ←/→ 키 → 한 칸씩 회전
5. 창 크기 변경 → 카드 크기/호 반지름이 적절히 조정 (또는 최소 흐트러지지 않음)
6. 가운데 카드의 z-index 가 가장 높음 (다른 카드 위에 정확히 올라옴)
7. Playwright 로 원본 스크린샷 vs 로컬 스크린샷 나란히 비교

---

## 8. 학습 포인트 (README 에 정리)

1. **호 위 배치는 sin/cos 두 줄이면 끝** — 어렵게 보이는 카드 펼침이 사실 1차 함수 두 개
2. **transform-origin 의 중요성** — 카드 중앙을 기준으로 회전해야 양옆이 자연스럽게 기울어짐
3. **exponential smoothing** — `current += (target - current) * k * dt` 만으로 충분히 자연스러움
4. **상태 ↔ DOM 의 분리** — 입력은 `targetAngle` 만 바꾸고, RAF 가 `current` 를 따라가게 함
5. **무한 회전 + 모듈로 인덱스** — 카드 개수보다 회전이 커져도 정상 동작

---

## 9. 비-목표 (의식적으로 안 함)

- 원본의 작품 디테일 / 클릭 후 작품 모달
- 음악, 프리로더, 인트로
- 풀스크린, 스크린세이버 모드
