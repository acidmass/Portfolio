'use client'

import { useRef, type MouseEvent, type PointerEvent } from 'react'
import { useLanguage } from '@/components/language-provider'
import { copy } from '@/lib/i18n'
import { featuredProjects } from '@/lib/projects'
import { ProjectRevealCard } from '@/components/project-reveal-card'
import { AtlasComingSoonCard } from '@/components/atlas-coming-soon-card'
import { Container } from '../container'

export function SelectedWork() {
  const { language } = useLanguage()
  const scroller = useRef<HTMLDivElement>(null)
  const drag = useRef<{ startX: number; left: number; dragging: boolean } | null>(null)
  const blockClick = useRef(false)

  const startDrag = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse' || event.button !== 0) return
    const node = scroller.current
    if (!node) return
    drag.current = { startX: event.clientX, left: node.scrollLeft, dragging: false }
    blockClick.current = false
  }

  const moveDrag = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse' || !drag.current || !scroller.current) return
    const delta = event.clientX - drag.current.startX
    if (Math.abs(delta) > 6) drag.current.dragging = true
    if (!drag.current.dragging) return
    event.preventDefault()
    scroller.current.scrollLeft = drag.current.left - delta
    blockClick.current = true
  }

  const endDrag = () => {
    drag.current = null
    // A drag is not an activation of the project below the pointer.
    window.setTimeout(() => { blockClick.current = false }, 0)
  }

  const preventDragClick = (event: MouseEvent<HTMLDivElement>) => {
    if (!blockClick.current) return
    event.preventDefault()
    event.stopPropagation()
    blockClick.current = false
  }

  const scrollCards = (direction: -1 | 1) => {
    const node = scroller.current
    if (!node) return
    node.scrollBy({ left: direction * Math.min(node.clientWidth * .85, 550), behavior: 'smooth' })
  }

  return (
    <section id="selected-work" aria-labelledby="selected-title" className="overflow-hidden bg-[var(--portfolio-soft)] pb-20 pt-14 text-[var(--portfolio-ink)] md:pb-28 md:pt-20">
      <Container className="mb-9 flex items-end justify-between gap-5 md:mb-12">
        <div>
          <h2 id="selected-title" className="text-3xl font-medium tracking-tight md:text-5xl">
            {copy(language, 'Proyectos seleccionados', 'Selected work')}
          </h2>
          <p className="mt-3 text-xs font-medium text-[#555] md:text-sm">
            {copy(language, 'Desliza o arrastra para explorar', 'Swipe or drag to explore')}
          </p>
        </div>
        <div className="hidden shrink-0 gap-2 sm:flex">
          <button type="button" aria-label={copy(language, 'Ver proyectos anteriores', 'Scroll to previous projects')} onClick={() => scrollCards(-1)} className="inline-flex size-11 items-center justify-center rounded-full border border-[#002FA7] text-[#002FA7] transition-colors hover:bg-[#002FA7] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#002FA7]">←</button>
          <button type="button" aria-label={copy(language, 'Ver más proyectos', 'Scroll to next projects')} onClick={() => scrollCards(1)} className="inline-flex size-11 items-center justify-center rounded-full border border-[#002FA7] text-[#002FA7] transition-colors hover:bg-[#002FA7] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#002FA7]">→</button>
        </div>
      </Container>
      <div
        ref={scroller}
        className="projects-manual-scroller"
        aria-label={copy(language, 'Galería horizontal de proyectos. Desliza para ver más.', 'Horizontal project gallery. Scroll to explore.')}
        onPointerDown={startDrag}
        onPointerMove={moveDrag}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onPointerLeave={endDrag}
        onClickCapture={preventDragClick}
      >
        <ul className="projects-manual-track">
          {featuredProjects.map((source) => (
            <li key={source.slug} className="projects-loop-item">
              <ProjectRevealCard
                source={source}
                sizes="(max-width: 640px) 84vw, (max-width: 1024px) 52vw, 520px"
              />
            </li>
          ))}
          <li className="projects-loop-item">
            <AtlasComingSoonCard sizes="(max-width: 640px) 84vw, (max-width: 1024px) 52vw, 520px" />
          </li>
        </ul>
      </div>
    </section>
  )
}
