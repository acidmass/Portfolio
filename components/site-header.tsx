'use client'

import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { useLanguage } from '@/components/language-provider'
import { copy, type Language } from '@/lib/i18n'
import { navigation, site } from '@/lib/site'
import { cn } from '@/lib/utils'

export function SiteHeader() {
  const pathname = usePathname()
  const header = useRef<HTMLElement>(null)
  const menuButton = useRef<HTMLButtonElement>(null)
  const [open, setOpen] = useState(false)
  const { language, setLanguage } = useLanguage()
  const navLabels = language === 'en' ? ['Work', 'About', 'Contact'] : ['Proyectos', 'Sobre mí', 'Contacto']
  const isActive = (href: string) => pathname === href || (href === '/work' && pathname.startsWith('/projects'))

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!open) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        menuButton.current?.focus()
      }
    }
    const desktop = window.matchMedia('(min-width: 48rem)')
    const onDesktop = () => { if (desktop.matches) setOpen(false) }
    window.addEventListener('keydown', onKeyDown)
    desktop.addEventListener('change', onDesktop)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
      desktop.removeEventListener('change', onDesktop)
    }
  }, [open])

  return (
    <header ref={header} className="sticky top-0 z-50 bg-white text-[#090909]">
      <div className="relative z-50 mx-auto flex h-[3.75rem] w-full items-center justify-between gap-3 bg-white px-4 sm:px-7 md:h-[4.75rem] md:gap-5 lg:px-10 2xl:px-14">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          aria-label={copy(language, `${site.name} · Ir al inicio`, `${site.name} · Go to homepage`)}
          className="inline-flex size-10 shrink-0 items-center justify-center rounded-full transition-opacity hover:opacity-70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 md:size-12"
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
                    'border-b-2 border-transparent pb-1 text-[13px] font-bold uppercase tracking-[0.055em] text-[#090909] transition-colors hover:border-[#002FA7] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4',
                    isActive(item.href) && 'border-[#002FA7]'
                  )}
                >
                  {navLabels[index]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex shrink-0 items-center gap-2 md:ml-8 md:gap-5">
          <div
            role="group"
            aria-label={language === 'en' ? 'Language' : 'Idioma'}
            className="language-plastic-switch relative grid h-9 w-[92px] grid-cols-2 items-center rounded-full p-1 md:h-11 md:w-[104px]"
          >
            <span
              aria-hidden="true"
              className={cn(
                'language-plastic-active pointer-events-none absolute inset-y-1 w-[calc(50%-4px)] rounded-full transition-[left] duration-300 ease-[cubic-bezier(.2,.8,.2,1)] motion-reduce:transition-none',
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
                  'relative z-10 inline-flex h-full items-center justify-center rounded-full text-xs font-bold tracking-wide transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 md:text-sm',
                  language === option ? 'text-white' : 'text-[#111] hover:text-[#002FA7]'
                )}
              >
                {option.toUpperCase()}
              </button>
            ))}
          </div>
          <button
            ref={menuButton}
            type="button"
            onClick={() => setOpen(value => !value)}
            aria-expanded={open}
            aria-controls="header-mobile-nav"
            aria-label={copy(language, open ? 'Cerrar menú' : 'Abrir menú', open ? 'Close menu' : 'Open menu')}
            className={cn(
              'menu-two-lines relative inline-flex size-11 shrink-0 items-center justify-center rounded-full text-[#090909] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 md:hidden',
              open && 'is-open'
            )}
          >
            <span className="menu-two-lines-top" aria-hidden="true" />
            <span className="menu-two-lines-bottom" aria-hidden="true" />
          </button>
        </div>
      </div>

      <nav
        id="header-mobile-nav"
        aria-label={language === 'en' ? 'Mobile navigation' : 'Navegación móvil'}
        aria-hidden={!open}
        inert={!open}
        className={cn('mobile-menu-panel fixed inset-x-0 bottom-0 top-[3.75rem] z-40 overflow-y-auto overscroll-contain bg-[#002FA7] text-white md:hidden', open && 'is-open')}
      >
        <div className="flex min-h-full flex-col justify-between px-6 pb-[max(2rem,env(safe-area-inset-bottom))] pt-12 sm:px-10">
          <div>
            <p className="mobile-menu-intro mb-10 text-sm font-medium tracking-tight text-white/70">
              {copy(language, 'Explora mi trabajo', 'Explore my work')}
            </p>
            <ul className="space-y-3">
              {navigation.map((item, index) => (
                <li key={item.href} className="mobile-menu-item" style={{ transitionDelay: `${100 + index * 75}ms` }}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? 'page' : undefined}
                    onClick={() => setOpen(false)}
                    className={cn(
                      'block py-2 text-[clamp(2.45rem,9.5vw,5.25rem)] font-semibold uppercase leading-[1.1] tracking-[-0.05em] text-white transition-[opacity,transform] duration-300 hover:translate-x-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white',
                      isActive(item.href) ? 'opacity-100' : 'opacity-85 hover:opacity-100'
                    )}
                  >
                    {navLabels[index]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="mobile-menu-foot mt-12 border-t border-white/35 pt-6">
            <p className="text-sm font-medium">{site.name}</p>
            <p className="mt-1 text-xs text-white/75">{copy(language, 'Diseño web · UI/UX · Diseño visual', 'Web design · UI/UX · Visual design')}</p>
          </div>
        </div>
      </nav>
    </header>
  )
}
