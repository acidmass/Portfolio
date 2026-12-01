'use client'

import Link from 'next/link'
import { ArrowDownRight, Download } from 'lucide-react'
import { AssemblyIntro } from '@/components/home/assembly-intro'
import { Container } from '@/components/container'
import { useLanguage } from '@/components/language-provider'
import { copy } from '@/lib/i18n'
import { site } from '@/lib/site'

export function Hero() {
  const { language } = useLanguage()

  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-white text-[#151515]">
      <Container className="relative flex flex-col items-center pb-14 pt-2 text-center md:pb-24 md:pt-6">
        <div className="relative isolate grid min-h-[min(760px,85svh)] w-full place-items-center overflow-visible sm:min-h-[min(880px,90svh)] lg:min-h-[min(940px,94svh)]">
          <h1 id="hero-title" className="sr-only">{site.name}</h1>
          <div className="hero-marquee pointer-events-none absolute left-1/2 top-1/2 z-0 w-screen -translate-x-1/2 -translate-y-1/2 overflow-hidden text-[#002FA7]" aria-hidden="true">
            <div className="hero-marquee-track">
              <span className="hero-marquee-copy">CARMEN MARÍA PÉREZ · UI/UX · WEB · VISUAL · </span>
              <span className="hero-marquee-copy">CARMEN MARÍA PÉREZ · UI/UX · WEB · VISUAL · </span>
            </div>
          </div>
          <div className="relative z-10 mx-auto w-[min(98vw,620px)] sm:w-[min(88vw,740px)] lg:w-[min(75vw,820px)] xl:w-[min(69vw,870px)]">
            <AssemblyIntro />
          </div>
          <span className="pointer-events-none absolute bottom-4 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap text-[10px] font-medium uppercase tracking-[0.18em] text-[#555] sm:bottom-7" aria-hidden="true">
            {copy(language, 'Desliza para explorar', 'Drag to explore')}
          </span>
        </div>

        <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight md:mt-6 md:text-5xl">
          {copy(language, 'Hola, soy Carmen María', "Hi, I’m Carmen María")}
        </h2>
        <p className="mt-3 max-w-[620px] text-balance text-lg leading-[1.35] font-medium md:mt-5 md:text-xl">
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
