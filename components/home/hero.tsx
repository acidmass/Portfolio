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
        <div className="relative isolate w-full min-h-[480px] sm:min-h-[620px] lg:min-h-[720px]">
          <h1
            id="hero-title"
            className="hero-name-behind pointer-events-none absolute inset-x-0 top-[22%] z-0 mx-auto w-full font-bold uppercase text-[#151515] sm:top-[34%] lg:top-[31%]"
          >
            <span className="block whitespace-nowrap">CARMEN MARÍA</span>
            <span className="block whitespace-nowrap">PÉREZ</span>
          </h1>

          <div className="hero-figure relative z-20 mx-auto w-[min(76vw,310px)] pt-12 sm:w-[min(58vw,370px)] sm:pt-10 lg:w-[min(40vw,420px)] lg:pt-5">
            <Collectible />
          </div>

          <span aria-hidden="true" className="hero-floating-word absolute left-[1%] top-[12%] z-30 font-bold text-[#002FA7] sm:left-[7%] sm:top-[18%]">
            UI/UX
          </span>
          <span aria-hidden="true" className="hero-floating-word hero-floating-word-delay absolute right-[1%] top-[29%] z-30 font-bold text-[#002FA7] sm:right-[8%] sm:top-[27%]">
            WEB
          </span>
          <span aria-hidden="true" className="hero-floating-word hero-floating-word-delay-2 absolute bottom-[8%] left-[0%] z-30 font-bold text-[#002FA7] sm:bottom-[17%] sm:left-[8%]">
            VISUAL
          </span>
        </div>

        <p className="mt-1 max-w-[620px] text-balance text-lg leading-[1.35] font-medium md:mt-4 md:text-xl">
          {copy(
            language,
            'Diseño interfaces, webs y experiencias visuales con una mirada editorial, atención al detalle y conocimiento de desarrollo web.',
            'I design interfaces, websites and visual experiences with an editorial approach, attention to detail and web development expertise.'
          )}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3 md:mt-9">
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
