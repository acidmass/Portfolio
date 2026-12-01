import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { pageMetadata } from '@/lib/page-metadata'
import { ContactLinks } from '@/components/contact-links'
import { Container } from '@/components/container'
import { ProjectImage } from '@/components/project-image'
import { LocalizedText } from '@/components/localized-text'
import { about, capabilities, site } from '@/lib/site'
import { projects } from '@/lib/projects'
import { capabilityTranslations } from '@/lib/i18n'

export const metadata = pageMetadata('/about', 'Sobre mí', 'Experiencia de Carmen María Pérez en diseño y desarrollo web, diseño gráfico y formación en Historia del Arte y Gráfica Interactiva.')

export default function AboutPage() {
  const featuredProject = projects.find((project) => project.slug === 'murcia-pedalea')

  return (
    <>
      <section aria-labelledby="about-page-title" className="bg-white text-[#171717]">
        <Container className="pb-24 pt-12 md:pb-36 md:pt-20">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="eyebrow text-[#002FA7]"><LocalizedText es="Un poco sobre mí" en="A little about me" /></p>
            <p className="text-sm text-[#666]"><LocalizedText es={site.location} en="Murcia · Spain" /></p>
          </div>
          <h1 id="about-page-title" className="mt-14 max-w-[1100px] text-balance text-5xl font-medium leading-[1.05] tracking-tight sm:text-6xl md:mt-20 md:text-8xl">
            <LocalizedText es="Diseño interfaces y webs con una base visual y técnica." en="I design interfaces and websites with visual and technical foundations." />
          </h1>
          <div className="mt-16 grid gap-12 border-t border-[#dedede] pt-10 md:mt-24 md:grid-cols-12 md:gap-10">
            <div className="md:col-span-5 lg:col-span-4">
              <ProjectImage media={{ src: about.photo, alt: `Fotografía profesional de ${site.name}` }} aspect="aspect-[4/5]" sizes="(min-width: 768px) 36vw, 100vw" priority />
            </div>
            <div className="md:col-span-7 md:col-start-7 md:self-center">
              <p className="text-balance text-2xl font-medium leading-snug md:text-3xl lg:text-4xl">
                <LocalizedText es={about.intro} en={about.introEn} />
              </p>
              <p className="mt-8 max-w-2xl text-lg leading-relaxed text-[#555]">
                <LocalizedText es={about.approach} en={about.approachEn} />
              </p>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#555]">
                <LocalizedText es={about.goal} en={about.goalEn} />
              </p>
              <p className="mt-10 inline-flex items-center gap-2 text-sm font-medium text-[#002FA7]">
                <span aria-hidden="true" className="size-2 rounded-full bg-[#002FA7]" />
                <LocalizedText es={site.availability} en="Available to start immediately" />
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section aria-labelledby="experience-title" className="border-t border-[#e4e4e4] bg-[#fafafa]">
        <Container className="grid gap-10 py-24 md:grid-cols-12 md:gap-8 md:py-36">
          <div className="md:col-span-3">
            <h2 id="experience-title" className="eyebrow text-[#002FA7]"><LocalizedText es="Experiencia" en="Experience" /></h2>
          </div>
          <div className="md:col-span-9">
            <p className="max-w-3xl text-balance text-3xl font-medium leading-tight md:text-5xl">
              <LocalizedText es="Del criterio visual a la implementación." en="From visual thinking to implementation." />
            </p>
            <ul className="mt-12 divide-y divide-[#dedede] md:mt-16">
              {about.experience.map((item) => (
                <li key={item.title} className="grid gap-4 py-9 first:pt-0 md:grid-cols-9 md:gap-8">
                  <div className="md:col-span-4">
                    <h3 className="text-xl font-medium leading-snug md:text-2xl"><LocalizedText es={item.title} en={item.titleEn} /></h3>
                    <p className="mt-3 text-sm text-[#666]">{item.detail}</p>
                  </div>
                  <div className="md:col-span-5">
                    <p className="leading-relaxed text-[#555]"><LocalizedText es={item.description} en={item.descriptionEn} /></p>
                    <p className="mt-4 text-sm text-[#777]">
                      {item.skills.map((skill, i) => <span key={skill}>{i > 0 ? ' · ' : ''}<LocalizedText es={skill} en={capabilityTranslations[skill] ?? skill} /></span>)}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section aria-labelledby="education-title" className="border-t border-[#e4e4e4] bg-white">
        <Container className="grid gap-10 py-24 md:grid-cols-12 md:gap-8 md:py-36">
          <div className="md:col-span-3">
            <h2 id="education-title" className="eyebrow text-[#002FA7]"><LocalizedText es="Formación" en="Education" /></h2>
          </div>
          <div className="md:col-span-9">
            <p className="max-w-3xl text-balance text-3xl font-medium leading-tight md:text-5xl">
              <LocalizedText es="Una base entre el arte, la investigación y el diseño digital." en="A foundation across art, research and digital design." />
            </p>
            <ul className="mt-12 divide-y divide-[#dedede] md:mt-16">
              {about.education.map((item) => (
                <li key={item.title} className="grid gap-3 py-7 first:pt-0 md:grid-cols-9 md:gap-8">
                  <h3 className="text-lg font-medium leading-snug md:col-span-6 md:text-xl">
                    <LocalizedText es={item.title} en={item.titleEn} />
                  </h3>
                  <p className="text-sm text-[#666] md:col-span-3 md:text-right"><LocalizedText es={item.detail} en={item.detailEn} /></p>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-sm text-[#666]"><LocalizedText es={about.languages} en={about.languagesEn} /></p>
          </div>
        </Container>
      </section>

      <section aria-labelledby="practice-title" className="border-t border-[#e4e4e4] bg-[#fafafa]">
        <Container className="grid gap-10 py-24 md:grid-cols-12 md:gap-8 md:py-36">
          <div className="md:col-span-3">
            <h2 id="practice-title" className="eyebrow text-[#002FA7]"><LocalizedText es="Lo que hago" en="What I do" /></h2>
          </div>
          <div className="md:col-span-9">
            <div className="grid gap-x-12 gap-y-12 sm:grid-cols-2">
              {capabilities.map((group) => (
                <div key={group.title} className="border-t border-[#dcdcdc] pt-6">
                  <h3 className="text-2xl font-medium md:text-3xl">{group.title}</h3>
                  <p className="mt-5 max-w-sm leading-relaxed text-[#555]">
                    {group.items.map((item, index) => <span key={item}>{index > 0 ? ' · ' : ''}<LocalizedText es={item} en={capabilityTranslations[item] ?? item} /></span>)}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-16 border-t border-[#dcdcdc] pt-8 md:mt-20">
              <h3 className="eyebrow text-[#777]"><LocalizedText es="Herramientas" en="Tools" /></h3>
              <p className="mt-5 max-w-3xl text-base leading-loose text-[#555]">{about.tools.join(' · ')}</p>
            </div>
          </div>
        </Container>
      </section>

      {featuredProject && (
        <section aria-labelledby="featured-about-title" className="border-t border-[#e4e4e4] bg-white">
          <Container className="grid gap-10 py-24 md:grid-cols-12 md:gap-8 md:py-36">
            <div className="md:col-span-3">
              <h2 id="featured-about-title" className="eyebrow text-[#002FA7]"><LocalizedText es="En práctica" en="In practice" /></h2>
            </div>
            <div className="md:col-span-9">
              <Link href={`/projects/${featuredProject.slug}`} className="group grid gap-8 md:grid-cols-2 md:items-center md:gap-10">
                <ProjectImage media={featuredProject.cover} aspect="aspect-[4/3]" sizes="(min-width: 768px) 36vw, 100vw" interactive />
                <div>
                  <h3 className="text-3xl font-medium leading-tight md:text-4xl">{featuredProject.title}</h3>
                  <p className="mt-5 leading-relaxed text-[#555]"><LocalizedText es={featuredProject.description ?? ''} en={featuredProject.en?.description ?? ''} /></p>
                  <span className="mt-8 inline-flex items-center gap-2 border-b border-[#171717] pb-1 text-sm font-medium transition-colors group-hover:border-[#002FA7] group-hover:text-[#002FA7]">
                    <LocalizedText es="Explorar proyecto" en="Explore project" /> <ArrowUpRight aria-hidden="true" size={16} />
                  </span>
                </div>
              </Link>
            </div>
          </Container>
        </section>
      )}

      <section aria-labelledby="about-contact-title" className="border-t border-[#e4e4e4] bg-white">
        <Container className="grid gap-10 py-24 md:grid-cols-12 md:gap-8 md:py-36">
          <div className="md:col-span-3">
            <h2 id="about-contact-title" className="eyebrow text-[#002FA7]"><LocalizedText es="Seguimos hablando" en="Keep in touch" /></h2>
          </div>
          <div className="md:col-span-9">
            <p className="mb-10 max-w-3xl text-balance text-3xl font-medium leading-tight md:mb-14 md:text-5xl">
              <LocalizedText es="Si mi forma de trabajar encaja con tu equipo, me encantará conocerte." en="If my approach fits your team, I’d love to connect." />
            </p>
            <ContactLinks className="max-w-3xl" />
          </div>
        </Container>
      </section>
    </>
  )
}
