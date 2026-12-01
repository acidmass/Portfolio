'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useLanguage } from '@/components/language-provider'
import { copy, localizeProject, localizeProjectMedia } from '@/lib/i18n'
import type { Project } from '@/lib/projects'

type Props = {
  source: Project
  accessible?: boolean
  sizes: string
}

export function ProjectRevealCard({ source, accessible = true, sizes }: Props) {
  const { language } = useLanguage()
  const project = localizeProject(source, language)
  const cover = localizeProjectMedia(project.cover, language)

  return (
    <Link
      href={`/projects/${project.slug}`}
      tabIndex={accessible ? undefined : -1}
      aria-label={copy(language, `Ver proyecto ${project.title}`, `View project ${project.title}`)}
      className="project-reveal group relative block aspect-square w-full overflow-hidden bg-[#10141a] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#002FA7]"
    >
      {cover.src && (
        <Image
          src={cover.src}
          alt={accessible ? cover.alt : ''}
          fill
          sizes={sizes}
          className={cover.fit === 'contain' ? 'object-contain' : 'object-cover'}
        />
      )}
      <span className="project-reveal-info">
        <span className="block text-lg font-semibold leading-tight tracking-tight sm:text-2xl">
          {project.title}
        </span>
        {project.description && (
          <span className="mt-2 line-clamp-2 block text-xs leading-relaxed text-white/95 sm:line-clamp-3 sm:text-sm">
            {project.description}
          </span>
        )}
      </span>
    </Link>
  )
}
