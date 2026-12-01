'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useCallback, useRef, useState } from 'react'
import { useLanguage } from '@/components/language-provider'
import { copy, localizeProject, localizeProjectMedia } from '@/lib/i18n'
import { featuredProjects } from '@/lib/projects'
import { Container } from '../container'

export function SelectedWork() {
  const { language } = useLanguage()
  const trackRef = useRef<HTMLOListElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)

  const updateActive = useCallback(() => {
    const track = trackRef.current
    if (!track) return

    const center = track.scrollLeft + track.clientWidth / 2
    const cards = Array.from(track.children) as HTMLElement[]
    let nearest = 0
    let minDistance = Infinity

    cards.forEach((card, index) => {
      const cardCenter = card.offsetLeft + card.offsetWidth / 2
      const distance = Math.abs(cardCenter - center)
      if (distance < minDistance) {
        minDistance = distance
        nearest = index
      }
    })

    setActiveIndex((previous) => previous === nearest ? previous : nearest)
  }, [])

  const handleKeyDown = (event: React.KeyboardEvent<HTMLOListElement>) => {
    if (event.target !== event.currentTarget || (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight')) return
    const track = trackRef.current
    const slides = track ? Array.from(track.children) as HTMLElement[] : []
    if (!track || !slides.length) return
    event.preventDefault()
    const next = Math.max(0, Math.min(slides.length - 1, activeIndex + (event.key === 'ArrowRight' ? 1 : -1)))
    const card = slides[next]
    track.scrollTo({
      left: card.offsetLeft + card.offsetWidth / 2 - track.clientWidth / 2,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    })
    setActiveIndex(next)
  }

  return (
    <section id="selected-work" aria-labelledby="selected-title" className="overflow-hidden bg-white py-24 text-[#171717] md:py-32">
      <Container>
        <h2 id="selected-title" className="mb-12 text-balance text-4xl font-medium tracking-tight md:mb-16 md:text-6xl">
          {copy(language, 'Proyectos seleccionados', 'Selected work')}
        </h2>
      </Container>

      <ol
        ref={trackRef}
        onScroll={updateActive}
        onKeyDown={handleKeyDown}
        tabIndex={0}
        aria-label={copy(language, 'Galería de proyectos, desplázate horizontalmente', 'Project gallery, scroll horizontally')}
        className="blister-carousel flex snap-x snap-mandatory items-stretch gap-5 overflow-x-auto overscroll-x-contain py-10 outline-offset-[-6px] focus-visible:outline-2 focus-visible:outline-[#002FA7] md:gap-9"
      >
        {featuredProjects.map((source, index) => {
          const project = localizeProject(source, language)
          const cover = localizeProjectMedia(project.cover, language)
          const position = index < activeIndex ? 'is-before' : index > activeIndex ? 'is-after' : 'is-active'

          return (
            <li
              key={project.slug}
              className="blister-slide w-[82vw] max-w-[410px] shrink-0 snap-center md:w-[40vw] md:max-w-[490px]"
            >
              <Link
                href={`/projects/${project.slug}`}
                className={`blister-card group relative block h-full rounded-[32px] outline-offset-4 focus-visible:outline-2 focus-visible:outline-[#002FA7] ${position}`}
                aria-label={copy(language, `Explorar ${project.title}`, `Explore ${project.title}`)}
              >
                <div className="blister-shell flex h-full flex-col">
                  <div className="blister-image">
                    {cover.src && (
                      <Image
                        src={cover.src}
                        alt={cover.alt}
                        fill
                        sizes="(max-width: 767px) 82vw, (max-width: 1225px) 40vw, 490px"
                        className={cover.fit === 'contain' ? 'object-contain' : 'object-cover'}
                      />
                    )}
                    <span className="blister-reflection" aria-hidden="true" />
                    <span className="blister-inner-edge" aria-hidden="true" />
                  </div>

                  <div className="blister-content flex flex-1 flex-col">
                    <p className="blister-category">{project.categories.join(' · ')}</p>
                    <h3 className="blister-title">{project.title}</h3>
                    {project.description && <p className="blister-description">{project.description}</p>}
                    <span className="blister-action mt-auto">
                      {copy(language, 'Explorar proyecto ↗', 'Explore project ↗')}
                    </span>
                  </div>
                </div>
              </Link>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
