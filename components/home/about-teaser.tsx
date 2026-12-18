'use client'

import { about, site } from '@/lib/site'
import { useLayoutEffect, useRef } from 'react'
import { useLanguage } from '@/components/language-provider'
import { copy } from '@/lib/i18n'
import { SkillsReveal } from './skills-reveal'
import { Container } from '../container'

function ramp(value: number, start: number, end: number) {
  const t = Math.max(0, Math.min(1, (value - start) / (end - start)))
  return t * t * (3 - 2 * t)
}

export function AboutTeaser() {
  const { language } = useLanguage()
  const track = useRef<HTMLDivElement>(null)
  const wave = useRef<HTMLDivElement>(null)
  const statement = useRef<HTMLHeadingElement>(null)
  const travel = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const path = track.current
    const veil = wave.current
    const title = statement.current
    const spacer = travel.current
    const hero = path?.parentElement?.previousElementSibling
    if (!path || !veil || !title || !spacer || !(hero instanceof HTMLElement)) return

    const words = Array.from(title.querySelectorAll('span'))
    let frame = 0
    let previous = -1
    let top = 0
    let distance = 0

    const paint = () => {
      frame = 0
      const progress = distance ? Math.max(0, Math.min(1, (top - path.getBoundingClientRect().top) / distance)) : 1
      if (previous === progress) return
      previous = progress

      // The soft edge clears the top before any type becomes visible.
      const rise = Math.min(1, progress / 0.49)
      veil.style.transform = `translate3d(0, ${100 - rise * 202}%, 0)`
      hero.inert = distance > 0 && progress > 0.27
      title.style.opacity = String(ramp(progress, 0.5, 0.58))
      const read = Math.max(0, (progress - 0.56) / 0.40)
      words.forEach((word, i) => {
        const start = 0.81 * i / words.length
        word.style.opacity = String(0.19 + 0.81 * ramp(read, start, start + 0.19))
      })
    }

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(paint)
    }
    const measure = () => {
      previous = -1
      top = parseFloat(getComputedStyle(hero).top) || 0
      distance = spacer.offsetHeight
      paint()
    }

    const resize = new ResizeObserver(measure)
    resize.observe(spacer)
    resize.observe(hero)
    measure()
    window.addEventListener('scroll', schedule, { passive: true })
    return () => {
      resize.disconnect()
      window.removeEventListener('scroll', schedule)
      cancelAnimationFrame(frame)
      hero.inert = false
    }
  }, [language])

  const profile = copy(language,
    'Soy Carmen María Pérez, diseñadora web y UI/UX junior. Vengo de la Historia del Arte y la Gráfica Interactiva. Diseño interfaces en Figma y las llevo a código.',
    'I’m Carmen María Pérez, a junior web and UI/UX designer. My background is in art history and interactive graphic design. I design interfaces in Figma and build them with code.',
  )

  return (
    <section aria-labelledby="about-title" className="pointer-events-none relative z-10 text-white [--bar:3.75rem] [--travel:155svh] md:[--bar:4.75rem] motion-reduce:[--travel:0px]">
      <noscript><style>{`
        section[aria-labelledby="about-title"] > div:first-of-type { margin-top: 0; --travel: 0px; background: #002FA7 }
        #about-title { opacity: 1 }
      `}</style></noscript>
      <div ref={track} className="pointer-events-none relative motion-safe:mt-[calc(var(--bar)-100svh)]">
        <div id="sobre-mi" tabIndex={-1} className="absolute top-[var(--travel)] h-px w-full outline-none" />
        <div className="relative isolate flex min-h-[calc(100svh-var(--bar))] items-center overflow-hidden motion-safe:sticky motion-safe:top-[var(--bar)] motion-reduce:bg-[#002FA7]">
          <div
            ref={wave}
            aria-hidden="true"
            className="absolute inset-0 -z-10 will-change-transform after:absolute after:inset-x-0 after:top-[99%] after:h-[110%] after:bg-[#002FA7] motion-reduce:hidden"
            style={{
              transform: 'translate3d(0,100%,0)',
              background: 'radial-gradient(ellipse 104% 100% at 50% 100%, #002FA7 0%, #002FA7 51%, #002FA7fc 57%, #002fa7c9 72%, #1748e060 84%, transparent 100%)',
            }}
          />
          <Container className="py-8">
            <h1 ref={statement} id="about-title" className="mx-auto max-w-[34ch] text-pretty text-[clamp(1.45rem,min(8.7vw,5.5svh),4.5rem)] font-medium uppercase leading-[1.035] tracking-[-0.06em] motion-safe:opacity-0 md:text-[min(4.05vw,7.4svh)]">
              {profile.split(' ').map((word, index) => (
                <span key={index}>{word}{' '}</span>
              ))}
            </h1>
          </Container>
        </div>
        <div ref={travel} aria-hidden="true" className="h-[var(--travel)]" />
      </div>
      <div className="pointer-events-auto relative bg-[#002FA7]">
        <Container className="max-w-[1200px] pb-12 md:pb-20">
          <div className="flex flex-wrap items-center justify-between gap-5">
            <p className="max-w-[45ch] text-base leading-snug tracking-tight text-white/85 md:text-lg">
              {copy(language,
                'Trabajo con HTML, CSS, JavaScript, WordPress y Elementor. Busco un equipo de diseño y desarrollo.',
                'I work with HTML, CSS, JavaScript, WordPress and Elementor. I’m looking to join a design and development team.',
              )}
            </p>
            <div className="flex flex-wrap items-center gap-5 text-sm font-medium">
              <a className="inline-flex min-h-11 items-center underline underline-offset-4" href={site.linkedin}>LinkedIn</a>
              {site.cv.available && <a className="inline-flex min-h-11 items-center underline underline-offset-4" href={site.cv.href} download>{copy(language, 'Descargar CV', 'Download CV')}</a>}
              <a href={`mailto:${site.email}`} className="inline-flex min-h-11 items-center rounded-full bg-white px-5 text-[#002FA7] hover:bg-white/90">
                {copy(language, 'Hablemos', 'Let’s talk')}
              </a>
            </div>
          </div>
          <div className="mt-7" role="group" aria-label={copy(language, 'Habilidades', 'Skills')}>
            <SkillsReveal />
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
