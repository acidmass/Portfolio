'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { useLanguage } from '@/components/language-provider'
import { copy, localizeProject, localizeProjectMedia } from '@/lib/i18n'
import { featuredProjects } from '@/lib/projects'
import { Container } from '../container'

export function SelectedWork() {
  const { language } = useLanguage()
  const track = useRef<HTMLOListElement>(null)
  const [active, setActive] = useState(0)

  useEffect(() => {
    const element = track.current
    if (!element) return
    const update = () => {
      const cards = Array.from(element.children) as HTMLElement[]
      if (!cards.length) return
      const x = element.scrollLeft + cards[0].offsetLeft
      const nearest = cards.reduce((best, card, index) =>
        Math.abs(card.offsetLeft - x) <
        Math.abs(cards[best].offsetLeft - x) ? index : best, 0)
      // offsetLeft can be relative to a positioned ancestor; comparing against scrollLeft
      // is safe here because the track itself is positioned.
      setActive(nearest)
    }
    element.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      element.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  const move = (direction: -1 | 1) => {
    const element = track.current
    if (!element) return
    const cards = Array.from(element.children) as HTMLElement[]
    const index = Math.max(0, Math.min(cards.length - 1, active + direction))
    if (cards[index]) {
      element.scrollTo({
        left: cards[index].offsetLeft - cards[0].offsetLeft,
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
      })
    }
    setActive(index)
  }

  return (
    <section id="selected-work" aria-labelledby="selected-title" className="overflow-hidden bg-white text-[#171717]">
      <Container className="pt-20 pb-24 md:pt-28 md:pb-36">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-3xl">
            <p className="eyebrow mb-5 text-[#002FA7]">{copy(language, 'Una selección de trabajos', 'A selection of work')}</p>
            <h2 id="selected-title" className="text-balance text-4xl font-medium tracking-tight md:text-6xl">
              {copy(language, 'Proyectos seleccionados', 'Selected work')}
            </h2>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-[#666] md:text-lg">
              {copy(language, 'Interfaces, identidad y experiencias digitales. Cada proyecto, una manera distinta de abordar el diseño.', 'Interfaces, identity and digital experiences. Each project explores a different approach to design.')}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/work" className="inline-flex min-h-11 items-center gap-1.5 border-b border-[#171717] text-sm font-medium hover:border-[#002FA7] hover:text-[#002FA7]">
              {copy(language, 'Todos los proyectos', 'All projects')} <ArrowUpRight aria-hidden="true" size={16} />
            </Link>
            {featuredProjects.length > 1 && (
              <div className="ml-3 flex gap-2">
                <button type="button" onClick={() => move(-1)} disabled={active === 0} aria-label={copy(language, 'Proyecto anterior', 'Previous project')} className="grid size-11 place-items-center rounded-full border border-[#d5d5d5] transition-colors hover:border-[#002FA7] hover:text-[#002FA7] disabled:cursor-not-allowed disabled:opacity-30">
                  <ArrowLeft size={18} aria-hidden="true" />
                </button>
                <button type="button" onClick={() => move(1)} disabled={active >= featuredProjects.length - 1} aria-label={copy(language, 'Proyecto siguiente', 'Next project')} className="grid size-11 place-items-center rounded-full border border-[#d5d5d5] transition-colors hover:border-[#002FA7] hover:text-[#002FA7] disabled:cursor-not-allowed disabled:opacity-30">
                  <ArrowRight size={18} aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        </div>

        <ol
          ref={track}
          aria-label={copy(language, 'Carrusel de proyectos', 'Projects carousel')}
          className="project-blister-track relative mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto overscroll-x-contain pb-6 md:mt-16 md:gap-8"
        >
          {featuredProjects.map((source) => {
            const project = localizeProject(source, language)
            const cover = localizeProjectMedia(project.cover, language)
            return (
              <li key={project.slug} className="w-[min(83vw,400px)] shrink-0 snap-start sm:w-[min(62vw,460px)] xl:w-[min(38vw,505px)]">
                <Link
                  href={`/projects/${project.slug}`}
                  aria-label={copy(language, `Explorar ${project.title}`, `Explore ${project.title}`)}
                  className="project-blister-card group relative flex h-full flex-col overflow-hidden rounded-[30px] border border-[#d6dbe2] bg-[#f7f8fa] p-3 shadow-[0_12px_42px_rgba(27,39,58,0.07)] outline-offset-4 transition-transform duration-500 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-[#002FA7] motion-reduce:transform-none sm:p-4"
                >
                  <div className="project-blister-chamber relative aspect-[4/4.5] overflow-hidden rounded-[23px] border border-white/80 bg-[#eef0f3] shadow-[inset_0_2px_8px_rgba(80,100,130,0.12),inset_0_-3px_7px_rgba(255,255,255,0.95)]">
                    {cover.src && (
                      <Image
                        src={cover.src}
                        alt={cover.alt}
                        fill
                        sizes="(max-width: 640px) 85vw, (max-width: 1280px) 60vw, 505px"
                        className={`project-blister-image transition-transform duration-700 ease-out group-hover:scale-[1.035] motion-reduce:transition-none ${cover.fit === 'contain' ? 'object-contain' : 'object-cover'}`}
                      />
                    )}
                    <span aria-hidden="true" className="project-blister-gloss pointer-events-none absolute inset-0 z-10 rounded-[inherit]" />
                    <span className="absolute inset-x-5 bottom-5 z-20 flex translate-y-2 items-center justify-between gap-2 rounded-full bg-[#002FA7] px-5 py-3 text-sm font-semibold text-white opacity-0 shadow-lg transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 max-md:translate-y-0 max-md:opacity-100 motion-reduce:transition-none">
                      {copy(language, 'Explorar proyecto', 'Explore project')}
                      <ArrowUpRight size={18} aria-hidden="true" />
                    </span>
                  </div>
                  <div className="relative z-20 flex flex-1 flex-col px-2 pb-3 pt-6 sm:px-3">
                    <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#002FA7]">{project.categories.join(' · ')}</p>
                    <h3 className="mt-3 text-3xl font-semibold leading-tight tracking-tight md:text-4xl">{project.title}</h3>
                    {project.description && <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-[#595f68] md:text-base">{project.description}</p>}
                  </div>
                </Link>
              </li>
            )
          })}
        </ol>
        <div className="mt-2 flex items-center justify-between text-xs font-medium text-[#686868]">
          <span>{copy(language, 'Desliza para descubrir', 'Swipe to explore')}</span>
          <span aria-live="polite" className="tabular-nums">{String(active + 1).padStart(2, '0')} / {String(featuredProjects.length).padStart(2, '0')}</span>
        </div>
      </Container>
    </section>
  )
}
