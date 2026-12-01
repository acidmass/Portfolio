import { pageMetadata } from '@/lib/page-metadata'
import { ContactLinks } from '@/components/contact-links'
import { Container } from '@/components/container'
import { LocalizedText } from '@/components/localized-text'
import { site } from '@/lib/site'


export const metadata = pageMetadata('/contact', 'Contacto profesional', 'Contacto y CV de Carmen María Pérez, diseñadora web y UI/UX junior con experiencia práctica en desarrollo web.')

export default function ContactPage() {
  return (
    <section className="bg-citrus">
      <Container className="pb-24 pt-10 md:pb-40 md:pt-14">
        <div className="eyebrow flex items-center justify-between pb-4 text-muted-foreground">
          <span><LocalizedText es="Contacto" en="Contact" /></span>
          <span><LocalizedText es={site.location} en="Murcia · Spain" /></span>
        </div>
        <h1 className="mt-14 max-w-[12ch] text-4xl font-semibold leading-tight sm:text-5xl md:mt-20 md:text-6xl xl:text-7xl">
          <LocalizedText es="Hablemos de una oportunidad." en="Let's talk about an opportunity." />
        </h1>
        <div className="mt-14 grid gap-12 md:mt-24 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-4">
            <p className="text-base leading-relaxed md:text-lg">
              <LocalizedText
                es="Soy diseñadora web y UI/UX junior con experiencia práctica en diseño y desarrollo web. Si estás seleccionando talento junior para diseño web, interfaces o diseño visual, puedes contactarme directamente por correo o LinkedIn."
                en="I am a junior web and UI/UX designer with practical web design and development experience. If your team is hiring for junior web, interface or visual design roles, you can reach me directly by email or LinkedIn."
              />
            </p>
            <p className="mt-8 inline-flex items-center gap-2.5 rounded-full bg-background px-4 py-2 text-sm">
              <span aria-hidden className="size-2 rounded-full bg-foreground" />
              <LocalizedText es={site.availability} en="Available to start immediately" />
            </p>
          </div>
          <ContactLinks className="md:col-span-6 md:col-start-7" />
        </div>
      </Container>
    </section>
  )
}
