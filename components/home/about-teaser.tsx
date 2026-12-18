'use client'

import Link from 'next/link'
import { useLayoutEffect, useRef } from 'react'
import { useLanguage } from '@/components/language-provider'
import { copy } from '@/lib/i18n'
import { SkillsReveal } from './skills-reveal'
import { InteractiveName } from './interactive-name'
import { Container } from '../container'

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
    const clamp = (value: number) => Math.max(0, Math.min(1, value))
    function fade(start: number, end: number, progress: number) {
      const t = clamp((progress - start) / (end - start))
      return t * t * (3 - 2 * t)
    }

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
      const white = fade(0, 0.53, progress)
      const title = fade(0.39, 0.73, progress)
      panel.style.transform = offset ? `translateY(-${offset}px)` : ''
      panel.style.backgroundColor = `rgba(255, 255, 255, ${white})`
      panel.style.setProperty('--intro-opacity', String(title))
      panel.style.setProperty('--role-opacity', String(fade(0.47, 0.81, progress)))
      panel.style.setProperty('--bio-opacity', String(fade(0.55, 0.89, progress)))
      panel.style.setProperty('--details-opacity', String(fade(0.64, 0.96, progress)))
      panel.style.pointerEvents = progress < 0.5 ? 'none' : 'auto'
      hero.inert = !reduced.matches && progress >= 0.5
      panel.inert = progress < 0.5
      if (details) details.inert = progress <= 0.64
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(paint)
    }

    function measure() {
      if (!root || !(hero instanceof HTMLElement)) return
      lastProgress = -1
      header = parseFloat(getComputedStyle(hero).top) || 0
      distance = reduced.matches ? 0 : hero.offsetHeight * 0.86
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
    <section ref={section} id="sobre-mi" aria-labelledby="about-title" className="pointer-events-none relative z-10 isolate text-[#355FC6] [&_button:focus-visible]:outline-current!">
      <div className="pointer-events-auto min-h-[calc(100svh-3.75rem)] bg-white md:min-h-[calc(100svh-4.75rem)]">
        <Container className="py-16 motion-safe:transition-opacity motion-safe:duration-200 opacity-[var(--intro-opacity,1)] md:py-24 lg:py-28">
          <p className="mb-9 text-sm font-medium tracking-tight md:mb-12">
            {copy(language, 'Sobre mí · Qué hago', 'About me · What I do')}
          </p>

          <div
            className="max-w-[1080px] space-y-[1em] text-pretty text-[clamp(1.75rem,4vw,4rem)] font-semibold leading-[1.13] tracking-[-0.045em]"
          >
            <h1 id="about-title">
              {copy(language, 'Soy ', 'I’m ')}<InteractiveName />.
            </h1>
            <p className="motion-safe:transition-opacity motion-safe:duration-200 opacity-[var(--role-opacity,1)]">
              {copy(language, 'Diseñadora web y UI/UX junior.', 'Junior web and UI/UX designer.')}
            </p>
            <p className="motion-safe:transition-opacity motion-safe:duration-200 opacity-[var(--bio-opacity,1)]">
              {copy(
                language,
                'Estudié Historia del Arte. Hoy diseño interfaces en Figma y las llevo a código.',
                'I studied art history. Today I design interfaces in Figma and bring them to life with code.',
              )}
            </p>
          </div>

          <div className="mt-10 motion-safe:transition-opacity motion-safe:duration-200 opacity-[var(--details-opacity,1)] md:mt-14">
            <Link
              href="/about"
              className="inline-flex min-h-11 items-center border-b border-current/60 text-sm font-semibold transition-colors hover:border-current focus-visible:outline-current"
            >
              {copy(language, 'Experiencia y formación', 'Experience and education')}
            </Link>
          </div>

          <div className="mt-12 motion-safe:transition-opacity motion-safe:duration-200 opacity-[var(--details-opacity,1)] border-t border-current/25 [&_li]:text-inherit! [&_li]:border-current/50! pt-8 md:mt-16 md:pt-10">
            <h2 className="mb-6 text-sm font-semibold tracking-tight md:mb-8">
              {copy(language, 'Habilidades', 'Skills')}
            </h2>
            <SkillsReveal />
          </div>
        </Container>
      </div>
    </section>
  )
}
