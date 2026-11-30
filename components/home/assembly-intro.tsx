'use client'

import { useEffect, useRef, useState } from 'react'
import { Collectible } from '@/components/collectible'

type AssemblyIntroProps = {
  /** Optional generated assembly video. The 3D collectible remains the interactive end state. */
  src?: string
}

export function AssemblyIntro({ src }: AssemblyIntroProps) {
  const video = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)
  const [finished, setFinished] = useState(!src)

  useEffect(() => {
    if (!src) {
      return
    }

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (reduced.matches) return

    let mounted = true
    let hasStarted = false
    const element = video.current
    if (!element) return

    const begin = async () => {
      if (!mounted || hasStarted) return
      hasStarted = true
      try {
        await element.play()
        if (mounted) setPlaying(true)
      } catch {
        if (mounted) setFinished(true)
      }
    }

    const onReduced = () => {
      if (reduced.matches) {
        element.pause()
        setPlaying(false)
        setFinished(true)
      }
    }

    reduced.addEventListener('change', onReduced)
    element.addEventListener('canplay', begin)

    // Start from cached media, too.
    if (element.readyState >= HTMLMediaElement.HAVE_FUTURE_DATA) void begin()

    return () => {
      mounted = false
      element.pause()
      element.removeEventListener('canplay', begin)
      reduced.removeEventListener('change', onReduced)
    }
  }, [src])

  return (
    <div className="relative w-full">
      <Collectible />
      {src && !finished && (
        <video
          ref={video}
          src={src}
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
          onEnded={() => { setPlaying(false); setFinished(true) }}
          onError={() => { setPlaying(false); setFinished(true) }}
          className={`pointer-events-none absolute inset-0 z-10 size-full bg-white object-contain transition-opacity duration-500 ${playing ? 'opacity-100' : 'opacity-0'}`}
        />
      )}
    </div>
  )
}
