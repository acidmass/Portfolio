import { pageMetadata } from '@/lib/page-metadata'
import { Container } from '@/components/container'
import { ProjectRevealCard } from '@/components/project-reveal-card'
import { AtlasComingSoonCard } from '@/components/atlas-coming-soon-card'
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
            <LocalizedText es="Diseño de interfaces, experiencias web e identidad visual." en="Interface design, web experiences and visual identity." />
          </p>
        </Container>
      </section>
      <div className="bg-[var(--portfolio-soft)]"><Container className="py-8 md:py-12">
        <ol className="grid grid-cols-2 gap-2.5 sm:gap-4 lg:gap-6">
          {projects.map((project) => (
            <li key={project.slug} className="min-w-0">
              <ProjectRevealCard
                source={project}
                sizes="(max-width: 640px) 48vw, (max-width: 1024px) 46vw, 700px"
              />
            </li>
          ))}
          <li className="min-w-0">
            <AtlasComingSoonCard sizes="(max-width: 640px) 48vw, (max-width: 1024px) 46vw, 700px" />
          </li>
        </ol>
      </Container></div>
    </>
  )
}
