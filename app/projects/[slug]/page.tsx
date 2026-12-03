import { MinasCaseStudy } from '@/components/project/minas-case-study'
import { pageMetadata } from '@/lib/page-metadata'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { BrumaCaseStudy } from '@/components/project/bruma-case-study'
import { NextProject, ProjectBody, ProjectHero, ProjectOverview } from '@/components/project/project-sections'
import { getNextProject, getProject, projects } from '@/lib/projects'

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const project = getProject(slug)
  if (!project) return {}
  return pageMetadata(`/projects/${slug}`, project.title, project.description ?? project.categories.join(' · '), project.cover.src)
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params
  const project = getProject(slug)
  if (!project) notFound()

  return (
    <article>
      {slug === 'cante-de-las-minas' ? <MinasCaseStudy /> : slug === 'bruma' ? (
        <BrumaCaseStudy project={project} />
      ) : (
        <>
          <ProjectHero project={project} />
          <div className="mt-16 md:mt-24">
            <ProjectOverview project={project} />
            <ProjectBody project={project} />
          </div>
        </>
      )}
      <NextProject project={getNextProject(slug)} />
    </article>
  )
}
