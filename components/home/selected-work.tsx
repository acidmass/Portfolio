'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useLanguage } from '@/components/language-provider'
import { copy, localizeProject, localizeProjectMedia } from '@/lib/i18n'
import { featuredProjects } from '@/lib/projects'
import { Container } from '../container'

export function SelectedWork() {
  const { language } = useLanguage()

  const projectCards = (accessible: boolean, iteration: number) => (
    <ul className="projects-loop-set" aria-hidden={accessible ? undefined : true} inert={!accessible}>
      {featuredProjects.map((source) => {
        const project = localizeProject(source, language)
        const cover = localizeProjectMedia(project.cover, language)
        return (
          <li key={`${iteration}-${project.slug}`} className="projects-loop-item">
            <Link
              href={`/projects/${project.slug}`}
              tabIndex={accessible ? undefined : -1}
              className="projects-loop-link group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#002FA7]"
              aria-label={copy(language, `Ver ${project.title}`, `View ${project.title}`)}
            >
              <div className="projects-loop-picture">
                {cover.src && (
                  <Image
                    src={cover.src}
                    alt={accessible ? cover.alt : ''}
                    fill
                    sizes="(max-width: 640px) 68vw, (max-width: 1024px) 38vw, 350px"
                    className={cover.fit === 'contain' ? 'object-contain' : 'object-cover'}
                  />
                )}
              </div>
              <div className="pt-3">
                <h3 className="text-base font-semibold tracking-tight md:text-lg">{project.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-[#686868]">{project.categories.slice(0, 2).join(' · ')}</p>
              </div>
            </Link>
          </li>
        )
      })}
    </ul>
  )

  return (
    <section id="selected-work" aria-labelledby="selected-title" className="overflow-hidden bg-white pb-20 pt-10 text-[#171717] md:pb-28 md:pt-12">
      <Container>
        <h2 id="selected-title" className="mb-10 text-3xl font-medium tracking-tight md:mb-12 md:text-5xl">
          {copy(language, 'Proyectos seleccionados', 'Selected work')}
        </h2>
      </Container>
      <div className="projects-loop-window" aria-label={copy(language, 'Proyectos seleccionados', 'Selected projects')}>
        <div className="projects-loop-track">
          <div className="projects-loop-half">
            {projectCards(true, 0)}
            {projectCards(false, 1)}
            {projectCards(false, 2)}
            {projectCards(false, 3)}
          </div>
          <div className="projects-loop-half" aria-hidden="true" inert>
            {projectCards(false, 4)}
            {projectCards(false, 5)}
            {projectCards(false, 6)}
            {projectCards(false, 7)}
          </div>
        </div>
      </div>
    </section>
  )
}
