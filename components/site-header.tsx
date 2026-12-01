'use client'

import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { useLanguage } from '@/components/language-provider'
import { copy, type Language } from '@/lib/i18n'
import { navigation, site } from '@/lib/site'
import { cn } from '@/lib/utils'

export function SiteHeader() {
  const pathname = usePathname()
  const header = useRef<HTMLElement>(null)
  const [open, setOpen] = useState(false)
  const { language, setLanguage } = useLanguage()
  const navLabels = language === 'en' ? ['Work', 'About', 'Contact'] : ['Proyectos', 'Sobre mí', 'Contacto']
  const isActive = (href: string) => pathname === href || (href === '/work' && pathname.startsWith('/projects'))

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    const onPointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !header.current?.contains(event.target)) setOpen(false)
    }
    const desktop = window.matchMedia('(min-width: 48rem)')
    const onDesktop = () => { if (desktop.matches) setOpen(false) }
    window.addEventListener('keydown', onKeyDown)
    document.addEventListener('pointerdown', onPointerDown)
    desktop.addEventListener('change', onDesktop)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('pointerdown', onPointerDown)
      desktop.removeEventListener('change', onDesktop)
    }
  }, [open])

  return (
    <header ref={header} className="sticky top-0 z-50 border-b border-line bg-background/95 text-foreground backdrop-blur-md">
      <div className="mx-auto flex h-[3.75rem] w-full items-center justify-between gap-3 px-4 sm:px-7 md:h-[4.75rem] md:gap-5 lg:px-10 2xl:px-14">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          aria-label={copy(language, `${site.name} · Ir al inicio`, `${site.name} · Go to homepage`)}
          className="inline-flex size-10 shrink-0 items-center justify-center rounded-full md:size-12 transition-opacity hover:opacity-70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          <Image
            src="/chrome-flower-header.svg"
            alt=""
            width={48}
            height={48}
            priority
            className="size-full object-contain"
          />
        </Link>

        <nav aria-label={language === 'en' ? 'Primary navigation' : 'Navegación principal'} className="ml-auto hidden md:block">
          <ul className="flex items-center gap-7 xl:gap-10">
            {navigation.map((item, index) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? 'page' : undefined}
                  className={cn(
                    'border-b border-transparent pb-1 text-base font-medium transition-colors hover:border-current focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4',
                    isActive(item.href) && 'border-current'
                  )}
                >
                  {navLabels[index]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex shrink-0 items-center gap-2 md:ml-8 md:gap-5">
          <div role="group" aria-label={language === 'en' ? 'Language' : 'Idioma'} className="relative grid h-9 w-[92px] grid-cols-2 items-center rounded-full border border-line bg-secondary p-1 md:h-11 md:w-[104px]">
            <span
              aria-hidden="true"
              className={cn(
                'pointer-events-none absolute inset-y-1 w-[calc(50%-4px)] rounded-full bg-[#002FA7] shadow-sm transition-[left] duration-200 ease-out motion-reduce:transition-none',
                language === 'es' ? 'left-1' : 'left-1/2'
              )}
            />
            {(['es', 'en'] as const).map((option: Language) => (
              <button
                key={option}
                type="button"
                aria-pressed={language === option}
                onClick={() => setLanguage(option)}
                className={cn(
                  'relative z-10 inline-flex h-full items-center justify-center rounded-full text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2',
                  language === option ? 'text-white' : 'text-[#555] hover:text-[#171717]'
                )}
              >
                {option.toUpperCase()}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setOpen(value => !value)}
            aria-expanded={open}
            aria-controls="header-mobile-nav"
            aria-label={copy(language, open ? 'Cerrar menú' : 'Abrir menú', open ? 'Close menu' : 'Open menu')}
            className="inline-flex size-10 items-center justify-center rounded-full border border-line transition-colors hover:bg-secondary focus-visible:outline focus-visible:outline-2 md:hidden"
          >
            {open ? <X aria-hidden="true" size={18} /> : <Menu aria-hidden="true" size={18} />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="header-mobile-nav"
          aria-label={language === 'en' ? 'Mobile navigation' : 'Navegación móvil'}
          className="absolute right-5 top-full w-[min(20rem,calc(100vw-2.5rem))] rounded-b-2xl border border-line bg-background p-3 shadow-lg md:hidden"
        >
          <ul>
            {navigation.map((item, index) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? 'page' : undefined}
                  onClick={() => setOpen(false)}
                  className={cn(
                    'flex min-h-12 items-center rounded-lg px-4 text-base font-medium transition-colors hover:bg-secondary focus-visible:outline focus-visible:outline-2',
                    isActive(item.href) && 'bg-secondary'
                  )}
                >
                  {navLabels[index]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}
