'use client'

import { useEffect, useRef, useState } from 'react'
import { useLanguage } from '@/components/language-provider'
import { copy } from '@/lib/i18n'
import { Container } from '../container'

const skills = [
  { es: 'Diseño UI/UX', en: 'UI/UX design' },
  { es: 'Figma', en: 'Figma' },
  { es: 'Diseño web', en: 'Web design' },
  { es: 'Prototipado', en: 'Prototyping' },
  { es: 'Wireframes', en: 'Wireframes' },
  { es: 'Diseño responsive', en: 'Responsive design' },
  { es: 'Identidad visual', en: 'Visual identity' },
  { es: 'Dirección de arte', en: 'Art direction' },
  { es: 'HTML & CSS', en: 'HTML & CSS' },
  { es: 'JavaScript', en: 'JavaScript' },
  { es: 'React', en: 'React' },
  { es: 'WordPress', en: 'WordPress' },
  { es: 'Adobe Creative Cloud', en: 'Adobe Creative Cloud' },
]

export function SkillsReveal() {
  const { language } = useLanguage()
  const sectionRef = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -24px 0px' },
    )
    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} aria-labelledby="skills-title" className="bg-white text-[#171717]">
      <Container className="py-16 md:py-24">
        <div className="max-w-3xl">
          <p className="eyebrow mb-4 text-[#002FA7]">
            {copy(language, 'Qué hago', 'What I do')}
          </p>
          <h2 id="skills-title" className="text-balance text-3xl font-medium leading-tight tracking-tight md:text-5xl">
            {copy(language, 'Del diseño a la implementación.', 'From design to implementation.')}
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#555] md:text-base">
            {copy(
              language,
              'Trabajo entre el diseño de interfaces, la identidad visual y el desarrollo web. Estas son las herramientas y capacidades que aplico en mis proyectos y experiencia profesional.',
              'I work across interface design, visual identity and web development. These are the tools and skills I apply in projects and professional work.',
            )}
          </p>
        </div>

        <ul className={`skills-reveal-list mt-9 flex max-w-5xl flex-wrap gap-2.5 md:mt-12 md:gap-3 ${visible ? 'is-visible' : ''}`}>
          {skills.map((skill, index) => (
            <li
              key={skill.es}
              className="skills-reveal-pill"
              style={{ transitionDelay: `${Math.min(index * 85, 1000)}ms` }}
            >
              {language === 'es' ? skill.es : skill.en}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
