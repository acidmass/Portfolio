'use client'

import { about, site } from '@/lib/site'
import { useLayoutEffect, useRef } from 'react'
import { useLanguage } from '@/components/language-provider'
import { copy } from '@/lib/i18n'
import Image from 'next/image'
import { Container } from '../container'

export function AboutTeaser() {
  const { language } = useLanguage()

  const statement = useRef<HTMLParagraphElement>(null)
  const initialAnchor = useRef(true)
  const section = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const root = section.current
    const panel = root?.firstElementChild
    const hero = root?.previousElementSibling
    if (!root || !(panel instanceof HTMLElement) || !(hero instanceof HTMLElement)) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    const clamp = (value: number) => Math.max(0, Math.min(1, value))
    function fade(start: number, end: number, progress: number) {
      const t = clamp((progress - start) / (end - start))
      return t * t * (3 - 2 * t)
    }

    const line = statement.current
    const words = Array.from(line?.querySelectorAll('span') ?? [])
    let lastLight = -1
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
      // Light the sentence in reading order as it reaches the centre of the screen.
      if (line) {
        const y = line.getBoundingClientRect().top
        const light = reduced.matches ? 1 : clamp((0.93 - y / window.innerHeight) / 0.55)
        if (light !== lastLight) {
          lastLight = light
          words.forEach((word, i) => {
            const start = 0.8 * i / words.length
            word.style.opacity = String(0.42 + 0.58 * fade(start, start + 0.2, light))
          })
        }
      }
      if (progress === 1 && lastProgress === 1) return
      lastProgress = progress
      panel.style.transform = offset ? `translateY(-${offset}px)` : ''
      panel.style.opacity = String(fade(0, 0.67, progress))
      panel.style.setProperty('--intro-opacity', String(fade(0.35, 0.84, progress)))
      panel.style.setProperty('--portrait-scale', String(0.88 + 0.12 * fade(0, 0.93, progress)))
      panel.style.pointerEvents = progress < 0.5 ? 'none' : 'auto'
      hero.inert = !reduced.matches && progress >= 0.5
      panel.inert = progress < 0.5
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(paint)
    }

    function measure() {
      if (!root || !(hero instanceof HTMLElement)) return
      lastProgress = -1
      header = parseFloat(getComputedStyle(hero).top) || 0
      distance = reduced.matches ? 0 : hero.offsetHeight
      paint()
    }

    const resize = new ResizeObserver(measure)
    resize.observe(hero)
    measure()
    if (initialAnchor.current && window.location.hash === '#sobre-mi' && window.scrollY === 0) {
      root.scrollIntoView({ block: 'start', behavior: 'instant' })
      paint()
    }
    initialAnchor.current = false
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
    <section ref={section} id="sobre-mi" tabIndex={-1} aria-labelledby="about-title" className="pointer-events-none relative z-10 isolate">
      <div className="pointer-events-auto bg-[#19191b] p-2 text-white md:p-4">
        <div
          className="relative isolate flex h-[clamp(32rem,75svh,60rem)] origin-center flex-col justify-end overflow-hidden rounded-2xl bg-[#e8e8e8] p-5 md:justify-center md:p-[4vw]"
          style={{ transform: 'scale(var(--portrait-scale, 1))' }}
        >
          <div className="absolute inset-0 -z-30 md:left-[27%]">
            <Image src={about.photo} alt={site.name} fill sizes="(min-width: 768px) 75vw, 100vw" className="object-cover object-[50%_33%] grayscale" />
          </div>
          <div aria-hidden="true" className="absolute inset-0 -z-20 bg-[linear-gradient(0deg,#002fa7_0%,#002fa7ed_15%,transparent_58%)] md:bg-[linear-gradient(90deg,#e8e8e8_27%,transparent_53%)]" />
          <div aria-hidden="true" className="absolute inset-0 -z-10 hidden bg-[radial-gradient(ellipse_85%_34%_at_54%_106%,#174bff_0%,#002fa7cc_44%,transparent_100%)] md:block" />
          <div className="opacity-[var(--intro-opacity,1)] md:text-[#131313]">
            <h1 id="about-title" className="text-[clamp(2rem,10vw,4.5rem)] font-medium uppercase leading-[0.94] tracking-[-0.075em] md:text-[5.1vw]">
              Carmen María<br />Pérez
            </h1>
            <p className="mt-5 font-mono text-xs uppercase leading-snug tracking-tight md:text-sm">
              {copy(language, 'Diseñadora web y UI/UX junior', 'Junior web and UI/UX designer')}<br/>
              {copy(language, site.location, 'Murcia · Spain')}
            </p>
            <div className="mt-2 flex gap-5 font-mono text-xs uppercase md:text-sm">
              <a className="inline-flex min-h-11 items-center underline underline-offset-4" href={site.linkedin}>LinkedIn</a>
              {site.cv.available && <a className="inline-flex min-h-11 items-center underline underline-offset-4" href={site.cv.href} download>{copy(language, 'Descargar CV', 'Download CV')}</a>}
            </div>
          </div>
        </div>

        <Container className="max-w-[1200px] py-14 md:py-[7vw]">
          <p ref={statement} className="max-w-[34ch] text-pretty text-[clamp(1.7rem,3.65vw,3.75rem)] font-medium uppercase leading-[1.06] tracking-[-0.055em]">
            {copy(language,
              '¿Qué ves primero al llegar a una pantalla? Estudié Historia del Arte y hoy uso la composición y la tipografía para guiar tu mirada.',
              'What catches your eye first on a screen? I studied art history and now use composition and typography to guide your gaze.',
            ).split(' ').map((word, index) => (
              <span key={index} className="motion-safe:transition-opacity motion-safe:duration-150">{word}{' '}</span>
            ))}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-between gap-5">
            <p className="max-w-[49ch] text-base leading-snug tracking-tight text-white/85 md:text-lg">
              {copy(language,
                'Me formé en Gráfica Interactiva en la Escuela de Arte de Murcia. Diseño y prototipo en Figma, y desarrollo webs con HTML, CSS, JavaScript y WordPress.',
                'I studied interactive graphic design at the Escuela de Arte de Murcia. I design and prototype in Figma and build websites with HTML, CSS, JavaScript and WordPress.',
              )}
            </p>
            <a href={`mailto:${site.email}`} className="inline-flex min-h-11 items-center rounded-full bg-[#002FA7] px-6 text-sm font-medium hover:bg-[#1546cf]">
              {copy(language, 'Hablemos', 'Let’s talk')}
            </a>
          </div>
          <details className="group mt-6 border-t border-white/25 pt-2">
            <summary className="flex min-h-12 w-full justify-between cursor-pointer list-none items-center gap-3 text-sm font-medium text-white hover:text-[#adc5ff] [&::-webkit-details-marker]:hidden">
              {copy(language, 'Experiencia y formación', 'Experience and education')}
              <span aria-hidden="true" className="text-xl font-normal group-open:rotate-45 motion-safe:transition-transform">+</span>
            </summary>
            <div className="mt-5 grid gap-6 pb-4 text-left text-sm leading-snug md:grid-cols-3 md:gap-10">
              <div>
                <h2 className="mb-3 font-semibold">{copy(language, 'Experiencia', 'Experience')}</h2>
                {about.experience.map(item => (
                  <p key={item.title} className="mt-2">{copy(language, item.title, item.titleEn)}<span className="block text-white/70">{item.detail}</span></p>
                ))}
              </div>
              <div>
                <h2 className="mb-3 font-semibold">{copy(language, 'Formación', 'Education')}</h2>
                {about.education.map(item => (
                  <p key={item.title} className="mt-2">{copy(language, item.title, item.titleEn)}<span className="block text-white/70">{copy(language, item.detail, item.detailEn)}</span></p>
                ))}
              </div>
              <div>
                <h2 className="mb-3 font-semibold">{copy(language, 'Herramientas', 'Tools')}</h2>
                <p>{about.tools.join(', ')}</p>
                <p className="mt-3 text-white/70">{copy(language, about.languages, about.languagesEn)}</p>
              </div>
            </div>
          </details>
        </Container>
      </div>
    </section>
  )
}
