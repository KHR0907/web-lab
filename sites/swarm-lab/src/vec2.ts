export type Vec2 = { x: number; y: number }

export const v = (x: number, y: number): Vec2 => ({ x, y })

export const add = (a: Vec2, b: Vec2): Vec2 => ({ x: a.x + b.x, y: a.y + b.y })
export const sub = (a: Vec2, b: Vec2): Vec2 => ({ x: a.x - b.x, y: a.y - b.y })
export const scale = (a: Vec2, s: number): Vec2 => ({ x: a.x * s, y: a.y * s })

export const length = (a: Vec2): number => Math.hypot(a.x, a.y)
export const distance = (a: Vec2, b: Vec2): number => Math.hypot(a.x - b.x, a.y - b.y)

export const normalize = (a: Vec2): Vec2 => {
  const l = length(a)
  if (l === 0) return { x: 0, y: 0 }
  return { x: a.x / l, y: a.y / l }
}

export const limit = (a: Vec2, max: number): Vec2 => {
  const l = length(a)
  if (l <= max || l === 0) return a
  return { x: (a.x / l) * max, y: (a.y / l) * max }
}

export const angle = (a: Vec2): number => Math.atan2(a.y, a.x)

export const fromAngle = (rad: number, mag = 1): Vec2 => ({
  x: Math.cos(rad) * mag,
  y: Math.sin(rad) * mag,
})
