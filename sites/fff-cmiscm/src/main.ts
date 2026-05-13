import { CARDS } from './data'
import { createCarousel, tick } from './carousel'
import { mountCards } from './render'
import { attachInput } from './input'
import { DEFAULT_ARC } from './arc'

const stage = document.getElementById('stage') as HTMLElement
if (!stage) throw new Error('#stage not found')

// 화면 폭에 맞춰 반지름을 약간 조정 (좁은 화면에선 카드가 화면을 벗어나지 않게).
function pickArc() {
  const w = window.innerWidth
  const radius = Math.max(280, Math.min(420, w * 0.32))
  return { ...DEFAULT_ARC, radius }
}

let arc = pickArc()
const state = createCarousel()
// 초기엔 마지막 카드(가장 최근작 Sheep)가 가운데에 오도록.
const initialCenterIndex = CARDS.length - 1
state.targetAngleDeg = initialCenterIndex * arc.stepDeg
state.currentAngleDeg = state.targetAngleDeg
let handle = mountCards(stage, CARDS, arc)
attachInput(stage, state)

window.addEventListener('resize', () => {
  arc = pickArc()
  // 카드 변환 파라미터만 바꾸는 식으로 재마운트 (간단히)
  stage.innerHTML = ''
  handle = mountCards(stage, CARDS, arc)
})

let last = performance.now()
function frame(now: number) {
  const dt = Math.min((now - last) / 1000, 0.05)
  last = now
  tick(state, dt)
  handle.update(state.currentAngleDeg)
  requestAnimationFrame(frame)
}
requestAnimationFrame(frame)
