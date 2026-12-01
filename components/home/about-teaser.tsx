'use client'

import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { useLanguage } from '@/components/language-provider'
import { copy } from '@/lib/i18n'
import { Container } from '../container'

export function AboutTeaser() {
  const { language } = useLanguage()

  return (
    <section aria-labelledby="about-title" className="border-t border-[#e7e7e7] bg-[#fafafa] text-[#171717]">
      <Container className="grid gap-y-10 py-24 md:grid-cols-12 md:gap-x-8 md:py-36 lg:py-44">
        <p className="eyebrow text-[#002FA7] md:col-span-3">
          {copy(language, 'Experiencia y enfoque', 'Experience and approach')}
        </p>

        <div className="md:col-span-9">
          <h2
            id="about-title"
            className="max-w-[920px] text-balance text-3xl font-medium leading-[1.12] tracking-tight sm:text-4xl md:text-5xl lg:text-6xl"
          >
            {copy(
              language,
              'Diseño con criterio visual y conocimiento técnico.',
              'Visual judgement meets practical web skills.'
            )}
          </h2>
          <div className="mt-12 grid gap-8 border-t border-[#dcdcdc] pt-9 md:mt-16 md:grid-cols-9 md:gap-10">
            <p className="max-w-xl text-base leading-relaxed text-[#454545] md:col-span-6 md:text-lg">
              {copy(
                language,
                'He trabajado en diseño y maquetación de páginas con WordPress y Elementor, adaptación responsive y componentes con HTML, CSS y JavaScript. Mi formación en Gráfica Interactiva e Historia del Arte complementa esa práctica con una base sólida de diseño visual.',
                'My professional experience includes designing and building pages with WordPress and Elementor, responsive layouts and components using HTML, CSS and JavaScript. Interactive Graphic Design and Art History complement that practice with a strong visual foundation.'
              )}
            </p>
            <div className="flex flex-col items-start justify-between gap-8 md:col-span-3">
              <p className="text-sm leading-relaxed text-[#666]">
                {copy(
                  language,
                  'Experiencia profesional en web · Formación en diseño interactivo y arte.',
                  'Professional web experience · Background in interactive design and art.'
                )}
              </p>
              <Link href="/about" className="group inline-flex min-h-11 items-center gap-2 border-b border-[#171717] pb-1 text-sm font-semibold transition-colors hover:border-[#002FA7] hover:text-[#002FA7]">
                {copy(language, 'Ver experiencia y formación', 'View experience and education')}
                <ArrowUpRight aria-hidden="true" size={17} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
