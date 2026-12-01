'use client'

import Link from 'next/link'
import { useLanguage } from '@/components/language-provider'
import { copy } from '@/lib/i18n'
import { navigation, site } from '@/lib/site'
import { Container } from './container'

export function SiteFooter() {
  const { language } = useLanguage()
  const labels = language === 'en' ? ['Work', 'About', 'Contact'] : ['Proyectos', 'Sobre mí', 'Contacto']

  return (
    <footer className="bg-[#002FA7] text-white">
      <Container className="pt-16 pb-8 md:pt-24 md:pb-10">
        <div className="grid gap-10 md:grid-cols-12 md:items-end md:gap-8">
          <div className="md:col-span-8">
            <p className="text-sm font-medium text-white/75">
              {copy(language, '¿Hablamos?', 'Let’s talk')}
            </p>
            <h2 className="mt-4 max-w-[820px] text-balance text-4xl font-semibold leading-tight tracking-tight sm:text-5xl md:text-6xl">
              {copy(language, 'Sigamos en contacto.', 'Let’s stay in touch.')}
            </h2>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/80 md:text-base">
              {copy(
                language,
                'Disponible para oportunidades junior de diseño web, UI/UX y diseño visual.',
                'Available for junior web design, UI/UX and visual design opportunities.',
              )}
            </p>
            <a href={`mailto:${site.email}`} className="mt-7 inline-block max-w-full break-all border-b border-white/65 pb-1 text-base font-medium transition-colors hover:border-white focus-visible:outline-white sm:text-lg">
              {site.email}
            </a>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-4 text-sm font-medium md:col-span-4 md:justify-end">
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="border-b border-white/50 pb-1 hover:border-white focus-visible:outline-white">LinkedIn</a>
            <a href={site.behance} target="_blank" rel="noopener noreferrer" className="border-b border-white/50 pb-1 hover:border-white focus-visible:outline-white">Behance</a>
            {site.cv.available && (
              <a href={site.cv.href} download className="border-b border-white/50 pb-1 hover:border-white focus-visible:outline-white">
                {copy(language, 'Descargar CV', 'Download CV')}
              </a>
            )}
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-6 border-t border-white/30 pt-6 text-xs text-white/80 md:mt-24 md:flex-row md:items-center md:justify-between">
          <div className="space-y-1">
            <p className="font-medium text-white">
              {copy(language, 'Diseñado y desarrollado con 🤍 por', 'Designed and developed with 🤍 by')}{' '}
              {site.name}
            </p>
            <p>© {new Date().getFullYear()} {site.name}</p>
          </div>
          <nav aria-label={copy(language, 'Pie de página', 'Footer')}>
            <ul className="flex flex-wrap gap-x-5 gap-y-3">
              {navigation.map((item, index) => (
                <li key={item.href}>
                  <Link href={item.href} className="underline-offset-4 hover:underline focus-visible:outline-white">
                    {labels[index]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center justify-between gap-5 md:justify-end">
            <a href="#top" className="underline-offset-4 hover:underline focus-visible:outline-white">
              {copy(language, 'Volver arriba ↑', 'Back to top ↑')}
            </a>
          </div>
        </div>
      </Container>
    </footer>
  )
}
