'use client'

import { about, site } from '@/lib/site'
import { useLayoutEffect, useRef, useState } from 'react'
import { useLanguage } from '@/components/language-provider'
import { copy } from '@/lib/i18n'
import Image from 'next/image'
import { Container } from '../container'

export function AboutTeaser() {
  const { language } = useLanguage()

  const initialAnchor = useRef(true)
  const [colorPortrait, setColorPortrait] = useState(false)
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

  const label = 'mb-2 font-semibold'
  const fade = 'motion-safe:transition-opacity motion-safe:duration-200'

  return (
    <section ref={section} id="sobre-mi" tabIndex={-1} aria-labelledby="about-title" className="pointer-events-none relative z-10 isolate text-white">
      <div className="pointer-events-auto flex min-h-[calc(100svh-3.75rem)] items-center bg-[#002FA7] md:min-h-[calc(100svh-4.75rem)]">
        <Container className={`py-9 md:py-12 ${fade} opacity-[var(--intro-opacity,1)]`}>
          <div className="group grid grid-cols-2 items-start gap-x-4 gap-y-6 text-[clamp(0.875rem,1.15vw,1.05rem)] font-normal leading-[1.35] tracking-[-0.02em] md:grid-cols-3 md:gap-x-8 md:gap-y-8">
            <div className="col-span-2 text-pretty text-[clamp(1.55rem,3.05vw,2.95rem)] font-medium leading-[1.16] tracking-[-0.045em] md:col-start-2 md:row-start-1 md:self-center">
              <h1 id="about-title" className="inline">
                {copy(language, 'Soy ', 'I’m ')}
                <button
                  type="button"
                  aria-pressed={colorPortrait}
                  title={copy(language, 'Cambiar el color del retrato', 'Toggle portrait colour')}
                  onClick={() => setColorPortrait(value => !value)}
                  className="cursor-pointer underline decoration-[0.045em] underline-offset-[0.12em] focus-visible:outline-2"
                >Carmen María</button>
                <span className={`${fade} opacity-[var(--role-opacity,1)]`}>
                  {copy(language, ', diseñadora web y UI/UX junior en Murcia.', ', a junior web and UI/UX designer based in Murcia, Spain.')}
                </span>
              </h1>{' '}
              <p className={`inline ${fade} opacity-[var(--bio-opacity,1)]`}>
                {copy(language,
                  'Estudié Historia del Arte y Gráfica Interactiva. Diseño interfaces en Figma y las llevo a la web con código o WordPress.',
                  'I studied Art History and Interactive Graphic Design. I design interfaces in Figma and build them with code or WordPress.',
                )}
              </p>
            </div>

            <div className={`relative aspect-[4/5] w-full overflow-hidden bg-[#002FA7] md:col-start-1 md:row-start-1 md:aspect-square ${fade} opacity-[var(--role-opacity,1)]`}>
              <Image
                src={about.photo}
                alt="Carmen María Pérez"
                fill
                sizes="(min-width: 1440px) 430px, (min-width: 768px) 32vw, 46vw"
                className={`object-cover object-[50%_30%] ${colorPortrait ? '' : 'grayscale contrast-110 mix-blend-luminosity [@media(hover:hover)]:group-has-[button:hover]:mix-blend-normal [@media(hover:hover)]:group-has-[button:hover]:grayscale-0'}`}
              />
            </div>

            <div className={`flex flex-col self-stretch md:col-start-3 md:row-start-2 ${fade} opacity-[var(--details-opacity,1)]`}>
              <h2 className={label}>{copy(language, 'Herramientas', 'Tools')}</h2>
              <p>Figma, Illustrator, Photoshop, HTML, CSS, JavaScript, WordPress{copy(language, ' y ', ' and ')}Elementor.</p>
              {site.cv.available && (
                <a className="mt-auto inline-flex min-h-11 w-fit items-end pb-1 font-medium underline underline-offset-4" href={site.cv.href} download>
                  {copy(language, 'Descargar CV', 'Download CV')}
                </a>
              )}
            </div>

            <div className={`md:col-start-1 md:row-start-2 ${fade} opacity-[var(--details-opacity,1)]`}>
              <h2 className={label}>{copy(language, 'Experiencia', 'Experience')}</h2>
              <ul className="space-y-2">
                {about.experience.map(item => (
                  <li key={item.title}>
                    {copy(language, item.title, item.titleEn)}
                    <span className="block text-white/80">{item.detail}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className={`md:col-start-2 md:row-start-2 ${fade} opacity-[var(--details-opacity,1)]`}>
              <h2 className={label}>{copy(language, 'Formación', 'Education')}</h2>
              <ul className="space-y-2">
                <li>{copy(language, 'Gráfica Interactiva', 'Interactive Graphic Design')}<span className="block text-white/80">Escuela de Arte de Murcia</span></li>
                <li>{copy(language, 'Máster en Patrimonio y grado en Historia del Arte', 'Master’s in Heritage Studies and degree in Art History')}<span className="block text-white/80">Universidad de Murcia</span></li>
              </ul>
            </div>
          </div>
        </Container>
      </div>
    </section>
  )
}
