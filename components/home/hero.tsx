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
      <Container className="relative flex flex-col items-center pb-14 pt-10 text-center md:pb-20 md:pt-16">
        <p className="eyebrow mb-4 text-[#002FA7]">
          {copy(language, 'Diseño web · UI/UX · Diseño visual', 'Web design · UI/UX · Visual design')}
        </p>
        <h1 id="hero-title" className="max-w-4xl text-balance text-3xl font-semibold leading-tight tracking-tight sm:text-4xl md:text-5xl">
          {copy(language, 'Soy Carmen María, diseñadora web y UI/UX junior.', 'I’m Carmen María, a junior web and UI/UX designer.')}
        </h1>
        <p className="mt-4 max-w-[660px] text-balance text-sm leading-relaxed text-[#515151] sm:text-base">
          {copy(
            language,
            'Diseño interfaces y experiencias web y también trabajo en su implementación. Combino Figma, diseño visual y desarrollo con HTML, CSS, JavaScript y WordPress.',
            'I design interfaces and web experiences and work on their implementation too. My practice combines Figma, visual design and development with HTML, CSS, JavaScript and WordPress.',
          )}
        </p>
        <p className="mt-4 text-xs font-medium text-[#686868] md:text-sm">
          {copy(language, 'Experiencia práctica en diseño y desarrollo web · Disponible para incorporación inmediata', 'Practical web design and development experience · Available to start immediately')}
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <Link href="#selected-work" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#002FA7] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#001F79]">
            {copy(language, 'Ver trabajos', 'View work')} <ArrowDownRight aria-hidden="true" size={16} />
          </Link>
          {site.cv.available && (
            <a href={site.cv.href} download className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#151515] px-5 py-2.5 text-sm font-semibold text-[#151515] transition-colors hover:border-[#002FA7] hover:text-[#002FA7]">
              {copy(language, 'Descargar CV', 'Download CV')} <Download aria-hidden="true" size={16} />
            </a>
          )}
        </div>

        <div className="relative isolate mt-8 grid min-h-[min(520px,65svh)] w-full place-items-center overflow-visible md:mt-12 md:min-h-[min(640px,73svh)]">
          <div className="hero-marquee pointer-events-none absolute left-1/2 top-1/2 z-0 w-screen max-w-none -translate-x-1/2 -translate-y-1/2 overflow-hidden text-[#002FA7]" aria-hidden="true">
            <div className="hero-marquee-track">
              <span className="hero-marquee-copy">CARMEN MARÍA PÉREZ · UI/UX · WEB · VISUAL · </span>
              <span className="hero-marquee-copy">CARMEN MARÍA PÉREZ · UI/UX · WEB · VISUAL · </span>
            </div>
          </div>
          <div className="relative z-10 mx-auto w-[min(80vw,52svh,490px)] md:w-[min(70vw,62svh,570px)]">
            <Collectible />
          </div>
        </div>
      </Container>
    </section>
  )
}
