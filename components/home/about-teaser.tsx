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

    const panel = title.closest('div[data-profile]')
    const header = document.querySelector('header')
    if (!(panel instanceof HTMLElement)) return
    const actions = panel.querySelector<HTMLElement>('details')?.parentElement
    const words = Array.from(title.querySelectorAll('span'))
    const pills = Array.from(panel.querySelectorAll<HTMLElement>('.skills-reveal-pill'))
    let frame = 0
    let previous = -1
    let distance = 0

    const paint = () => {
      frame = 0
      const rect = path.getBoundingClientRect()
      const progress = distance ? Math.max(0, Math.min(1, -rect.top / distance)) : 1
      const bar = header?.offsetHeight ?? 0
      const overBlue = rect.bottom > bar && (distance ? progress > 0.348 : rect.top < bar)
      const mode = distance && progress > 0 && progress < 0.56 ? (overBlue ? 'edge' : 'clear') : overBlue ? 'blue' : ''
      if (header && header.dataset.profile !== mode) header.dataset.profile = mode
      if (progress === previous) return
      previous = progress

      const rise = Math.min(1, progress / 0.55)
      veil.style.transform = `translate3d(0, ${100 - rise * 201}%, 0)`
      hero.inert = distance > 0 && progress > 0.28
      panel.inert = progress < 0.32
      panel.style.pointerEvents = progress < 0.32 ? 'none' : 'auto'
      if (actions) actions.inert = progress < 0.81
      panel.style.opacity = String(ramp(progress, 0.285, 0.405))
      panel.style.transform = `translateY(${(1 - ramp(progress, 0.285, 0.56)) * 18}px)`
      panel.style.setProperty('--actions', String(ramp(progress, 0.78, 0.94)))
      words.forEach((word, i) => {
        const start = 0.305 + 0.405 * i / words.length
        word.style.opacity = String(0.4 + 0.6 * ramp(progress, start, start + 0.12))
      })
      pills.forEach((pill, i) => {
        const start = 0.65 + 0.19 * i / pills.length
        const amount = ramp(progress, start, start + 0.12)
        pill.style.opacity = String(amount)
        pill.style.transform = `translateY(${(1 - amount) * 9}px)`
      })
    }

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(paint)
    }
    const measure = () => {
      previous = -1
      distance = spacer.offsetHeight
      paint()
    }
    const resize = new ResizeObserver(measure)
    resize.observe(spacer)
    resize.observe(path)
    measure()
    window.addEventListener('scroll', schedule, { passive: true })
    return () => {
      resize.disconnect()
      window.removeEventListener('scroll', schedule)
      cancelAnimationFrame(frame)
      hero.inert = false
      if (header) delete header.dataset.profile
    }
  }, [language])

  const profile = copy(language,
    'Soy Carmen María Pérez, diseñadora web y UI/UX junior. Estudié Historia del Arte y Gráfica Interactiva. Hoy diseño interfaces en Figma y las llevo a código.',
    'I’m Carmen María Pérez, a junior web and UI/UX designer. I studied art history and interactive graphic design. Today I design interfaces in Figma and build them with code.',
  )

  return (
    <section aria-labelledby="about-title" className="pointer-events-none relative z-10 text-white [--bar:3.75rem] [--travel:108svh] md:[--bar:4.75rem] motion-reduce:[--travel:0px]">
      <noscript><style>{`
        section[aria-labelledby="about-title"] > div:first-of-type { margin-top: 0; --travel: 0px; background: #002FA7 }
        [data-profile] { opacity: 1; pointer-events: auto }
        [data-profile] .skills-reveal-pill { opacity: 1; transform: none }
      `}</style></noscript>
      <div ref={track} className="relative motion-safe:-mt-[100svh]">
        <div id="sobre-mi" tabIndex={-1} className="absolute top-[calc(var(--travel)+var(--bar))] h-px w-full outline-none motion-reduce:top-0" />
        <div className="relative isolate flex min-h-[100dvh] items-center overflow-clip pt-[var(--bar)] motion-safe:sticky motion-safe:top-0 motion-reduce:bg-[#002FA7]">
          <div
            ref={wave}
            aria-hidden="true"
            className="absolute inset-x-0 top-0 -z-10 h-[100dvh] will-change-transform after:absolute after:inset-x-0 after:top-[99%] after:h-[500%] after:bg-[#002FA7] motion-reduce:hidden"
            style={{
              transform: 'translate3d(0,100%,0)',
              background: 'radial-gradient(ellipse 104% 100% at 50% 100%, #002FA7 0%, #002FA7 51%, #002fa7f0 60%, #104be7ae 74%, #427aff45 87%, transparent 100%)',
            }}
          />
          <Container className="max-w-[1240px] py-8 md:py-12">
            <div data-profile="" className="pointer-events-auto motion-safe:opacity-0">
              <h1 ref={statement} id="about-title" aria-label={profile} className="text-pretty text-[clamp(1.55rem,7.3vw,3rem)] font-medium uppercase leading-[1.055] tracking-[-0.055em] md:text-[clamp(2rem,4vw,3.8rem)]">
                {profile.split(' ').map((word, index) => (
                  <span key={index}>{word}{' '}</span>
                ))}
              </h1>
              <div className="profile-skills mt-6 md:mt-9" role="group" aria-label={copy(language, 'Habilidades', 'Skills')}>
                <SkillsReveal />
              </div>
              <div className="mt-6 opacity-[var(--actions,1)] md:mt-9">
                <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
                  <p className="max-w-[37ch] text-base leading-snug tracking-tight md:text-xl">
                    {copy(language, 'Busco un equipo de diseño y desarrollo.', 'I’m looking to join a design and development team.')}
                  </p>
                  <div className="flex flex-wrap items-center gap-4 text-sm font-medium md:gap-6">
                    <a href={`mailto:${site.email}`} className="inline-flex min-h-11 items-center rounded-full bg-white px-5 text-[#002FA7] hover:bg-white/90">
                      {copy(language, 'Hablemos', 'Let’s talk')}
                    </a>
                    {site.cv.available && <a className="inline-flex min-h-11 items-center underline underline-offset-4" href={site.cv.href} download>{copy(language, 'Descargar CV', 'Download CV')}</a>}
                    <a className="inline-flex min-h-11 items-center underline underline-offset-4" href={site.linkedin}>LinkedIn</a>
                  </div>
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
              </div>
            </div>
          </Container>
        </div>
        <div ref={travel} aria-hidden="true" className="h-[var(--travel)]" />
      </div>
    </section>
  )
}
