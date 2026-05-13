// 캐러셀의 상태와 시간 보간.
// 학습 포인트: 입력은 target 만 바꾸고, RAF 가 current 를 따라가게 한다.

export type CarouselState = {
  targetAngleDeg: number   // 입력으로 누적되는 목표값
  currentAngleDeg: number  // 매 프레임 부드럽게 따라가는 값
}

export function createCarousel(): CarouselState {
  return { targetAngleDeg: 0, currentAngleDeg: 0 }
}

/**
 * 한 카드만큼 (stepDeg) 회전시키고 싶을 때 사용.
 */
export function snapBy(state: CarouselState, deltaDeg: number): void {
  state.targetAngleDeg += deltaDeg
}

/**
 * 드래그/휠처럼 연속 입력일 때 직접 더한다.
 */
export function nudge(state: CarouselState, deltaDeg: number): void {
  state.targetAngleDeg += deltaDeg
}

/**
 * 시간 dt(초) 만큼 current 를 target 에 끌어당김.
 * k 가 클수록 빨리 따라감. 60Hz/120Hz 모두에서 동일 체감.
 */
export function tick(state: CarouselState, dt: number, k = 7): void {
  const t = Math.min(1, k * dt)
  state.currentAngleDeg += (state.targetAngleDeg - state.currentAngleDeg) * t
}
