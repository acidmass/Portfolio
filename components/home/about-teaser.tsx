'use client'

import Link from 'next/link'
import { Fragment, useLayoutEffect, useRef } from 'react'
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

  const section = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const root = section.current
    const panel = root?.firstElementChild
    const hero = root?.previousElementSibling
    if (!root || !(panel instanceof HTMLElement) || !(hero instanceof HTMLElement)) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    const details = panel.querySelector('a')
    const words = Array.from(panel.querySelectorAll<HTMLElement>('[data-about-word]'))
    const clamp = (value: number) => Math.max(0, Math.min(1, value))
    let lastProgress = -1
    let frame = 0
    let distance = 0
    let header = 0

    function paint() {
      frame = 0
      if (!root || !(panel instanceof HTMLElement) || !(hero instanceof HTMLElement)) return
      const top = root.getBoundingClientRect().top


      // Hold the panel in place until the fade and introduction are complete.
      const offset = reduced.matches ? 0 : Math.max(0, top - header)
      const progress = distance ? clamp(1 - offset / distance) : 1
      if (progress === 1 && lastProgress === 1) return
      lastProgress = progress
      const blue = clamp(progress / 0.4)
      const title = clamp((progress - 0.38) / 0.17)
      const reveal = clamp((progress - 0.51) / 0.42)
      panel.style.transform = offset ? `translateY(-${offset}px)` : ''
      panel.style.backgroundColor = `rgba(0, 47, 167, ${blue})`
      panel.style.setProperty('--intro-opacity', String(title))
      panel.style.setProperty('--details-opacity', String(clamp((progress - 0.82) / 0.11)))
      panel.style.pointerEvents = blue < 1 ? 'none' : 'auto'
      hero.inert = !reduced.matches && blue >= 1
      panel.inert = title === 0
      if (details) details.inert = progress <= 0.82

      words.forEach((word, index) => {
        const step = index / words.length
        word.style.opacity = String(clamp((reveal - step * 0.78) / 0.22))
      })
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(paint)
    }

    function measure() {
      if (!root || !(hero instanceof HTMLElement)) return
      lastProgress = -1
      header = parseFloat(getComputedStyle(hero).top) || 0
      distance = reduced.matches ? 0 : hero.offsetHeight * 0.72
      root.style.marginTop = reduced.matches ? '' : `${distance - hero.offsetHeight}px`
      paint()
    }

    const resize = new ResizeObserver(measure)
    resize.observe(hero)
    measure()
    window.addEventListener('scroll', schedule, { passive: true })
    reduced.addEventListener('change', measure)
    return () => {
      resize.disconnect()
      window.removeEventListener('scroll', schedule)
      reduced.removeEventListener('change', measure)
      cancelAnimationFrame(frame)
      hero.inert = false
    }
  }, [language])

  return (
    <section ref={section} id="sobre-mi" aria-labelledby="about-title" className="pointer-events-none relative z-10 isolate text-white">
      <div className="pointer-events-auto min-h-[calc(100svh-3.75rem)] bg-[#002FA7] md:min-h-[calc(100svh-4.75rem)]">
        <Container className="py-16 opacity-[var(--intro-opacity,1)] md:py-24 lg:py-28">
          <p className="mb-9 text-sm font-medium tracking-tight text-white/80 md:mb-12">
            {copy(language, 'Sobre mí · Qué hago', 'About me · What I do')}
          </p>

          <div
            className="max-w-[1080px] space-y-[1em] text-pretty text-[clamp(1.75rem,4vw,4rem)] font-semibold leading-[1.13] tracking-[-0.045em]"
          >
            <h1 id="about-title">
              {copy(language, 'Soy ', 'I’m ')}<InteractiveName />.
            </h1>
            <p>
              <RevealText>
                {copy(language, 'Diseñadora web y UI/UX junior.', 'Junior web and UI/UX designer.')}
              </RevealText>
            </p>
            <p>
              <RevealText>
                {copy(
                  language,
                  'Estudié Historia del Arte. Hoy diseño interfaces en Figma y las llevo a código.',
                  'I studied art history. Today I design interfaces in Figma and bring them to life with code.',
                )}
              </RevealText>
            </p>
          </div>

          <div className="mt-10 opacity-[var(--details-opacity,1)] md:mt-14">
            <Link
              href="/about"
              className="inline-flex min-h-11 items-center border-b border-white/70 text-sm font-semibold text-white transition-colors hover:border-white focus-visible:outline-white"
            >
              {copy(language, 'Experiencia y formación', 'Experience and education')}
            </Link>
          </div>

          <div className="mt-12 opacity-[var(--details-opacity,1)] border-t border-white/35 pt-8 md:mt-16 md:pt-10">
            <h2 className="mb-6 text-sm font-semibold tracking-tight text-white md:mb-8">
              {copy(language, 'Habilidades', 'Skills')}
            </h2>
            <SkillsReveal />
          </div>
        </Container>
      </div>
    </section>
  )
}
