import { pageMetadata } from '@/lib/page-metadata'
import Link from 'next/link'
import { Container } from '@/components/container'
import { ProjectImage } from '@/components/project-image'
import { LocalizedText } from '@/components/localized-text'
import { projects } from '@/lib/projects'

export const metadata = pageMetadata('/work', 'Proyectos de UI/UX, web y diseño visual', 'Selección de proyectos de Carmen María Pérez: movilidad ciclista en Murcia Pedalea, edición digital en BRUMA e identidad visual en DLAB.')

export default function WorkPage() {
  return (
    <>
      <section className="bg-[#002FA7] text-white">
        <Container className="pb-14 pt-10 md:pb-20 md:pt-14">
          <p className="text-xs font-medium uppercase tracking-[0.12em] text-white/75">
            <LocalizedText es="Selección de trabajos" en="Selected work" />
          </p>
          <h1 className="mt-8 text-4xl font-semibold leading-tight tracking-tight sm:text-5xl md:mt-12 md:text-7xl">
            <LocalizedText es="Proyectos" en="Work" />
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/85 md:text-base">
            <LocalizedText
              es="Diseño de interfaces, experiencias web e identidad visual."
              en="Interface design, web experiences and visual identity."
            />
          </p>
        </Container>
      </section>

      <Container className="py-12 md:py-20">
        <ol className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 sm:gap-y-12 lg:gap-x-10 lg:gap-y-16">
          {projects.map((project) => (
            <li key={project.slug} className="min-w-0">
              <Link
                href={`/projects/${project.slug}`}
                className="group block h-full rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#002FA7]"
              >
                <ProjectImage
                  media={project.cover}
                  aspect="aspect-square"
                  sizes="(max-width: 640px) 45vw, (max-width: 1024px) 43vw, 600px"
                  interactive
                />
                <h2 className="mt-3 break-words text-base font-semibold leading-snug tracking-tight sm:text-xl md:mt-4 md:text-2xl">
                  {project.title}
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-[#666] sm:text-sm">
                  <LocalizedText
                    es={project.categories.slice(0, 2).join(' · ')}
                    en={(project.en?.categories ?? project.categories).slice(0, 2).join(' · ')}
                  />
                </p>
              </Link>
            </li>
          ))}
        </ol>
      </Container>
    </>
  )
}
