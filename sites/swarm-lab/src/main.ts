import { createStage } from './stage'
import { createPointer } from './pointer'
import { Swarm } from './swarm'

const stage = createStage()
const pointer = createPointer()

const swarm = new Swarm({
  count: 120,
  width: stage.width,
  height: stage.height,
})

let last = performance.now()
function frame(now: number) {
  // dt(초). 탭 백그라운드 복귀 시 dt 폭주를 막기 위해 클램프.
  const dt = Math.min((now - last) / 1000, 0.05)
  last = now

  stage.clear()
  swarm.update(dt, pointer, { width: stage.width, height: stage.height })
  swarm.draw(stage.ctx)

  requestAnimationFrame(frame)
}
requestAnimationFrame(frame)
