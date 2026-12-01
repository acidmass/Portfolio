'use client'

import Link from 'next/link'
import { ArrowDownRight, Download } from 'lucide-react'
import { Collectible } from '@/components/collectible'
import { Container } from '@/components/container'
import { useLanguage } from '@/components/language-provider'
import { copy } from '@/lib/i18n'
import { site } from '@/lib/site'

export function Hero() {
  const { language } = useLanguage()

  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-white text-[#151515]">
      <Container className="relative flex flex-col items-center pb-16 pt-6 text-center md:pb-24 md:pt-10">
        <div className="relative isolate grid min-h-[min(780px,88svh)] w-full place-items-center overflow-visible sm:min-h-[min(900px,92svh)]">
          <div className="hero-marquee pointer-events-none absolute left-1/2 top-1/2 z-0 w-screen max-w-none -translate-x-1/2 -translate-y-1/2 overflow-hidden text-[#002FA7]" aria-hidden="true">
            <div className="hero-marquee-track">
              <span className="hero-marquee-copy">CARMEN MARÍA PÉREZ · UI/UX · WEB · VISUAL · </span>
              <span className="hero-marquee-copy">CARMEN MARÍA PÉREZ · UI/UX · WEB · VISUAL · </span>
            </div>
          </div>
          <div className="relative z-10 mx-auto w-[min(92vw,63svh,660px)]">
            <Collectible />
          </div>
        </div>

        <p className="eyebrow mb-3 mt-4 text-[#002FA7] md:mt-6">
          {copy(language, 'Diseño web · UI/UX · Diseño visual', 'Web design · UI/UX · Visual design')}
        </p>
        <h1 id="hero-title" className="max-w-3xl text-balance text-2xl font-semibold leading-tight tracking-tight md:text-4xl">
          {copy(language, 'Soy Carmen María, diseñadora web y UI/UX junior.', 'I’m Carmen María, a junior web and UI/UX designer.')}
        </h1>
        <p className="mt-3 max-w-[650px] text-balance text-sm leading-relaxed text-[#515151] sm:text-base">
          {copy(
            language,
            'Diseño interfaces y experiencias web, y también trabajo en su implementación con Figma, WordPress, HTML, CSS y JavaScript.',
            'I design interfaces and web experiences, and also work on their implementation using Figma, WordPress, HTML, CSS and JavaScript.',
          )}
        </p>
        <p className="mt-3 text-xs font-medium text-[#686868] md:text-sm">
          {copy(language, 'Experiencia práctica en diseño y desarrollo web · Incorporación inmediata', 'Practical web design and development experience · Available immediately')}
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Link href="#selected-work" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#002FA7] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#001F79]">
            {copy(language, 'Ver trabajos', 'View work')} <ArrowDownRight aria-hidden="true" size={16} />
          </Link>
          {site.cv.available && (
            <a href={site.cv.href} download className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#151515] px-5 py-2.5 text-sm font-semibold text-[#151515] transition-colors hover:border-[#002FA7] hover:text-[#002FA7]">
              {copy(language, 'Descargar CV', 'Download CV')} <Download aria-hidden="true" size={16} />
            </a>
          )}
        </div>
      </Container>
    </section>
  )
}
