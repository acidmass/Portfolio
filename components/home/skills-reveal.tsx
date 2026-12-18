'use client'

import { useEffect, useRef, useState } from 'react'
import { useLanguage } from '@/components/language-provider'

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
  { es: 'Elementor', en: 'Elementor' },
  { es: 'Adobe Creative Cloud', en: 'Adobe Creative Cloud' },
]

export function SkillsReveal() {
  const { language } = useLanguage()
  const listRef = useRef<HTMLUListElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const section = listRef.current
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
    <ul ref={listRef} className={`skills-reveal-list flex max-w-5xl flex-wrap gap-2.5 md:gap-3 ${visible ? 'is-visible' : ''}`}>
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
  )
}
