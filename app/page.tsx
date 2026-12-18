import { pageMetadata } from '@/lib/page-metadata'
import { AboutTeaser, ProfileHistory } from '@/components/home/about-teaser'
import { Hero } from '@/components/home/hero'
import { SelectedWork } from '@/components/home/selected-work'

export const metadata = pageMetadata('/', 'Diseñadora web y UI/UX junior', 'Carmen María Pérez: diseño de interfaces, diseño visual y desarrollo web con Figma, WordPress, HTML, CSS y JavaScript. Portfolio, experiencia profesional, CV y contacto.')

export default function HomePage() {
  return (
    <>
      <div className="relative isolate">
        <Hero />
        <AboutTeaser />
      </div>
      <ProfileHistory />
      <SelectedWork />
    </>
  )
}
