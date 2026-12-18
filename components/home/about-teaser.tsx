'use client'

import { Fragment, useEffect, useRef } from 'react'
import Link from 'next/link'
import { useLanguage } from '@/components/language-provider'
import { copy } from '@/lib/i18n'
import { SkillsReveal } from './skills-reveal'
import { InteractiveName } from './interactive-name'
import { Container } from '../container'

function RevealText({ children }: { children: string }) {
  return children.split(' ').map((word, index) => (
    <Fragment key={index}>
      {index > 0 && ' '}<span data-about-word="">{word}</span>
    </Fragment>
  ))
}

export function AboutTeaser() {
  const { language } = useLanguage()

  const story = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const node = story.current
    if (!node) return

    const words = Array.from(node.querySelectorAll<HTMLElement>('[data-about-word]'))
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0

    function paint() {
      frame = 0
      if (!node || reduced.matches) return
      const { left, width } = node.getBoundingClientRect()
      const height = window.innerHeight
      const values = words.map((word) => {
        const rect = word.getBoundingClientRect()
        const across = (rect.left - left) / width
        const progress = (0.94 - rect.top / height - across * 0.1) / 0.16
        return (0.5 + 0.5 * Math.min(1, Math.max(0, progress))).toFixed(2)
      })
      words.forEach((word, index) => {
        word.style.opacity = values[index]
      })
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(paint)
    }

    function stop() {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      cancelAnimationFrame(frame)
      frame = 0
    }

    const observer = new IntersectionObserver(([entry]) => {
      stop()
      if (entry.isIntersecting && !reduced.matches) {
        window.addEventListener('scroll', schedule, { passive: true })
        window.addEventListener('resize', schedule)
        schedule()
      }
    })

    function configure() {
      stop()
      observer.disconnect()
      words.forEach((word) => word.style.removeProperty('opacity'))
      if (node && !reduced.matches) observer.observe(node)
    }

    configure()
    reduced.addEventListener('change', configure)
    return () => {
      stop()
      observer.disconnect()
      reduced.removeEventListener('change', configure)
    }
  }, [language])

  return (
    <section id="sobre-mi" aria-labelledby="about-title" className="relative z-10 isolate min-h-[calc(100svh-3.75rem)] scroll-mt-[3.75rem] bg-[#002FA7] text-white md:min-h-[calc(100svh-4.75rem)] md:scroll-mt-[4.75rem]">
      <Container className="py-16 md:py-24 lg:py-28">
        <p className="mb-9 text-sm font-medium tracking-tight text-white/80 md:mb-12">
          {copy(language, 'Sobre mí · Qué hago', 'About me · What I do')}
        </p>

        <div
          ref={story}
          className="max-w-[1080px] space-y-[1em] text-pretty text-[clamp(1.75rem,4vw,4rem)] font-semibold leading-[1.13] tracking-[-0.045em]"
        >
          <h1 id="about-title">
            {copy(language, 'Soy ', 'I’m ')}<InteractiveName />.
          </h1>
          <p>
            <RevealText>
              {copy(
                language,
                'Diseñadora web y UI/UX junior que conecta el criterio visual con la implementación digital.',
                'A junior web and UI/UX designer connecting visual thinking with digital implementation.',
              )}
            </RevealText>
          </p>
          <p>
            <RevealText>
              {copy(
                language,
                'Diseño interfaces y experiencias web, y puedo llevarlas a código con HTML, CSS y JavaScript, además de trabajar con WordPress y Elementor.',
                'I design interfaces and web experiences and can bring them to code with HTML, CSS and JavaScript, as well as work with WordPress and Elementor.',
              )}
            </RevealText>
          </p>
          <p>
            <RevealText>
              {copy(
                language,
                'Integro herramientas de IA en mis flujos de diseño y desarrollo como apoyo para explorar, iterar y resolver problemas con criterio propio.',
                'I integrate AI tools into my design and development workflows to explore ideas, iterate and solve problems while applying my own judgement.',
              )}
            </RevealText>
          </p>
          <p>
            <RevealText>
              {copy(
                language,
                'Aporto a un equipo una mirada interdisciplinar, atención al detalle y capacidad para colaborar entre diseño y tecnología.',
                'I bring an interdisciplinary perspective, attention to detail and the ability to collaborate across design and technology.',
              )}
            </RevealText>
          </p>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 md:mt-14">
          <p className="text-xs font-medium uppercase tracking-[0.12em] text-white/70">
            {copy(language, 'Diseño + desarrollo + IA', 'Design + development + AI')}
          </p>
          <Link
            href="/about"
            className="inline-flex min-h-11 items-center border-b border-white/70 text-sm font-semibold text-white transition-colors hover:border-white focus-visible:outline-white"
          >
            {copy(language, 'Experiencia y formación', 'Experience and education')}
          </Link>
        </div>

        <div className="mt-12 border-t border-white/35 pt-8 md:mt-16 md:pt-10">
          <h2 className="mb-6 text-sm font-semibold tracking-tight text-white md:mb-8">
            {copy(language, 'Habilidades', 'Skills')}
          </h2>
          <SkillsReveal />
        </div>
      </Container>
    </section>
  )
}
