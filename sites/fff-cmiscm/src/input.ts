import { nudge, snapBy, type CarouselState } from './carousel'

export type InputOptions = {
  stepDeg: number       // 한 카드 분량(키보드 ←/→ 가 움직일 양)
  dragSensitivity: number  // 픽셀당 회전각 (deg/px)
  wheelSensitivity: number // 휠 한 노치당 회전각 비율
}

export const DEFAULT_INPUT: InputOptions = {
  stepDeg: 12,
  dragSensitivity: 0.3,
  wheelSensitivity: 0.2,
}

export function attachInput(
  target: HTMLElement,
  state: CarouselState,
  opts: InputOptions = DEFAULT_INPUT,
): () => void {
  let dragging = false
  let lastX = 0

  const onDown = (clientX: number) => {
    dragging = true
    lastX = clientX
    target.classList.add('dragging')
  }
  const onMove = (clientX: number) => {
    if (!dragging) return
    const dx = clientX - lastX
    lastX = clientX
    // 오른쪽으로 드래그하면 호가 왼쪽으로 흘러 → target 감소
    nudge(state, -dx * opts.dragSensitivity)
  }
  const onUp = () => {
    dragging = false
    target.classList.remove('dragging')
  }

  const mouseDown = (e: MouseEvent) => onDown(e.clientX)
  const mouseMove = (e: MouseEvent) => onMove(e.clientX)
  const mouseUp = () => onUp()

  const touchStart = (e: TouchEvent) => {
    if (e.touches[0]) onDown(e.touches[0].clientX)
  }
  const touchMove = (e: TouchEvent) => {
    if (e.touches[0]) onMove(e.touches[0].clientX)
  }
  const touchEnd = () => onUp()

  const wheel = (e: WheelEvent) => {
    e.preventDefault()
    // 수평 휠/트랙패드 우선, 없으면 수직 휠을 가로 회전에 매핑
    const d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY
    nudge(state, d * opts.wheelSensitivity)
  }

  const key = (e: KeyboardEvent) => {
    if (e.key === 'ArrowRight') snapBy(state, opts.stepDeg)
    else if (e.key === 'ArrowLeft') snapBy(state, -opts.stepDeg)
  }

  target.addEventListener('mousedown', mouseDown)
  window.addEventListener('mousemove', mouseMove)
  window.addEventListener('mouseup', mouseUp)
  target.addEventListener('touchstart', touchStart, { passive: true })
  window.addEventListener('touchmove', touchMove, { passive: true })
  window.addEventListener('touchend', touchEnd)
  target.addEventListener('wheel', wheel, { passive: false })
  window.addEventListener('keydown', key)

  return () => {
    target.removeEventListener('mousedown', mouseDown)
    window.removeEventListener('mousemove', mouseMove)
    window.removeEventListener('mouseup', mouseUp)
    target.removeEventListener('touchstart', touchStart)
    window.removeEventListener('touchmove', touchMove)
    window.removeEventListener('touchend', touchEnd)
    target.removeEventListener('wheel', wheel)
    window.removeEventListener('keydown', key)
  }
}
