import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Poppins } from 'next/font/google'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { LanguageProvider } from '@/components/language-provider'
import { LocalizedText } from '@/components/localized-text'
import './globals.css'

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-body',
})

export const metadata: Metadata = {
  metadataBase: new URL("https://carmenmariaperez.com"),
  title: {
    default: 'Carmen María Pérez — Diseñadora web y UI/UX junior',
    template: '%s — Carmen María Pérez',
  },
  description:
    'Portfolio de Carmen María Pérez, diseñadora web y UI/UX junior con experiencia práctica en diseño y desarrollo web. Proyectos, experiencia y CV.',
  icons: {
    icon: [{ url: '/chrome-flower.svg', type: 'image/svg+xml' }],
    shortcut: '/chrome-flower.svg',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#002FA7',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={poppins.variable}>
      <body id="top" className="antialiased">
        <LanguageProvider>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-foreground focus:px-4 focus:py-2 focus:text-background"
          >
            <LocalizedText es="Saltar al contenido" en="Skip to content" />
          </a>
          <SiteHeader />
          <main id="main">{children}</main>
          <SiteFooter />
          {process.env.NODE_ENV === 'production' && <Analytics />}
        </LanguageProvider>
      </body>
    </html>
  )
}
