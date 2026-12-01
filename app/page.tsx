import { pageMetadata } from '@/lib/page-metadata'
import { AboutTeaser } from '@/components/home/about-teaser'
import { FinalCta } from '@/components/home/final-cta'
import { Hero } from '@/components/home/hero'
import { SelectedWork } from '@/components/home/selected-work'
import { SkillsReveal } from '@/components/home/skills-reveal'

export const metadata = pageMetadata('/', 'Diseñadora web y UI/UX junior', 'Carmen María Pérez: diseño de interfaces, diseño visual y desarrollo web con Figma, WordPress, HTML, CSS y JavaScript. Portfolio, experiencia profesional, CV y contacto.')

export default function HomePage() {
  return (
    <>
      <Hero />
      <SkillsReveal />
      <SelectedWork />
      <AboutTeaser />
      <FinalCta />
    </>
  )
}
