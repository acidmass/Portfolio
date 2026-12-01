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
        <div className="relative isolate grid min-h-[min(760px,88svh)] w-full place-items-center sm:min-h-[min(860px,92svh)]">
          <div className="hero-marquee pointer-events-none absolute left-1/2 top-1/2 z-0 w-screen max-w-none -translate-x-1/2 -translate-y-1/2 overflow-hidden text-[#002FA7]" aria-hidden="true">
            <div className="hero-marquee-track">
              <span className="hero-marquee-copy">CARMEN MARÍA PÉREZ · UI/UX · WEB · VISUAL · </span>
              <span className="hero-marquee-copy">CARMEN MARÍA PÉREZ · UI/UX · WEB · VISUAL · </span>
            </div>
          </div>
          <div className="relative z-10 mx-auto w-[min(92vw,63svh,660px)]">
            <Collectible />
          </div>

          <nav
            aria-label={copy(language, 'Accesos a trabajos y currículum', 'Work and CV links')}
            className="absolute -bottom-7 right-0 z-20 flex flex-row items-center gap-6 text-right lg:bottom-auto lg:right-1 lg:top-1/2 lg:-translate-y-1/2 lg:flex-col lg:items-end lg:gap-6 2xl:right-8"
          >
            <Link
              href="#selected-work"
              className="border-b border-[#171717] pb-1 text-xs font-semibold tracking-tight transition-colors hover:border-[#002FA7] hover:text-[#002FA7] focus-visible:outline-[#002FA7] sm:text-sm"
            >
              {copy(language, 'Ver trabajos', 'View work')}
            </Link>
            {site.cv.available && (
              <a
                href={site.cv.href}
                download
                className="border-b border-[#171717] pb-1 text-xs font-semibold tracking-tight transition-colors hover:border-[#002FA7] hover:text-[#002FA7] focus-visible:outline-[#002FA7] sm:text-sm"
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
