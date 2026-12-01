'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { useLanguage } from '@/components/language-provider'
import { copy, localizeProject, localizeProjectMedia } from '@/lib/i18n'
import { featuredProjects } from '@/lib/projects'
import { Container } from '../container'

export function SelectedWork() {
  const { language } = useLanguage()

  return (
    <section id="selected-work" aria-labelledby="selected-title" className="overflow-hidden bg-white text-[#171717]">
      <Container className="pb-24 pt-20 md:pb-36 md:pt-28">
        <h2 id="selected-title" className="text-balance text-4xl font-medium tracking-tight md:text-6xl">
          {copy(language, 'Proyectos seleccionados', 'Selected work')}
        </h2>

        <ol
          tabIndex={0}
          aria-label={copy(language, 'Proyectos seleccionados, desplazamiento horizontal', 'Selected work, horizontal scrolling')}
          className="project-blister-track relative mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto overscroll-x-contain pb-6 outline-offset-4 focus-visible:outline-2 focus-visible:outline-[#002FA7] md:mt-14 md:gap-8"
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
      </Container>
    </section>
  )
}
