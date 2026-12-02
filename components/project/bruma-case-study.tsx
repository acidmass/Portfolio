'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useRef, type ReactNode } from 'react'
import { useLanguage } from '@/components/language-provider'
import { copy, localizeProject, type Language } from '@/lib/i18n'
import type { Project } from '@/lib/projects'
import './bruma.css'

const assets = '/projects/bruma'
const gallery = {
  'archivo-desktop': [1024, 2818, 'Índice de Archivo en escritorio', 'Archive index on desktop'],
  'atmosferas-desktop': [1024, 6226, 'Atmósferas.wav en escritorio', 'Atmósferas.wav on desktop'],
  'capas-desktop': [1024, 3078, 'Serie fotográfica de Capas.jpg en escritorio', 'Capas.jpg photo series on desktop'],
  'home-desktop': [1024, 5468, 'Inicio de la revista en escritorio', 'Magazine homepage on desktop'],
  'home-mobile': [1024, 10920, 'Inicio de la revista en móvil', 'Magazine homepage on mobile'],
  'mockup-atmosferas-mobile': [1024, 1125, 'Atmósferas.wav en un móvil', 'Atmósferas.wav on a phone'],
  'mockup-capas-desktop': [1024, 538, 'Capas.jpg en un portátil', 'Capas.jpg on a laptop'],
  'mockup-derivas-mobile': [1024, 835, 'Derivas.txt en un móvil', 'Derivas.txt on a phone'],
  'mockup-home-desktop': [1024, 561, 'Inicio de BRUMA en un portátil', 'BRUMA homepage on a laptop'],
  'mockup-home-mobile': [1024, 573, 'Inicio de BRUMA en un móvil', 'BRUMA homepage on a phone'],
  'mockup-manifiesto-mobile': [1024, 1314, 'Manifiesto de BRUMA en un móvil', 'BRUMA manifesto on a phone'],
} as const

type Shot = keyof typeof gallery

function Figure({ shot, language }: { shot: Shot; language: Language }) {
  const [width, height, es, en] = gallery[shot]
  return (
    <figure className="bruma-media min-w-0">
      <Image src={`${assets}/${shot}.webp`} alt={copy(language, es, en)} width={width} height={height} />
      <figcaption className="bruma-meta mt-3">{copy(language, es, en)}</figcaption>
    </figure>
  )
}

function FullCapture({ shot, language }: { shot: Shot; language: Language }) {
  const [, , es, en] = gallery[shot]
  return (
    <details className="border-t border-current">
      <summary className="bruma-meta cursor-pointer py-4">
        {copy(language, 'Ver captura completa', 'View full screenshot')} · {copy(language, es, en)}
      </summary>
      <Figure shot={shot} language={language} />
    </details>
  )
}

function Panel({ id, label, title, tone, children }: {
  id: string; label: string; title: string; tone?: 'pink' | 'green'; children: ReactNode
}) {
  return (
    <section className="bruma-panel" data-tone={tone} aria-labelledby={id}>
      <div className="bruma-wrap flex min-h-[inherit] flex-col justify-center">
        <p className="bruma-meta mb-5">{label}</p>
        <h2 className="bruma-display font-bold" id={id}>{title}</h2>
        <div className="mt-8 md:mt-12">{children}</div>
      </div>
    </section>
  )
}

const coverLayers = [
  ['barcode-illustration-isolated-1-1', 2.8, 4.8, 16, 9.7],
  ['image-4', 26.4, 9.7, 15, 50.7],
  ['image-5', 42.7, 34.8, 11.6, 25.6],
  ['image-62', 55.6, 12.5, 16.5, 47.9],
  ['ire', 26.4, 63, 11.9, 13.1],
  ['image-3', 39.6, 63, 12.3, 26.8],
  ['ryoji-ikeda', 58.7, 66.7, 12, 14.4],
  ['shape-with-text-2', 15.1, 21.3, 21.1, 17.1],
  ['shape-with-text', 15.1, 72.7, 8.9, 17.1],
  ['vector-2-1', 40.3, 9.7, 30.4, 80.1],
  ['tag-1', 66.7, 15.6, 8.2, 15.5],
  ['sombra-verde-1', 74.6, 33.6, 25.5, 76],
] as const

const fragments = [
  'sombra-verde-1', 'ire', 'tag-1', 'vector-2-1', 'barcode-illustration-isolated-1-1',
  'image-3', 'image-4', 'image-5', 'image-62', 'ryoji-ikeda',
  'tumblr-m0sitlfkt21qg39ewo1-500-1', 'shape-with-text', 'shape-with-text-1', 'shape-with-text-2',
]

export function BrumaCaseStudy({ project }: { project: Project }) {
  const { language } = useLanguage()
  const t = (es: string, en: string) => copy(language, es, en)
  const p = localizeProject(project, language)
  const stack = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const panels = Array.from(stack.current?.querySelectorAll<HTMLElement>('.bruma-panel') ?? [])
    const observer = new ResizeObserver((entries) => {
      for (const { target } of entries) {
        const panel = target as HTMLElement
        panel.style.setProperty('--bruma-panel-height', `${panel.offsetHeight}px`)
        panel.dataset.measured = ''
      }
    })
    panels.forEach((panel) => observer.observe(panel))
    return () => observer.disconnect()
  }, [])

  const sections = [
    ['Capas.jpg', t('Serie visual sobre el cuerpo y la imagen fragmentada.', 'A visual series on the body and the fragmented image.')],
    ['Derivas.txt', t('Textos que exploran la duda y el pensamiento en tránsito.', 'Texts on doubt and thought in transition.')],
    ['Atmósferas.wav', t('Referencias de electrónica experimental para recorrer el número desde la escucha.', 'Experimental electronic references that offer a way into the issue through listening.')],
  ]
  const facts = [
    [t('Autoría', 'By'), 'Carmen María Pérez'],
    [t('Rol', 'Role'), p.role],
    [t('Proyecto', 'Project'), p.timeline],
    [t('Desarrollo', 'Development'), p.tools.join(' · ')],
  ]

  return (
    <div ref={stack} className="bruma">
      <section className="bruma-panel bruma-hero" aria-labelledby="bruma-title">
        <div className="bruma-cover-art" aria-hidden="true">
          {coverLayers.map(([file, x, y, width, height]) => (
            <Image key={file} alt="" src={`${assets}/${file}.webp`} width={500} height={500}
              loading="eager" style={{ left: x + '%', top: y + '%', width: width + '%', height: height + '%' }} />
          ))}
        </div>
        <div className="bruma-cover-credit">
          <h1 id="bruma-title"><Image src={`${assets}/bruma-logo.svg`} width={47} height={72} alt="BRUMA" /></h1>
          <div><p className="bruma-meta text-[var(--bruma-green)]">001_EL UMBRAL.EXE</p>
            <p>{t('Revista cultural digital', 'Digital culture magazine')} · 2026</p></div>
        </div>
      </section>

      <Panel id="bruma-concepto" label={t('Concepto y ficha', 'Concept and credits')} title={t('Antes de la forma.', 'Before form.')} tone="pink">
        <div className="grid gap-9 lg:grid-cols-[1.4fr_1fr]">
          <p className="bruma-lead">{t('BRUMA es una revista cultural experimental sobre creación contemporánea. Su primer número, El umbral, reúne imágenes, textos y sonidos para explorar lo que ocurre antes de que una idea, un cuerpo o una imagen adquieran una forma definida.', 'BRUMA is an experimental cultural magazine about contemporary creation. Its first issue, El umbral, brings together images, writing and sound to explore what happens before an idea, a body or an image takes a definite form.')}</p>
          <dl className="border-t border-current">
            {facts.map(([label, value]) => (
              <div key={label} className="grid grid-cols-[7rem_1fr] gap-3 border-b border-current py-3">
                <dt className="bruma-meta">{label}</dt><dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <Image src={`${assets}/responsive-website-mockup.webp`} alt={t('BRUMA en portátil, tableta y móvil', 'BRUMA on laptop, tablet and phone')} width={5000} height={3333} className="mt-9 w-full" />
      </Panel>

      <Panel id="bruma-desafio" label={t('El desafío', 'The challenge')} title={t('Explorar sin perder el hilo.', 'Explore without losing the thread.')}>
        <div className="grid items-start gap-8 md:grid-cols-[1.35fr_1fr]">
          <p className="bruma-lead">{p.content.challenge} {t('Las primeras versiones ofrecían muchos recursos y las secciones podían parecer independientes. El ajuste consistió en depurar la composición y hacer visible la relación de cada pieza con El umbral.', 'Early versions used many visual elements, and the sections could feel disconnected. The design was refined to clarify how each piece belongs to El umbral.')}</p>
          <Figure shot="mockup-manifiesto-mobile" language={language} />
        </div>
      </Panel>

      <Panel id="bruma-arquitectura" label={t('Arquitectura de información', 'Information architecture')} title={t('Archivo, el índice del número.', 'Archive, the issue index.')} tone="green">
        <div className="grid items-start gap-8 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <p className="bruma-lead mb-6">{t('La portada introduce el universo de BRUMA. El menú da acceso a Manifiesto, Archivo y Contacto. Archivo reúne los tres formatos de lectura y los vincula con el número 001.', 'The homepage introduces BRUMA. Its menu leads to the manifesto, archive and contact page. Archive brings the three editorial formats together under issue 001.')}</p>
            <dl className="border-t border-current">
              {sections.map(([name, description]) => (
                <div key={name} className="border-b border-current py-4">
                  <dt className="font-semibold">{name}</dt><dd className="mt-1">{description}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="min-w-0">
            <Image
              src={`${assets}/archivo-desktop.webp`}
              alt={t('Cabecera del índice Archivo', 'Archive index header')}
              width={1024} height={2818}
              className="aspect-[8/7] w-full border border-black bg-black object-cover object-top"
            />
            <FullCapture shot="archivo-desktop" language={language} />
          </div>
        </div>
      </Panel>

      <Panel id="bruma-identidad" label={t('Decisiones visuales', 'Visual decisions')} title={t('Negro, verde, rosa.', 'Black, green, pink.')}>
        <p className="bruma-lead">{t('El negro crea un espacio de pausa, el verde ácido identifica el sistema digital y el rosa da voz al texto editorial. Las imágenes fragmentadas interrumpen la lectura. La revista usa Aktiv Grotesk y su logotipo parte de un dibujo modificado de Lemon Milk.', 'Black creates room for pause, acid green marks the digital system and pink gives the editorial text its voice. Fragmented images interrupt the reading rhythm. The magazine uses Aktiv Grotesk, and its logo was traced and adapted from Lemon Milk.')}</p>
        <div className="my-8 grid grid-cols-3 text-center">
          <span className="bruma-meta border border-white/40 py-4">#000000</span>
          <span className="bruma-meta bg-[var(--bruma-green)] py-4 text-black">#80FF00</span>
          <span className="bruma-meta bg-[var(--bruma-pink)] py-4 text-black">#FF237A</span>
        </div>
        <div className="bruma-samples grid grid-cols-4 gap-4 border-y border-white/40 py-5 sm:grid-cols-7" aria-hidden="true">
          {fragments.map((fragment) => (
            <Image key={fragment} src={`${assets}/${fragment}.webp`} alt="" width={100} height={80} />
          ))}
        </div>
      </Panel>

      <Panel id="bruma-experiencia" label={t('Experiencia editorial', 'Editorial experience')} title={t('Mirar, leer, escuchar.', 'Look, read, listen.')} tone="green">
        <p className="bruma-lead mb-8">{t('La extensión de cada archivo anticipa cómo se recorre. Capas compone una serie de imágenes intervenidas, Derivas propone una lectura en secuencia y Atmósferas reúne piezas sonoras con su contexto editorial.', 'Each file extension hints at how its section unfolds. Capas builds a series of manipulated images, Derivas offers a reading sequence and Atmósferas presents sound pieces with editorial context.')}</p>
        <div className="mb-9 grid items-start gap-5 md:grid-cols-[1.35fr_1fr_1fr]">
          {(['mockup-capas-desktop', 'mockup-derivas-mobile', 'mockup-atmosferas-mobile'] as const).map((shot) => <Figure key={shot} shot={shot} language={language} />)}
        </div>
        <FullCapture shot="capas-desktop" language={language} />
        <FullCapture shot="atmosferas-desktop" language={language} />
      </Panel>

      <Panel id="bruma-responsive" label={t('Comparativa responsive', 'Responsive comparison')} title={t('La misma revista, otro ritmo.', 'Same magazine, different rhythm.')}>
        <p className="bruma-lead mb-8">{t('En escritorio, las imágenes y titulares se distribuyen en una composición amplia y superpuesta. En móvil, esos mismos bloques se ordenan en una secuencia vertical que mantiene la jerarquía y el acceso al Archivo.', 'On desktop, images and headlines spread out in a layered composition. On mobile, those blocks form a vertical sequence that keeps the hierarchy and access to Archive clear.')}</p>
        <div className="mb-9 grid gap-5 md:grid-cols-2">
          <Figure shot="mockup-home-desktop" language={language} />
          <Figure shot="mockup-home-mobile" language={language} />
        </div>
        <FullCapture shot="home-desktop" language={language} />
        <FullCapture shot="home-mobile" language={language} />
      </Panel>

      <Panel id="bruma-desarrollo" label={t('Desarrollo y reflexión', 'Development and reflection')} title={t('La experimentación necesita estructura.', 'Experimentation needs structure.')} tone="pink">
        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <h3 className="bruma-meta mb-3">{t('Implementación', 'Implementation')}</h3>
            <p className="bruma-lead">{t('Pasé del prototipo en Figma a una revista funcional con HTML, CSS y JavaScript. El trabajo incluyó el menú desplegable, los recorridos entre páginas y la reorganización de bloques para móvil.', 'I turned the Figma prototype into a working magazine with HTML, CSS and JavaScript. This included the expandable menu, navigation between pages and rearranging blocks for mobile.')}</p>
          </div>
          <div>
            <h3 className="bruma-meta mb-3">{t('Revisión funcional', 'Functional review')}</h3>
            <p className="bruma-lead">{t('Revisé el menú, los enlaces, las rutas, el pie de página y la legibilidad en distintos tamaños. La memoria documenta una revisión funcional. El aprendizaje fue que un índice reconocible deja espacio para experimentar dentro de cada pieza.', 'I checked the menu, links, routes, footer and readability at different sizes. The project report documents a functional review. I learned that a recognisable index leaves room to experiment within each piece.')}</p>
          </div>
        </div>
        <div className="mt-9 flex flex-wrap gap-x-8 gap-y-3">
          {p.links?.map(({ label, href }) => <a key={href} className="bruma-link" href={href}>{label} ↗</a>)}
          <Link className="bruma-link" href="/work">{t('Volver a proyectos', 'Back to projects')} →</Link>
        </div>
      </Panel>
    </div>
  )
}
