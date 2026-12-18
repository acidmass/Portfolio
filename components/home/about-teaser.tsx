'use client'

import { about, site } from '@/lib/site'
import { useLayoutEffect, useRef } from 'react'
import { useLanguage } from '@/components/language-provider'
import { copy } from '@/lib/i18n'
import Image from 'next/image'
import { Container } from '../container'

export function AboutTeaser() {
  const { language } = useLanguage()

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
      panel.style.transform = offset ? `translateY(-${offset}px)` : ''
      panel.style.opacity = String(fade(0, 0.67, progress))
      panel.style.setProperty('--intro-opacity', String(fade(0.35, 0.84, progress)))
      panel.style.setProperty('--bio-opacity', String(fade(0.46, 0.94, progress)))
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

  return (
    <section ref={section} id="sobre-mi" tabIndex={-1} aria-labelledby="about-title" className="pointer-events-none relative z-10 isolate">
      <div className="pointer-events-auto min-h-[calc(100svh-3.75rem)] md:min-h-[calc(100svh-4.75rem)] bg-[#f5f5f4] text-[#111]">
        <div className="relative grid h-[clamp(20rem,50vw,70svh)] grid-cols-[1fr_0.9fr_0.9fr_1fr] grid-rows-[1fr_1.85fr_1fr] gap-[clamp(4px,0.65vw,12px)] overflow-hidden bg-[#101010]">
          {[
            ['/projects/bruma/editorial.webp', 'col-span-2', 'scale-125 object-[50%_42%]'],
            ['/projects/dlab/identity.webp', 'col-span-2', 'scale-125'],
            [about.photo, '', 'object-[50%_34%]'],
            ['/projects/murcia-pedalea/cover.webp', 'col-span-2', ''],
            ['/projects/muebles-alvarez/cover.jpg', '', 'scale-125'],
            ['/projects/bruma/cover.jpg', 'col-span-2', 'scale-125'],
            ['/projects/dlab/cover.jpg', 'col-span-2', 'scale-125'],
          ].map(([src, span, crop]) => (
            <div key={src} className={`relative overflow-hidden rounded-[clamp(4px,0.7vw,14px)] ${span}`}>
              <Image src={src} alt={src === about.photo ? site.name : ''} fill sizes={span ? '60vw' : '33vw'} className={`object-cover ${crop}`} />
            </div>
          ))}
          <h1 id="about-title" className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-[3vw] bg-gradient-to-t from-black/75 to-transparent px-[3vw] pt-[3vw] pb-[1.7vw] whitespace-nowrap text-[min(9.2vw,17svh)] font-medium leading-none tracking-[-0.075em] text-white opacity-[var(--intro-opacity,1)] motion-safe:transition-opacity">
            <span>Carmen</span>{' '}
            <span aria-hidden="true" className="h-px flex-1 bg-white" />
            <span>María Pérez</span>
          </h1>
        </div>

        <Container className="pt-12 text-center opacity-[var(--bio-opacity,1)] motion-safe:transition-opacity md:pt-[5vw]">
          <p className="mx-auto max-w-[31ch] text-balance text-[clamp(1.45rem,3vw,3.2rem)] font-medium leading-[1.13] tracking-[-0.05em]">
            {copy(language,
              'Soy diseñadora web y UI/UX junior en Murcia. Estudié Historia del Arte y Gráfica Interactiva. Diseño interfaces en Figma y las convierto en webs con código o WordPress.',
              'I’m a junior web and UI/UX designer based in Murcia, Spain. I studied art history and interactive graphic design. I design interfaces in Figma and build websites with code or WordPress.',
            )}
          </p>
          <div className="mt-6 flex items-center justify-center gap-6 text-sm font-medium">
            <a href={`mailto:${site.email}`} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#002FA7] px-6 text-white transition-colors hover:bg-black">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-white" />
              {copy(language, 'Hablemos', 'Let’s talk')}
            </a>
            {site.cv.available && (
              <a href={site.cv.href} download className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-[#002FA7]">
                {copy(language, 'Descargar CV', 'Download CV')}
              </a>
            )}
          </div>
          <details className="group mx-auto mt-5 max-w-5xl">
            <summary className="mx-auto flex min-h-11 w-fit cursor-pointer list-none items-center gap-3 text-sm font-medium text-[#383838] hover:text-[#002FA7] [&::-webkit-details-marker]:hidden">
              {copy(language, 'Experiencia y formación', 'Experience and education')}
              <span aria-hidden="true" className="text-xl font-normal group-open:rotate-45 motion-safe:transition-transform">+</span>
            </summary>
            <div className="mt-5 grid gap-6 border-t border-black/20 pt-6 text-left text-sm leading-snug md:grid-cols-3 md:gap-10">
              <div>
                <h2 className="mb-3 font-semibold">{copy(language, 'Experiencia', 'Experience')}</h2>
                {about.experience.map(item => (
                  <p key={item.title} className="mt-2">{copy(language, item.title, item.titleEn)}<span className="block text-[#555]">{item.detail}</span></p>
                ))}
              </div>
              <div>
                <h2 className="mb-3 font-semibold">{copy(language, 'Formación', 'Education')}</h2>
                {about.education.map(item => (
                  <p key={item.title} className="mt-2">{copy(language, item.title, item.titleEn)}<span className="block text-[#555]">{copy(language, item.detail, item.detailEn)}</span></p>
                ))}
              </div>
              <div>
                <h2 className="mb-3 font-semibold">{copy(language, 'Herramientas', 'Tools')}</h2>
                <p>{about.tools.join(', ')}</p>
                <p className="mt-3 text-[#555]">{copy(language, about.languages, about.languagesEn)}</p>
              </div>
            </div>
          </details>
        </Container>
      </div>
    </section>
  )
}
