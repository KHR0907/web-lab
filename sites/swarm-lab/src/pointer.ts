import type { Vec2 } from './vec2'

export type Pointer = {
  position: Vec2 | null
  isDown: boolean
}

export function createPointer(): Pointer {
  const p: Pointer = { position: null, isDown: false }

  const setFromEvent = (e: MouseEvent) => {
    p.position = { x: e.clientX, y: e.clientY }
  }
  const setFromTouch = (e: TouchEvent) => {
    const t = e.touches[0]
    if (t) p.position = { x: t.clientX, y: t.clientY }
  }

  window.addEventListener('mousemove', setFromEvent, { passive: true })
  window.addEventListener('mousedown', (e) => {
    p.isDown = true
    setFromEvent(e)
  })
  window.addEventListener('mouseup', () => {
    p.isDown = false
  })
  window.addEventListener('mouseleave', () => {
    p.position = null
    p.isDown = false
  })

  window.addEventListener('touchstart', (e) => {
    p.isDown = true
    setFromTouch(e)
  }, { passive: true })
  window.addEventListener('touchmove', setFromTouch, { passive: true })
  window.addEventListener('touchend', () => {
    p.isDown = false
  })

  return p
}
