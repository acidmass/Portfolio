'use client'

import { about, site } from '@/lib/site'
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
      const blue = fade(0, 0.53, progress)
      const title = fade(0.39, 0.73, progress)
      panel.style.transform = offset ? `translateY(-${offset}px)` : ''
      panel.style.backgroundColor = `rgba(0, 47, 167, ${blue})`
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
    <section ref={section} id="sobre-mi" tabIndex={-1} aria-labelledby="about-title" className="pointer-events-none relative z-10 isolate text-white">
      <div className="pointer-events-auto min-h-[calc(100svh-3.75rem)] bg-[#002FA7] md:min-h-[calc(100svh-4.75rem)]">
        <Container className="pt-16 motion-safe:transition-opacity motion-safe:duration-200 opacity-[var(--intro-opacity,1)] md:pt-24 lg:pt-28">
          <div className="max-w-[1080px] space-y-[0.7em] text-pretty text-[clamp(1.75rem,4vw,4rem)] font-semibold leading-[1.13] tracking-[-0.045em]">
            <h1 id="about-title">
              {copy(language, 'Soy ', 'I’m ')}<InteractiveName />.
            </h1>
            <p className="opacity-[var(--role-opacity,1)] motion-safe:transition-opacity motion-safe:duration-200">
              {copy(language, 'Diseñadora web y UI/UX junior en Murcia.', 'Junior web and UI/UX designer based in Murcia, Spain.')}
            </p>
            <p className="opacity-[var(--bio-opacity,1)] motion-safe:transition-opacity motion-safe:duration-200">
              {copy(language,
                'Estudié Historia del Arte. Hoy aplico lo que aprendí sobre composición y ritmo visual para decidir qué se ve primero en una pantalla y cómo se recorre.',
                'I studied art history. Now I use what I learned about composition and visual rhythm to decide what people see first on a screen and how they move through it.',
              )}
            </p>
          </div>
          <div className="mt-12 grid gap-7 border-t border-white/40 pt-7 opacity-[var(--details-opacity,1)] motion-safe:transition-opacity motion-safe:duration-200 md:mt-16 md:grid-cols-2 md:gap-16">
            <p className="max-w-[42ch] text-lg leading-snug tracking-tight md:text-2xl">
              {copy(language,
                'En Figma organizo la navegación, diseño componentes y preparo prototipos. Después llevo las interfaces a código con HTML, CSS y JavaScript, o las construyo en WordPress con Elementor.',
                'In Figma, I map out navigation, design components and build prototypes. I then implement interfaces with HTML, CSS and JavaScript or build them in WordPress with Elementor.',
              )}
            </p>
            <div className="max-w-[42ch] text-lg leading-snug tracking-tight md:text-2xl">
              <p>{copy(language,
                'Busco un equipo en el que pueda trabajar junto a diseño y desarrollo, desde los primeros bocetos hasta la versión móvil de una web.',
                'I’m looking for a team where I can work alongside designers and developers, from the first sketches to the finished mobile experience.',
              )}</p>
              {site.cv.available && (
                <a className="mt-5 inline-flex min-h-11 items-center text-base font-semibold underline decoration-1 underline-offset-8" href={site.cv.href} download>
                  {copy(language, 'Descargar CV', 'Download CV')}
                </a>
              )}
            </div>
          </div>
          <div className="mt-12 pb-12 md:mt-20 md:pb-20">
            <h2 className="mb-6 text-3xl font-semibold tracking-[-0.04em] md:text-5xl">
              {copy(language, 'Habilidades', 'Skills')}
            </h2>
            <SkillsReveal />
          </div>
        </Container>
      </div>
    </section>
  )
}

// A continuous print-inspired transition from the blue introduction to the paper background.
function ProfileDivider() {
  return (
    <svg aria-hidden="true" viewBox="0 0 1200 180" preserveAspectRatio="none" className="block h-[clamp(5rem,15vw,15rem)] w-full bg-white">
      <defs>
        <pattern id="profile-dots" width="9" height="9" patternUnits="userSpaceOnUse">
          <circle cx="4.5" cy="4.5" r="2" fill="#91F5DD" />
        </pattern>
      </defs>
      <path fill="#002FA7" d="M0 0H1200V32Q920 2 620 60T0 54Z" />
      {Array.from({ length: 96 }, (_, i) => {
        const x = i * 12.5
        const height = Math.round(108 + 48 * Math.sin(i / 14) + 18 * Math.cos(i / 7))
        return <path key={i} fill="#002FA7" d={`M${x} 0h13Q${x + 12} ${height * 0.62} ${x + 5} ${height}Q${x + 2} ${height * 0.6} ${x} 0`} />
      })}
      <path fill="url(#profile-dots)" d="M0 0H820C530 4 380 155 0 58Z" />
    </svg>
  )
}

export function ProfileHistory() {
  const { language } = useLanguage()
  const heading = 'text-[clamp(2rem,4vw,4rem)] font-semibold leading-tight tracking-[-0.05em] text-[#002FA7]'
  const row = 'grid gap-6 border-t border-[#002FA7] py-10 md:grid-cols-[35%_1fr] md:gap-12 md:py-16'
  const title = 'text-pretty text-xl font-semibold leading-tight tracking-tight md:text-2xl'

  return (
    <div className="relative z-10 bg-white text-[#151515]">
      <ProfileDivider />
      <Container className="pt-10 pb-8 md:pt-20 md:pb-16">
        <section aria-labelledby="experience-title" className={row}>
          <h2 id="experience-title" className={heading}>{copy(language, 'Experiencia', 'Experience')}</h2>
          <ul className="divide-y divide-[#002FA7]/25">
            {about.experience.map((item) => (
              <li key={item.title} className="py-7 first:pt-0 last:pb-0">
                <h3 className={title}>{copy(language, item.title, item.titleEn)}</h3>
                <p className="mt-2 text-sm font-medium text-[#002FA7]">{item.detail}</p>
                <p className="mt-4 max-w-[62ch] leading-relaxed md:text-lg">{copy(language, item.description, item.descriptionEn)}</p>
              </li>
            ))}
          </ul>
        </section>
        <section aria-labelledby="education-title" className={row}>
          <h2 id="education-title" className={heading}>{copy(language, 'Formación', 'Education')}</h2>
          <div>
            <ul className="divide-y divide-[#002FA7]/25">
              {about.education.map((item) => (
                <li key={item.title} className="py-6 first:pt-0">
                  <h3 className={title}>{copy(language, item.title, item.titleEn)}</h3>
                  <p className="mt-2 text-sm font-medium text-[#002FA7]">{copy(language, item.detail, item.detailEn)}</p>
                </li>
              ))}
            </ul>
            <p className="border-t border-[#002FA7]/25 pt-6 font-medium">{copy(language, about.languages, about.languagesEn)}</p>
          </div>
        </section>
      </Container>
    </div>
  )
}
