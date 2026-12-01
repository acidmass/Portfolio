'use client'

import { useLanguage } from '@/components/language-provider'
import { copy } from '@/lib/i18n'
import { featuredProjects } from '@/lib/projects'
import { ProjectRevealCard } from '@/components/project-reveal-card'
import { AtlasComingSoonCard } from '@/components/atlas-coming-soon-card'
import { Container } from '../container'

export function SelectedWork() {
  const { language } = useLanguage()

  const projectCards = (accessible: boolean, iteration: number) => (
    <ul className="projects-loop-set" aria-hidden={accessible ? undefined : true} inert={!accessible}>
      {featuredProjects.map((source) => (
        <li key={`${iteration}-${source.slug}`} className="projects-loop-item">
          <ProjectRevealCard
            source={source}
            accessible={accessible}
            sizes="(max-width: 640px) 84vw, (max-width: 1024px) 52vw, 520px"
          />
        </li>
      ))}
      <li className="projects-loop-item">
        <AtlasComingSoonCard sizes="(max-width: 640px) 84vw, (max-width: 1024px) 52vw, 520px" />
      </li>
    </ul>
  )

  return (
    <section id="selected-work" aria-labelledby="selected-title" className="overflow-hidden bg-[var(--portfolio-soft)] pb-20 pt-14 text-[var(--portfolio-ink)] md:pb-28 md:pt-20">
      <Container>
        <h2 id="selected-title" className="mb-9 text-3xl font-medium tracking-tight md:mb-12 md:text-5xl">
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
