import {
  type Vec2,
  add, sub, scale, normalize, limit, distance, fromAngle,
} from './vec2'
import type { Pointer } from './pointer'

export type FlyConfig = {
  maxSpeed: number
  maxForce: number
  seekRadius: number
  fleeRadius: number
  wanderJitter: number
}

export const DEFAULT_CONFIG: FlyConfig = {
  maxSpeed: 140,
  maxForce: 380,
  seekRadius: 220,
  fleeRadius: 160,
  wanderJitter: 4,
}

export class Fly {
  position: Vec2
  velocity: Vec2
  private heading: number // wander 방향 (radians)
  private wingPhase: number

  constructor(position: Vec2, heading: number) {
    this.position = position
    this.heading = heading
    this.velocity = fromAngle(heading, 30)
    this.wingPhase = Math.random() * Math.PI * 2
  }

  update(
    dt: number,
    pointer: Pointer,
    bounds: { width: number; height: number },
    cfg: FlyConfig,
  ): void {
    // 1) 기본 desired: wander — heading 을 살짝씩 흔든다
    this.heading += (Math.random() - 0.5) * cfg.wanderJitter * dt
    let desired = fromAngle(this.heading, cfg.maxSpeed * 0.6)

    // 2) 포인터 영향
    if (pointer.position) {
      const d = distance(this.position, pointer.position)
      if (pointer.isDown && d < cfg.fleeRadius) {
        // flee: 멀어지는 방향
        const away = normalize(sub(this.position, pointer.position))
        desired = scale(away, cfg.maxSpeed)
      } else if (d < cfg.seekRadius) {
        // seek: 가까워질수록 더 강하게
        const toward = normalize(sub(pointer.position, this.position))
        const intensity = 1 - d / cfg.seekRadius // 0..1
        desired = scale(toward, cfg.maxSpeed * (0.5 + 0.5 * intensity))
        // heading 도 살짝 추적 방향에 끌어줘서 다음 wander 의 베이스 갱신
        this.heading = Math.atan2(toward.y, toward.x)
      }
    }

    // 3) steering = desired - velocity, 가속도 한계 적용
    const steering = limit(sub(desired, this.velocity), cfg.maxForce)
    this.velocity = limit(add(this.velocity, scale(steering, dt)), cfg.maxSpeed)
    this.position = add(this.position, scale(this.velocity, dt))

    // 4) 화면 wrap-around
    if (this.position.x < -10) this.position.x = bounds.width + 10
    if (this.position.x > bounds.width + 10) this.position.x = -10
    if (this.position.y < -10) this.position.y = bounds.height + 10
    if (this.position.y > bounds.height + 10) this.position.y = -10

    this.wingPhase += dt * 40
  }

  draw(ctx: CanvasRenderingContext2D): void {
    const angle = Math.atan2(this.velocity.y, this.velocity.x)
    ctx.save()
    ctx.translate(this.position.x, this.position.y)
    ctx.rotate(angle)

    // 날개 (몸통보다 먼저 그려서 몸통 뒤에 깔리도록)
    const wing = 0.5 + 0.5 * Math.sin(this.wingPhase)
    ctx.fillStyle = `rgba(60, 60, 80, ${0.25 + 0.25 * wing})`
    ctx.beginPath()
    ctx.ellipse(-1, -2.5, 3.5, 1.6, -0.5, 0, Math.PI * 2)
    ctx.fill()
    ctx.beginPath()
    ctx.ellipse(-1, 2.5, 3.5, 1.6, 0.5, 0, Math.PI * 2)
    ctx.fill()

    // 몸통
    ctx.fillStyle = '#111'
    ctx.beginPath()
    ctx.ellipse(0, 0, 4.2, 2, 0, 0, Math.PI * 2)
    ctx.fill()

    // 머리 (작은 점)
    ctx.beginPath()
    ctx.arc(3.5, 0, 1.4, 0, Math.PI * 2)
    ctx.fill()

    ctx.restore()
  }
}
