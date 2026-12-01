'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useCallback, useEffect, useRef, useState } from 'react'
import { useLanguage } from '@/components/language-provider'
import { copy, localizeProject, localizeProjectMedia } from '@/lib/i18n'
import { featuredProjects } from '@/lib/projects'
import { Container } from '../container'

export function SelectedWork() {
  const { language } = useLanguage()
  const trackRef = useRef<HTMLOListElement>(null)
  const [activeIndex, setActiveIndex] = useState(featuredProjects.length > 2 ? 1 : 0)
  const starting = useRef(true)

  const centerCard = useCallback((index: number, behavior: ScrollBehavior = 'smooth') => {
    const track = trackRef.current
    const card = track?.children[index] as HTMLElement | undefined
    if (!track || !card) return
    track.scrollTo({
      left: card.offsetLeft + card.offsetWidth / 2 - track.clientWidth / 2,
      behavior,
    })
  }, [])

  useEffect(() => {
    if (!starting.current) return
    starting.current = false
    // Open with one complete hero piece and two partial surrounding objects.
    const index = featuredProjects.length > 2 ? 1 : 0
    centerCard(index, 'instant')
  }, [centerCard])

  const updateActive = useCallback(() => {
    const track = trackRef.current
    if (!track) return
    const center = track.scrollLeft + track.clientWidth / 2
    const cards = Array.from(track.children) as HTMLElement[]
    let nearest = 0
    let minDistance = Infinity
    cards.forEach((card, index) => {
      const distance = Math.abs(card.offsetLeft + card.offsetWidth / 2 - center)
      if (distance < minDistance) {
        nearest = index
        minDistance = distance
      }
    })
    setActiveIndex(previous => previous === nearest ? previous : nearest)
  }, [])

  const handleKeyDown = (event: React.KeyboardEvent<HTMLOListElement>) => {
    if (event.target !== event.currentTarget) return
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
    event.preventDefault()
    const index = Math.max(0, Math.min(featuredProjects.length - 1, activeIndex + (event.key === 'ArrowRight' ? 1 : -1)))
    centerCard(index, window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth')
    setActiveIndex(index)
  }

  return (
    <section id="selected-work" aria-labelledby="selected-title" className="sculpture-gallery overflow-hidden bg-white text-[#171717]">
      <Container className="pt-20 md:pt-28">
        <h2 id="selected-title" className="text-balance text-4xl font-medium tracking-tight md:text-6xl">
          {copy(language, 'Proyectos seleccionados', 'Selected work')}
        </h2>
      </Container>

      <ol
        ref={trackRef}
        onScroll={updateActive}
        onKeyDown={handleKeyDown}
        tabIndex={0}
        aria-label={copy(language, 'Galería de proyectos, desplázate horizontalmente', 'Project gallery, scroll horizontally')}
        className="sculpture-track relative flex snap-x snap-mandatory items-center overflow-x-auto overscroll-x-contain outline-offset-[-6px] focus-visible:outline-2 focus-visible:outline-[#002FA7]"
      >
        {featuredProjects.map((source, index) => {
          const project = localizeProject(source, language)
          const cover = localizeProjectMedia(project.cover, language)
          const distance = index - activeIndex
          const position = distance === 0 ? 'is-center' : distance < 0 ? 'is-left' : 'is-right'

          return (
            <li
              key={project.slug}
              className={`sculpture-slide relative shrink-0 snap-center ${position}`}
              style={{ zIndex: Math.max(1, featuredProjects.length - Math.abs(distance)) }}
            >
              <Link
                href={`/projects/${project.slug}`}
                aria-label={copy(language, `Explorar ${project.title}`, `Explore ${project.title}`)}
                className="sculpture-object group relative block h-full rounded-[34px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#002FA7]"
              >
                <div className="sculpture-shadow" aria-hidden="true" />
                <div className="sculpture-backplate" aria-hidden="true" />
                <div className="sculpture-shell">
                  <div className="sculpture-picture">
                    {cover.src && (
                      <Image
                        src={cover.src}
                        alt={cover.alt}
                        fill
                        sizes="(max-width: 767px) 80vw, (max-width: 1280px) 55vw, 550px"
                        className={cover.fit === 'contain' ? 'object-contain' : 'object-cover'}
                      />
                    )}
                    <span className="sculpture-glaze" aria-hidden="true" />
                    <span className="sculpture-rim" aria-hidden="true" />
                  </div>
                  <div className="sculpture-label">
                    <p className="sculpture-field">{project.categories.slice(0, 2).join(' · ')}</p>
                    <h3 className="sculpture-name">{project.title}</h3>
                    {project.description && <p className="sculpture-summary">{project.description}</p>}
                    <span className="sculpture-explore">
                      {copy(language, 'Explorar proyecto ↗', 'Explore project ↗')}
                    </span>
                  </div>
                  <span className="sculpture-sheen" aria-hidden="true" />
                </div>
              </Link>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
