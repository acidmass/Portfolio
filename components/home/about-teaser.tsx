'use client'

import Link from 'next/link'
import { Fragment, type CSSProperties } from 'react'
import './about-teaser.css'
import { useLanguage } from '@/components/language-provider'
import { copy } from '@/lib/i18n'
import { SkillsReveal } from './skills-reveal'
import { InteractiveName } from './interactive-name'
import { Container } from '../container'

function ReadingText({ text }: { text: string }) {
  return text.split(' ').map((word, index, words) => (
    <Fragment key={index}>
      {index > 0 && ' '}
      <span className="about-ink" style={{ '--ink-start': (index / words.length * 16) + '%' } as CSSProperties}>{word}</span>
    </Fragment>
  ))
}

export function AboutTeaser() {
  const { language } = useLanguage()

  return (
    <section id="sobre-mi" aria-labelledby="about-title" className="home-introduction relative z-10 isolate min-h-[calc(100svh-3.75rem)] scroll-mt-[3.75rem] md:min-h-[calc(100svh-4.75rem)] md:scroll-mt-[4.75rem]">
      <Container className="py-16 md:py-24 lg:py-28">
        <p className="mb-9 text-sm font-normal tracking-tight md:mb-12">
          <ReadingText text={copy(language, 'Sobre mí · Qué hago', 'About me · What I do')} />
        </p>

        <h1
          id="about-title"
          className="max-w-[1080px] text-pretty text-[clamp(1.75rem,4vw,4rem)] font-normal leading-[1.13] tracking-[-0.045em]"
        >
          <ReadingText text={copy(language, 'Soy ', 'I’m ')} /><InteractiveName />.
          <span className="mt-4 block md:mt-5">
            <ReadingText text={copy(
              language,
              'Diseñadora web y UI/UX junior que conecta el criterio visual con la implementación digital.',
              'A junior web and UI/UX designer connecting visual thinking with digital implementation.',
            )} />
          </span>
        </h1>

        <div className="mt-10 grid gap-8 pt-7 md:mt-14 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-8">
            <p className="max-w-[720px] text-base leading-relaxed md:text-lg">
              <ReadingText text={copy(
                language,
                'Diseño interfaces y experiencias web, y puedo llevarlas a código con HTML, CSS y JavaScript, además de trabajar con WordPress y Elementor. Integro herramientas de IA en mis flujos de diseño y desarrollo como apoyo para explorar, iterar y resolver problemas con criterio propio.',
                'I design interfaces and web experiences and can bring them to code with HTML, CSS and JavaScript, as well as work with WordPress and Elementor. I integrate AI tools into my design and development workflows to explore ideas, iterate and solve problems while applying my own judgement.',
              )} />
            </p>
            <p className="mt-5 max-w-[650px] text-sm leading-relaxed md:text-base">
              <ReadingText text={copy(
                language,
                'Aporto a un equipo una mirada interdisciplinar, atención al detalle y capacidad para colaborar entre diseño y tecnología.',
                'I bring an interdisciplinary perspective, attention to detail and the ability to collaborate across design and technology.',
              )} />
            </p>
          </div>
          <div className="flex flex-col items-start gap-4 md:col-span-4 md:items-end md:text-right">
            <p className="text-xs font-normal uppercase tracking-[0.12em]">
              <ReadingText text={copy(language, 'Diseño + desarrollo + IA', 'Design + development + AI')} />
            </p>
            <Link
              href="/about"
              className="inline-flex min-h-11 items-center border-b border-current text-sm font-normal transition-colors focus-visible:outline-current"
            >
              <span><ReadingText text={copy(language, 'Experiencia y formación', 'Experience and education')} /></span>
            </Link>
          </div>
        </div>

        <div className="mt-12 pt-8 md:mt-16 md:pt-10">
          <h2 className="mb-6 text-sm font-normal tracking-tight md:mb-8">
            <ReadingText text={copy(language, 'Habilidades', 'Skills')} />
          </h2>
          <SkillsReveal />
        </div>
      </Container>
    </section>
  )
}
