'use client'

import { useEffect, useState } from 'react'
import { Collectible } from '@/components/collectible'
import { Container } from '@/components/container'
import { useLanguage } from '@/components/language-provider'
import { copy } from '@/lib/i18n'
import { site } from '@/lib/site'

function BubbleShape() {
  return (
    <svg aria-hidden="true" focusable="false" className="hero-bubble-outline" viewBox="0 0 310 160" preserveAspectRatio="none">
      <path
        d="M56 113 C25 95 14 67 31 44 C49 17 96 10 151 10 C220 8 275 21 291 55 C305 86 283 112 245 126 C199 144 140 144 91 127 C75 143 52 153 29 154 C46 140 54 125 56 113 Z"
        fill="#FFFFFF"
        stroke="#002FA7"
        strokeWidth="5.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function Hero() {
  const { language } = useLanguage()
  const [bubblesVisible, setBubblesVisible] = useState(false)

  // Reveal even if visitors never hover the collectible.
  useEffect(() => {
    const timer = window.setTimeout(() => setBubblesVisible(true), 2400)
    return () => window.clearTimeout(timer)
  }, [])

  const showBubbles = () => setBubblesVisible(true)

  return (
    <section aria-label={copy(language, 'Presentación visual de Carmen María Pérez', 'Visual introduction to Carmen María Pérez')} className="sticky top-[3.75rem] z-0 h-[calc(100svh-3.75rem)] overflow-hidden bg-white text-[#151515] md:top-[4.75rem] md:h-[calc(100svh-4.75rem)]">
      <Container className="relative h-full">
        <div className="relative isolate grid h-full w-full place-items-center">
          <div className="hero-marquee pointer-events-none absolute left-1/2 top-1/2 z-0 w-screen max-w-none -translate-x-1/2 -translate-y-1/2 overflow-hidden text-[#002FA7]" aria-hidden="true">
            <div className="hero-marquee-track">
              <span className="hero-marquee-copy">CARMEN MARÍA PÉREZ · UI/UX · WEB · VISUAL · </span>
              <span className="hero-marquee-copy">CARMEN MARÍA PÉREZ · UI/UX · WEB · VISUAL · </span>
            </div>
          </div>
          <div
            className="relative z-10 mx-auto w-[min(88vw,62svh,620px)]"
            onPointerEnter={(event) => {
              if (event.pointerType !== 'touch') showBubbles()
            }}
            onPointerDown={(event) => {
              if (event.pointerType === 'touch') showBubbles()
            }}
            onFocus={showBubbles}
          >
            <Collectible />
          </div>

          <nav
            aria-label={copy(language, 'Accesos a proyectos y currículum', 'Projects and CV links')}
            className={`hero-bubbles pointer-events-none absolute inset-0 z-20 ${bubblesVisible ? 'is-visible' : ''}`}
            inert={!bubblesVisible}
            onPointerEnter={showBubbles}
            onFocus={showBubbles}
          >
            <a
              href="#selected-work"
              onClick={(event) => {
                if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
                if (window.location.hash === '#selected-work') {
                  const projects = document.getElementById('selected-work')
                  if (projects) {
                    event.preventDefault()
                    projects.scrollIntoView({ block: 'start' })
                    projects.focus({ preventScroll: true })
                  }
                }
              }}
              className="hero-bubble hero-bubble-work pointer-events-auto"
            >
              <BubbleShape />
              <span className="hero-bubble-label">{copy(language, 'Ver proyectos', 'View projects')}</span>
            </a>
            {site.cv.available && (
              <a
                href={site.cv.href}
                download
                className="hero-bubble hero-bubble-cv pointer-events-auto"
              >
                <BubbleShape />
                <span className="hero-bubble-label">{copy(language, 'Descargar CV', 'Download CV')}</span>
              </a>
            )}
          </nav>
        </div>
      </Container>
    </section>
  )
}
