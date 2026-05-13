// 호 위의 카드 한 장에 적용할 변환 계산.
// 학습 포인트: 호 배치는 sin/cos 두 줄이면 충분하다.

export type CardTransform = {
  x: number          // translateX (px, 화면 중앙 기준)
  y: number          // translateY (px)
  rotateDeg: number  // 카드 회전 (deg)
  scale: number      // 0~1
  zIndex: number     // 가운데일수록 큼
  opacity: number    // 화면 바깥쪽은 자연스럽게 사라지도록
}

export type ArcConfig = {
  stepDeg: number     // 카드 사이의 각도 간격
  radius: number      // 호 반지름 (px). 호의 중심은 화면 가운데 아래 어딘가.
  minScale: number    // 가장자리 카드의 최소 스케일
  visibleHalfDeg: number  // 이 각도 안에 있는 카드만 보이게
}

export const DEFAULT_ARC: ArcConfig = {
  stepDeg: 12,
  radius: 380,
  minScale: 0.55,
  visibleHalfDeg: 80,
}

/**
 * @param index 카드의 인덱스 (0..N-1)
 * @param rotationDeg 호 전체의 현재 회전 (양수면 우→좌로 흐름)
 * @param totalCount 카드 총 개수
 * @param cfg 호 파라미터
 */
export function cardTransform(
  index: number,
  rotationDeg: number,
  totalCount: number,
  cfg: ArcConfig = DEFAULT_ARC,
): CardTransform {
  // 카드의 "원래" 각도 (rotationDeg = 0 이면 0번 카드가 가운데)
  // 그리고 무한 회전을 지원하기 위해 모듈로 -180..+180 으로 wrap.
  const span = totalCount * cfg.stepDeg
  let local = index * cfg.stepDeg - rotationDeg
  // wrap into (-span/2, +span/2]
  local = ((local + span / 2) % span + span) % span - span / 2

  const rad = (local * Math.PI) / 180

  // 카드 위치: 화면 중앙을 호의 위쪽 한 점으로 두고, 호의 중심은 화면 중앙에서 radius 만큼 아래.
  // 그래서 가운데 카드는 (0, 0), 양옆 카드는 호를 따라 아래로 처짐.
  const x = Math.sin(rad) * cfg.radius
  const y = (1 - Math.cos(rad)) * cfg.radius

  // 스케일: cos 모양 감쇠. 90도 이상은 거의 안 보이도록.
  const scale = Math.max(cfg.minScale, Math.cos(rad * 0.9))

  // z-index: 가운데일수록 큼. 절댓값이 작을수록 큼.
  const zIndex = Math.round(1000 - Math.abs(local) * 10)

  // opacity: 화면 바깥(visibleHalfDeg 너머)은 0으로 페이드.
  const fadeStart = cfg.visibleHalfDeg - 15
  const a = Math.abs(local)
  const opacity =
    a < fadeStart ? 1
      : a > cfg.visibleHalfDeg ? 0
        : 1 - (a - fadeStart) / (cfg.visibleHalfDeg - fadeStart)

  return { x, y, rotateDeg: local, scale, zIndex, opacity }
}
