'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useLanguage } from '@/components/language-provider'
import { copy, localizeProject, localizeProjectMedia } from '@/lib/i18n'
import { featuredProjects } from '@/lib/projects'
import { Container } from '../container'

const atlasCover = 'https://d2ol7oe51mr4n9.cloudfront.net/user_3LHNM35raC7yuQ1G3eAs23gQNfo/a5f8006a-9c0e-406a-bacd-bd93b6fa9de7.jpg'

export function SelectedWork() {
  const { language } = useLanguage()

  return (
    <section id="selected-work" tabIndex={-1} aria-labelledby="selected-title" className="relative z-20 bg-[var(--portfolio-soft)] text-[var(--portfolio-ink)]">
      <Container className="py-16 md:py-24">
        <p className="mb-5 text-xs font-medium uppercase tracking-[.12em] text-[#002FA7]">
          {copy(language, 'Una selección de mi trabajo', 'A selection of my work')}
        </p>
        <h2 id="selected-title" className="max-w-3xl text-4xl font-semibold leading-[1.08] tracking-[-.04em] md:text-6xl">
          {copy(language, 'Proyectos seleccionados', 'Selected work')}
        </h2>
        <p className="mt-5 max-w-lg text-sm leading-relaxed text-[#555] md:text-base">
          {copy(language, 'Desplázate para explorar cada proyecto.', 'Scroll to explore each project.')}
        </p>
      </Container>

      <ol className="relative">
        {featuredProjects.map((source, index) => {
          const project = localizeProject(source, language)
          const cover = localizeProjectMedia(project.cover, language)
          return (
            <li
              key={project.slug}
              className="project-stack-panel sticky top-[3.75rem] h-[calc(100svh-3.75rem)] min-h-[420px] md:top-[4.75rem] md:h-[calc(100svh-4.75rem)]"
              style={{ zIndex: index + 1 }}
            >
              <Link
                href={`/projects/${project.slug}`}
                aria-label={copy(language, `Explorar proyecto ${project.title}`, `Explore project ${project.title}`)}
                className="project-stack-link group relative flex h-full w-full items-end overflow-hidden bg-[#10141a] text-white focus-visible:outline-4 focus-visible:outline-offset-[-6px] focus-visible:outline-white"
              >
                {cover.src && (
                  <Image
                    src={cover.src}
                    alt={cover.alt}
                    fill
                    sizes="100vw"
                    className={cover.fit === 'contain' ? 'object-contain' : 'object-cover'}
                  />
                )}
                <span aria-hidden="true" className="project-stack-shade absolute inset-0 bg-gradient-to-t from-[#07101e]/95 via-[#07101e]/45 to-transparent" />
                <span className="relative z-10 block w-full px-5 pb-12 pt-28 sm:px-10 md:px-[clamp(2rem,7vw,8rem)] md:pb-20">
                  <span className="mb-3 block text-xs font-semibold uppercase tracking-[.16em] text-white/85">
                    {project.categories.slice(0, 2).join(' · ')}
                  </span>
                  <span className="block max-w-[1050px] text-[clamp(2.8rem,8vw,7.5rem)] font-semibold leading-[.99] tracking-[-.06em]">
                    {project.title}
                  </span>
                  {project.description && (
                    <span className="mt-5 block max-w-[640px] text-base leading-relaxed text-white/95 md:mt-7 md:text-xl">
                      {project.description}
                    </span>
                  )}
                  <span className="mt-7 inline-flex min-h-11 items-center border-b border-white/85 text-sm font-semibold md:mt-9">
                    {copy(language, 'Explorar proyecto', 'Explore project')}
                  </span>
                </span>
              </Link>
            </li>
          )
        })}
        <li
          className="project-stack-panel sticky top-[3.75rem] h-[calc(100svh-3.75rem)] min-h-[420px] md:top-[4.75rem] md:h-[calc(100svh-4.75rem)]"
          style={{ zIndex: featuredProjects.length + 1 }}
        >
          <div className="relative flex h-full w-full items-end overflow-hidden bg-[#141414] text-white">
            <Image
              src={atlasCover}
              alt={copy(language, 'ATLAS presentado en un portátil sobre un paisaje de rocas oscuras', 'ATLAS on a laptop among dark rocks')}
              fill
              sizes="100vw"
              unoptimized
              className="object-cover"
            />
            <span aria-hidden="true" className="project-stack-shade absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
            <span className="absolute right-5 top-6 z-10 rounded-full border border-white/70 bg-black/55 px-4 py-2 text-xs font-semibold text-white backdrop-blur-sm sm:right-10 sm:top-10">
              {copy(language, 'Próximamente', 'Coming soon')}
            </span>
            <span className="relative z-10 block w-full px-5 pb-12 pt-28 sm:px-10 md:px-[clamp(2rem,7vw,8rem)] md:pb-20">
              <span className="mb-3 block text-xs font-semibold uppercase tracking-[.16em] text-white/85">
                {copy(language, 'Atlas botánico · Experiencia digital', 'Botanical atlas · Digital experience')}
              </span>
              <span className="block text-[clamp(3rem,9vw,8rem)] font-semibold leading-none tracking-[-.06em]">ATLAS</span>
              <span className="mt-5 block max-w-[620px] text-base leading-relaxed text-white/95 md:mt-7 md:text-xl">
                {copy(language, 'Un atlas botánico interactivo que explora la relación entre diseño, documentación y usos terapéuticos de las plantas.', 'An interactive botanical atlas exploring design, documentation and the therapeutic uses of plants.')}
              </span>
            </span>
          </div>
        </li>
      </ol>
    </section>
  )
}
