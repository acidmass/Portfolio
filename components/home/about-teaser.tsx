'use client'

import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { useLanguage } from '@/components/language-provider'
import { copy } from '@/lib/i18n'
import { Container } from '../container'

export function AboutTeaser() {
  const { language } = useLanguage()

  return (
    <section aria-labelledby="about-title" className="border-t border-[#e7e7e7] bg-[#fafafa] text-[#171717]">
      <Container className="grid gap-y-10 py-24 md:grid-cols-12 md:gap-x-8 md:py-36 lg:py-44">
        <p className="eyebrow text-[#002FA7] md:col-span-3">
          {copy(language, 'Una forma de mirar', 'A way of seeing')}
        </p>

        <div className="md:col-span-9">
          <h2
            id="about-title"
            className="max-w-[920px] text-balance text-3xl font-medium leading-[1.12] tracking-tight sm:text-4xl md:text-5xl lg:text-6xl"
          >
            {copy(
              language,
              'Del arte a las interfaces. Del concepto a la web.',
              'From art to interfaces. From concept to the web.'
            )}
          </h2>
          <div className="mt-12 grid gap-8 border-t border-[#dcdcdc] pt-9 md:mt-16 md:grid-cols-9 md:gap-10">
            <p className="max-w-xl text-base leading-relaxed text-[#454545] md:col-span-6 md:text-lg">
              {copy(
                language,
                'Mi formación en Historia del Arte y Gráfica Interactiva me ha enseñado a observar, organizar y comunicar. Hoy aplico esa mirada al diseño de interfaces, experiencias web e identidades visuales.',
                'My background in Art History and Interactive Graphic Design taught me to observe, structure and communicate. Today I bring that perspective to interfaces, web experiences and visual identities.'
              )}
            </p>
            <div className="flex flex-col items-start justify-between gap-8 md:col-span-3">
              <p className="text-sm leading-relaxed text-[#666]">
                {copy(
                  language,
                  'Diseño visual, experiencia de usuario y desarrollo web.',
                  'Visual design, user experience and web development.'
                )}
              </p>
              <Link href="/about" className="group inline-flex min-h-11 items-center gap-2 border-b border-[#171717] pb-1 text-sm font-semibold transition-colors hover:border-[#002FA7] hover:text-[#002FA7]">
                {copy(language, 'Conóceme mejor', 'Get to know me')}
                <ArrowUpRight aria-hidden="true" size={17} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
