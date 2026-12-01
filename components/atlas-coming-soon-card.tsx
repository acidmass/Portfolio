'use client'

import Image from 'next/image'
import { useLanguage } from '@/components/language-provider'

const atlasCover = 'https://d2ol7oe51mr4n9.cloudfront.net/user_3LHNM35raC7yuQ1G3eAs23gQNfo/a5f8006a-9c0e-406a-bacd-bd93b6fa9de7.jpg'

export function AtlasComingSoonCard({ sizes }: { sizes: string }) {
  const { language } = useLanguage()
  const en = language === 'en'
  return (
    <div
      className="project-reveal group relative block aspect-square w-full overflow-hidden bg-[#222] text-white"
      aria-label={en ? 'ATLAS, therapeutic botanical atlas project. Coming soon.' : 'ATLAS, proyecto de atlas botánico terapéutico. Próximamente.'}
    >
      <Image
        src={atlasCover}
        alt={en ? 'ATLAS digital botanical atlas concept on a laptop among dark rocks' : 'Mockup de ATLAS en un portátil sobre un paisaje de rocas oscuras'}
        fill
        sizes={sizes}
        unoptimized
        className="object-cover"
      />
      <span className="absolute right-3 top-3 z-10 rounded-full border border-white/60 bg-black/55 px-3 py-1.5 text-[11px] font-semibold tracking-wide text-white backdrop-blur-sm sm:right-5 sm:top-5">
        {en ? 'Coming soon' : 'Próximamente'}
      </span>
      <span className="project-reveal-info">
        <span className="block text-lg font-semibold leading-tight tracking-tight sm:text-2xl">ATLAS</span>
        <span className="mt-2 line-clamp-2 block text-xs leading-relaxed text-white/95 sm:line-clamp-3 sm:text-sm">
          {en ? 'An interactive botanical atlas exploring design, documentation and the therapeutic uses of plants.' : 'Un atlas botánico interactivo que explora la relación entre diseño, documentación y usos terapéuticos de las plantas.'}
        </span>
      </span>
    </div>
  )
}
