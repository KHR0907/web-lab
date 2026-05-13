import { Fly, DEFAULT_CONFIG, type FlyConfig } from './fly'
import type { Pointer } from './pointer'

export type SwarmOptions = {
  count: number
  width: number
  height: number
  config?: Partial<FlyConfig>
}

export class Swarm {
  flies: Fly[]
  config: FlyConfig

  constructor(opts: SwarmOptions) {
    this.config = { ...DEFAULT_CONFIG, ...opts.config }
    this.flies = []
    for (let i = 0; i < opts.count; i++) {
      this.flies.push(
        new Fly(
          { x: Math.random() * opts.width, y: Math.random() * opts.height },
          Math.random() * Math.PI * 2,
        ),
      )
    }
  }

  update(dt: number, pointer: Pointer, bounds: { width: number; height: number }): void {
    for (const f of this.flies) f.update(dt, pointer, bounds, this.config)
  }

  draw(ctx: CanvasRenderingContext2D): void {
    for (const f of this.flies) f.draw(ctx)
  }
}
