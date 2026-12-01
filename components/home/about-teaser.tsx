'use client'

import Link from 'next/link'
import { useLanguage } from '@/components/language-provider'
import { copy } from '@/lib/i18n'
import { SkillsReveal } from './skills-reveal'
import { Container } from '../container'

export function AboutTeaser() {
  const { language } = useLanguage()

  return (
    <section aria-labelledby="about-title" className="bg-[#002FA7] text-white">
      <Container className="py-16 md:py-24 lg:py-28">
        <p className="mb-9 text-sm font-semibold tracking-tight text-white md:mb-12">
          {copy(language, 'Sobre mí · Qué hago', 'About me · What I do')}
        </p>

        <h2
          id="about-title"
          className="max-w-[1080px] text-pretty text-[clamp(1.45rem,3.3vw,3.35rem)] font-semibold leading-[1.14] tracking-[-0.045em]"
        >
          {copy(
            language,
            'Diseño interfaces y experiencias web con criterio visual y conocimiento técnico. Aporto a los equipos una mirada interdisciplinar, atención al detalle y capacidad para convertir ideas en soluciones digitales.',
            'I design interfaces and web experiences with visual judgement and technical knowledge. I bring an interdisciplinary perspective, attention to detail and the ability to turn ideas into digital solutions to a team.',
          )}
        </h2>

        <div className="mt-8 flex flex-col gap-5 border-t border-white/35 pt-6 sm:flex-row sm:items-end sm:justify-between md:mt-12">
          <p className="max-w-2xl text-sm leading-relaxed text-white/85 md:text-base">
            {copy(
              language,
              'Diseñadora web y UI/UX junior, con experiencia en WordPress, Elementor, HTML, CSS y JavaScript.',
              'Junior web and UI/UX designer with experience in WordPress, Elementor, HTML, CSS and JavaScript.',
            )}
          </p>
          <Link
            href="/about"
            className="inline-flex min-h-11 shrink-0 items-center self-start border-b border-white/75 text-sm font-semibold text-white transition-colors hover:border-white focus-visible:outline-white sm:self-auto"
          >
            {copy(language, 'Experiencia y formación', 'Experience and education')}
          </Link>
        </div>

        <div className="mt-12 border-t border-white/35 pt-8 md:mt-16 md:pt-10">
          <h3 className="mb-6 text-sm font-semibold tracking-tight text-white md:mb-8">
            {copy(language, 'Habilidades', 'Skills')}
          </h3>
          <SkillsReveal />
        </div>
      </Container>
    </section>
  )
}
