'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { useLanguage } from '@/components/language-provider'

export function InteractiveName() {
  const { language } = useLanguage()
  const ref = useRef<HTMLSpanElement>(null)
  const [underlined, setUnderlined] = useState(false)
  const [portraitVisible, setPortraitVisible] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setUnderlined(true) },
      { threshold: 0.6 },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!portraitVisible) return
    const hideOutside = (event: PointerEvent) => {
      if (!ref.current?.contains(event.target as Node)) setPortraitVisible(false)
    }
    const hideEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setPortraitVisible(false)
    }
    document.addEventListener('pointerdown', hideOutside)
    document.addEventListener('keydown', hideEscape)
    return () => {
      document.removeEventListener('pointerdown', hideOutside)
      document.removeEventListener('keydown', hideEscape)
    }
  }, [portraitVisible])

  return (
    <span ref={ref} className="interactive-name relative inline-block">
      <button
        type="button"
        aria-label={language === 'en' ? 'Carmen María — show portrait' : 'Carmen María — mostrar retrato'}
        aria-expanded={portraitVisible}
        onPointerEnter={(event) => {
          if (event.pointerType === 'mouse' || event.pointerType === 'pen') setPortraitVisible(true)
        }}
        onPointerLeave={(event) => {
          if (event.pointerType === 'mouse' || event.pointerType === 'pen') setPortraitVisible(false)
        }}
        onClick={() => {
          if (window.matchMedia('(hover: hover)').matches) setPortraitVisible(true)
          else setPortraitVisible((value) => !value)
        }}
        onFocus={(event) => {
          if (event.currentTarget.matches(':focus-visible')) setPortraitVisible(true)
        }}
        onBlur={(event) => {
          if (event.relatedTarget && ref.current?.contains(event.relatedTarget as Node)) return
          if (!window.matchMedia('(hover: none)').matches) setPortraitVisible(false)
        }}
        className={`interactive-name-trigger relative cursor-pointer border-0 bg-transparent p-0 text-inherit outline-offset-8 after:absolute after:bottom-[-.075em] after:left-0 after:h-[.055em] after:w-full after:origin-left after:bg-current after:transition-transform after:duration-1000 after:ease-[cubic-bezier(.16,1,.3,1)] ${underlined ? 'after:scale-x-100' : 'after:scale-x-0'} focus-visible:outline focus-visible:outline-2 focus-visible:outline-white motion-reduce:after:transition-none`}
      >
        Carmen María
      </button>
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute left-[45%] top-[calc(100%+12px)] z-30 block w-[min(48vw,190px)] overflow-hidden rounded-[3px] bg-[#002FA7] shadow-[0_20px_50px_rgba(0,0,0,.24)] transition-[opacity,transform] duration-500 ease-[cubic-bezier(.16,1,.3,1)] md:left-[calc(100%+20px)] md:top-[-40px] md:w-[240px] ${portraitVisible ? 'translate-y-0 rotate-[-4deg] opacity-100' : 'translate-y-4 rotate-[-1deg] opacity-0'}`}
      >
        <span className="relative block aspect-[4/5] w-full">
          <Image
            src="/images/carmen-maria-perez-cv.png"
            alt=""
            fill
            sizes="(max-width: 768px) 190px, 240px"
            className="object-cover grayscale contrast-125 mix-blend-luminosity"
          />
        </span>
      </span>
    </span>
  )
}
