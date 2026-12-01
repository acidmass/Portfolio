'use client'

import Link from 'next/link'
import { useLanguage } from '@/components/language-provider'
import { copy } from '@/lib/i18n'
import { Container } from '../container'

export function AboutTeaser() {
  const { language } = useLanguage()

  return (
    <section aria-labelledby="about-title" className="bg-[#ebebeb] text-[#171717]">
      <Container className="py-16 md:py-24 lg:py-28">
        <p className="mb-10 text-sm font-semibold tracking-tight md:mb-14">
          {copy(language, 'Sobre mí', 'About me')}
        </p>

        <h2
          id="about-title"
          className="max-w-[1080px] text-pretty text-[clamp(1.45rem,3.3vw,3.35rem)] font-semibold leading-[1.14] tracking-[-0.045em]"
        >
          {copy(
            language,
            'Diseño interfaces y experiencias web que unen claridad, criterio visual y conocimiento técnico. He trabajado en diseño y maquetación web con WordPress y Elementor, y desarrollo componentes con HTML, CSS y JavaScript.',
            'I design interfaces and web experiences that bring clarity, visual judgement and technical knowledge together. My experience includes web design and implementation with WordPress and Elementor, and building components with HTML, CSS and JavaScript.',
          )}
        </h2>

        <div className="mt-10 flex flex-col gap-6 border-t border-[#c7c7c7] pt-6 sm:flex-row sm:items-end sm:justify-between md:mt-14">
          <p className="max-w-2xl text-sm leading-relaxed text-[#555] md:text-base">
            {copy(
              language,
              'Mi formación en Gráfica Interactiva e Historia del Arte complementa mi trabajo con una mirada centrada en la composición, la información y la experiencia visual.',
              'My background in Interactive Graphic Design and Art History complements my work with an approach grounded in composition, information and visual experience.',
            )}
          </p>
          <Link
            href="/about"
            className="inline-flex min-h-11 shrink-0 items-center self-start border-b border-[#171717] text-sm font-semibold transition-colors hover:border-[#002FA7] hover:text-[#002FA7] sm:self-auto"
          >
            {copy(language, 'Experiencia y formación', 'Experience and education')}
          </Link>
        </div>
      </Container>
    </section>
  )
}
