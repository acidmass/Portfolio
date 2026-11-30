'use client'

import { useLanguage } from '@/components/language-provider'
import { capabilityTranslations, copy } from '@/lib/i18n'
import { projects } from '@/lib/projects'
import { about, capabilities } from '@/lib/site'
import { Container } from '../container'

const englishItems: Record<string, string> = {
  'Arquitectura de información': 'Information architecture',
  Prototipos: 'Prototypes',
  'Dirección de arte': 'Art direction',
  'Branding digital': 'Digital branding',
  'Sistemas visuales': 'Visual systems',
  Tipografía: 'Typography',
  'Jerarquía visual': 'Visual hierarchy',
  'Producto digital': 'Digital products',
  Interacción: 'Interaction',
  Microinteracciones: 'Microinteractions',
}

export function WhatIDo() {
  const { language } = useLanguage()

  const metrics = [
    {
      value: projects.length.toString().padStart(2, '0'),
      es: 'Proyectos publicados',
      en: 'Published projects',
    },
    {
      value: about.experience.length.toString().padStart(2, '0'),
      es: 'Experiencias de diseño',
      en: 'Design work experiences',
    },
  ]

  return (
    <section aria-labelledby="what-title" className="bg-white text-[#151515]">
      <Container className="py-16 md:py-24">
        <h2 id="what-title" className="text-[clamp(3rem,7vw,6rem)] font-bold leading-[0.95] tracking-[-0.035em]">
          {copy(language, 'Lo que hago', 'What I do')}
        </h2>

        <div className="mt-10 grid gap-8 border-y border-[#151515]/20 py-8 sm:grid-cols-2 md:mt-14 md:py-10">
          {metrics.map((metric) => (
            <div key={metric.es} className="flex items-end gap-4">
              <strong className="font-[family-name:var(--font-display)] text-[clamp(4rem,9vw,7.5rem)] font-bold leading-[0.8] tracking-[-0.045em] text-[#002FA7] tabular-nums">
                {metric.value}
              </strong>
              <p className="max-w-[13ch] pb-1 text-sm font-medium leading-tight md:text-base">
                {copy(language, metric.es, metric.en)}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-5 grid gap-x-8 md:grid-cols-2 xl:grid-cols-4">
          {capabilities.map((group) => (
            <div key={group.title} className="border-b border-[#151515]/20 py-7 xl:border-b-0">
              <h3 className="text-3xl font-semibold leading-none tracking-[-0.025em] text-[#002FA7] md:text-4xl">
                {group.title}
              </h3>
              <ul className="mt-5 flex flex-wrap gap-x-3 gap-y-2">
                {group.items.map((item) => (
                  <li key={item} className="text-sm leading-relaxed text-[#323232]">
                    {language === 'en' ? capabilityTranslations[item] ?? englishItems[item] ?? item : item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}
