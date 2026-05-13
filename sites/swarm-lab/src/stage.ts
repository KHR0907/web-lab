export type Stage = {
  canvas: HTMLCanvasElement
  ctx: CanvasRenderingContext2D
  width: number
  height: number
  dpr: number
  clear(): void
}

export function createStage(): Stage {
  const canvas = document.createElement('canvas')
  canvas.id = 'stage'
  document.body.prepend(canvas)

  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('2d context not available')

  const stage: Stage = {
    canvas,
    ctx,
    width: 0,
    height: 0,
    dpr: 1,
    clear() {
      ctx.clearRect(0, 0, stage.width, stage.height)
    },
  }

  const resize = () => {
    const dpr = Math.max(1, Math.min(window.devicePixelRatio || 1, 2))
    const w = Math.max(1, window.innerWidth)
    const h = Math.max(1, window.innerHeight)
    canvas.width = Math.floor(w * dpr)
    canvas.height = Math.floor(h * dpr)
    canvas.style.width = `${w}px`
    canvas.style.height = `${h}px`
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    stage.width = w
    stage.height = h
    stage.dpr = dpr
  }

  resize()
  window.addEventListener('resize', resize)

  return stage
}
