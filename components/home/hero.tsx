'use client'

import Link from 'next/link'
import { Collectible } from '@/components/collectible'
import { Container } from '@/components/container'
import { useLanguage } from '@/components/language-provider'
import { copy } from '@/lib/i18n'
import { site } from '@/lib/site'

export function Hero() {
  const { language } = useLanguage()

  return (
    <section aria-label={copy(language, 'Presentación visual de Carmen María Pérez', 'Visual introduction to Carmen María Pérez')} className="relative isolate overflow-hidden bg-white text-[#151515]">
      <Container className="relative pb-10 pt-5 md:pb-16 md:pt-8">
        <div className="relative isolate grid min-h-[min(700px,82svh)] w-full place-items-center sm:min-h-[min(800px,88svh)]">
          <div className="hero-marquee pointer-events-none absolute left-1/2 top-1/2 z-0 w-screen max-w-none -translate-x-1/2 -translate-y-1/2 overflow-hidden text-[#002FA7]" aria-hidden="true">
            <div className="hero-marquee-track">
              <span className="hero-marquee-copy">CARMEN MARÍA PÉREZ · UI/UX · WEB · VISUAL · </span>
              <span className="hero-marquee-copy">CARMEN MARÍA PÉREZ · UI/UX · WEB · VISUAL · </span>
            </div>
          </div>
          <div className="relative z-10 mx-auto w-[min(84vw,56svh,570px)]">
            <Collectible />
          </div>

          <nav
            aria-label={copy(language, 'Accesos a proyectos y currículum', 'Projects and CV links')}
            className="hero-bubbles pointer-events-none absolute inset-0 z-20"
          >
            <Link
              href="#selected-work"
              className="hero-bubble hero-bubble-work pointer-events-auto"
            >
              {copy(language, 'Ver proyectos', 'View projects')}
            </Link>
            {site.cv.available && (
              <a
                href={site.cv.href}
                download
                className="hero-bubble hero-bubble-cv pointer-events-auto"
              >
                {copy(language, 'Descargar CV', 'Download CV')}
              </a>
            )}
          </nav>
        </div>
      </Container>
    </section>
  )
}
