import type { Card } from './data'
import { cardTransform, DEFAULT_ARC, type ArcConfig } from './arc'

export type RenderHandle = {
  el: HTMLElement
  update(rotationDeg: number): void
}

const pad2 = (n: number) => String(n).padStart(2, '0')

export function mountCards(
  stage: HTMLElement,
  cards: Card[],
  arc: ArcConfig = DEFAULT_ARC,
): RenderHandle {
  const total = cards.length
  const elements: HTMLDivElement[] = []

  for (const c of cards) {
    const el = document.createElement('div')
    el.className = 'card'
    el.style.background = c.color
    el.innerHTML = `
      <div class="card-label">
        <div class="card-title">${c.labelTitle}</div>
        <div class="card-date">${c.date}</div>
      </div>
      <div class="card-body">
        <div class="card-meta">FFF<br/>${c.date}<br/><br/>A COLLECTION OF<br/>INTERACTIVE FORMS &amp;<br/>EXPERIENCES</div>
        <div class="card-name">${c.title}</div>
        <div class="card-num">${pad2(c.id)}</div>
      </div>
    `
    stage.appendChild(el)
    elements.push(el)
  }

  function update(rotationDeg: number) {
    for (let i = 0; i < elements.length; i++) {
      const t = cardTransform(i, rotationDeg, total, arc)
      const e = elements[i]
      // translate3d 로 GPU 가속
      e.style.transform =
        `translate3d(${t.x.toFixed(2)}px, ${t.y.toFixed(2)}px, 0) ` +
        `rotate(${t.rotateDeg.toFixed(3)}deg) ` +
        `scale(${t.scale.toFixed(4)})`
      e.style.zIndex = String(t.zIndex)
      e.style.opacity = String(t.opacity)
      e.style.pointerEvents = t.opacity < 0.05 ? 'none' : 'auto'
    }
  }

  return { el: stage, update }
}
