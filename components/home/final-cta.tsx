'use client'

import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { useLanguage } from '@/components/language-provider'
import { copy } from '@/lib/i18n'
import { site } from '@/lib/site'
import { Container } from '../container'

export function FinalCta() {
  const { language } = useLanguage()

  return (
    <section aria-labelledby="cta-title" className="border-t border-[#e7e7e7] bg-white text-[#171717]">
      <Container className="grid gap-y-10 py-24 md:grid-cols-12 md:gap-x-8 md:py-36 lg:py-44">
        <p className="eyebrow text-[#002FA7] md:col-span-3">
          {copy(language, 'Sigamos en contacto', 'Let’s connect')}
        </p>
        <div className="md:col-span-9">
          <h2
            id="cta-title"
            className="max-w-[950px] text-balance text-4xl font-medium leading-[1.08] tracking-tight md:text-6xl lg:text-7xl"
          >
            {copy(language, '¿Buscas una diseñadora para tu equipo?', 'Looking for a designer to join your team?')}
          </h2>
          <div className="mt-12 flex flex-col gap-8 border-t border-[#dcdcdc] pt-9 sm:flex-row sm:items-end sm:justify-between md:mt-16">
            <div className="max-w-md">
              <p className="text-base leading-relaxed text-[#555]">
                {copy(
                  language,
                  'Estoy disponible para incorporarme a puestos junior de diseño web, UI/UX o diseño visual. Si mi perfil encaja con tu equipo, estaré encantada de conversar.',
                  'I’m available for junior web design, UI/UX or visual design roles. If my profile fits your team, I’d be glad to talk.',
                )}
              </p>
              <a href={`mailto:${site.email}`} className="mt-5 inline-block break-all text-base font-medium underline decoration-[#002FA7] underline-offset-4 hover:text-[#002FA7]">
                {site.email}
              </a>
            </div>
            <Link href="/contact" className="group inline-flex min-h-12 items-center gap-3 self-start rounded-full bg-[#002FA7] px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-[#001f79] sm:self-auto">
              {copy(language, 'Escribirme', 'Email me')}
              <ArrowUpRight aria-hidden="true" size={18} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  )
}
