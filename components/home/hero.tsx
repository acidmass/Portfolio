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
      <Container className="relative flex flex-col items-center pb-16 pt-12 text-center md:pb-24 md:pt-16">
        <div className="relative flex w-full max-w-[880px] items-center justify-center">
          <span
            aria-hidden="true"
            className="hero-floating-word absolute left-0 top-[20%] z-10 text-[clamp(1.1rem,3.8vw,2.7rem)] font-semibold tracking-[-0.025em] text-[#002FA7] sm:left-[5%]"
          >
            UI/UX
          </span>
          <span
            aria-hidden="true"
            className="hero-floating-word hero-floating-word-delay absolute right-0 top-[32%] z-10 text-[clamp(1.1rem,3.8vw,2.7rem)] font-semibold tracking-[-0.025em] text-[#002FA7] sm:right-[6%]"
          >
            WEB
          </span>
          <span
            aria-hidden="true"
            className="hero-floating-word hero-floating-word-delay-2 absolute bottom-[14%] left-[3%] z-10 text-[clamp(1rem,3.2vw,2.3rem)] font-semibold tracking-[-0.025em] text-[#002FA7] sm:left-[12%]"
          >
            VISUAL
          </span>
          <div className="relative z-0 w-full max-w-[370px] sm:max-w-[440px]">
            <Collectible />
          </div>
        </div>

        <h1
          id="hero-title"
          aria-label={site.name}
          className="relative z-10 mt-0 max-w-[1200px] font-bold uppercase leading-[0.88] tracking-[-0.035em] text-[clamp(3.2rem,10vw,8.5rem)]"
        >
          <span aria-hidden="true" className="block">CARMEN MARÍA</span>
          <span aria-hidden="true" className="block">PÉREZ</span>
        </h1>

        <p className="mt-8 max-w-[650px] text-balance text-lg leading-relaxed md:mt-10 md:text-[1.4rem] md:leading-snug">
          {copy(
            language,
            'Diseño interfaces, webs y experiencias visuales con una mirada editorial, atención al detalle y conocimiento de desarrollo web.',
            'I design interfaces, websites and visual experiences with an editorial approach, attention to detail and web development expertise.'
          )}
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-3 md:mt-10">
          <Link
            href="#selected-work"
            className="inline-flex min-h-12 items-center gap-3 rounded-full bg-[#002FA7] px-6 py-3 font-semibold text-white transition-colors hover:bg-[#001F79]"
          >
            {copy(language, 'Ver proyectos', 'Explore projects')}
            <ArrowDownRight aria-hidden="true" size={18} />
          </Link>
          {site.cv.available && (
            <a
              href={site.cv.href}
              download
              className="inline-flex min-h-12 items-center gap-3 rounded-full border border-[#151515] px-6 py-3 font-semibold text-[#151515] transition-colors hover:border-[#002FA7] hover:text-[#002FA7]"
            >
              {copy(language, 'Descargar CV', 'Download CV')}
              <Download aria-hidden="true" size={18} />
            </a>
          )}
        </div>
      </Container>
    </section>
  )
}
