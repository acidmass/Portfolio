'use client'

import { useEffect, useRef, useState } from 'react'
import { useLanguage } from './language-provider'
import { createBlisterRenderer } from '@/lib/blister-renderer'

const artwork = '/images/carmen-blister-clean.svg'
const rotationLimit = 55

export function Collectible() {
  const { language } = useLanguage()
  const english = language === 'en'
  const [ready, setReady] = useState(false)
  const canvas = useRef<HTMLCanvasElement>(null)
  const renderer = useRef<ReturnType<typeof createBlisterRenderer> | null>(null)
  const current = useRef(0)
  const target = useRef(0)
  const drag = useRef<{ x: number; angle: number } | null>(null)
  const hovering = useRef(false)
  const reducedMotion = useRef(false)
  const visible = useRef(true)

  useEffect(() => {
    const element = canvas.current
    if (!element) return

    let mounted = true
    let frame = 0
    let lastDraw = Number.NaN
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    reducedMotion.current = media.matches
    const onMotionChange = () => { reducedMotion.current = media.matches }
    media.addEventListener('change', onMotionChange)

    const clamp = (degrees: number) => Math.max(-rotationLimit, Math.min(rotationLimit, degrees))
    const draw = (value: number) => {
      if (Math.abs(value - lastDraw) < 0.02) return
      renderer.current?.draw(value)
      lastDraw = value
    }

    const animate = (time: number) => {
      if (mounted && visible.current && renderer.current) {
        const idle = !reducedMotion.current && !drag.current && !hovering.current
          ? Math.sin(time / 2200) * 8
          : 0
        const destination = clamp(target.current + idle)
        const smoothing = reducedMotion.current ? 1 : 0.085
        current.current += (destination - current.current) * smoothing
        if (Math.abs(destination - current.current) < 0.015) current.current = destination
        draw(current.current)
      }
      frame = requestAnimationFrame(animate)
    }

    const observer = new ResizeObserver(() => {
      lastDraw = Number.NaN
      renderer.current?.draw(current.current)
    })
    const intersection = new IntersectionObserver(
      entries => { visible.current = Boolean(entries[0]?.isIntersecting) },
      { threshold: 0.01 }
    )
    intersection.observe(element)

    const image = new Image()
    const onContextLost = (event: Event) => {
      event.preventDefault()
      setReady(false)
      renderer.current?.dispose()
      renderer.current = null
    }
    const onContextRestored = () => {
      if (!mounted || !image.complete) return
      try {
        renderer.current = createBlisterRenderer(element, image)
        lastDraw = Number.NaN
        draw(current.current)
        setReady(true)
      } catch {
        setReady(false)
      }
    }
    element.addEventListener('webglcontextlost', onContextLost)
    element.addEventListener('webglcontextrestored', onContextRestored)

    image.onload = () => {
      if (!mounted) return
      onContextRestored()
      observer.observe(element)
    }
    image.onerror = () => setReady(false)
    image.src = artwork
    frame = requestAnimationFrame(animate)

    return () => {
      mounted = false
      cancelAnimationFrame(frame)
      media.removeEventListener('change', onMotionChange)
      element.removeEventListener('webglcontextlost', onContextLost)
      element.removeEventListener('webglcontextrestored', onContextRestored)
      intersection.disconnect()
      observer.disconnect()
      renderer.current?.dispose()
      renderer.current = null
      drag.current = null
    }
  }, [])

  const rotate = (value: number) => {
    target.current = Math.max(-rotationLimit, Math.min(rotationLimit, value))
    if (reducedMotion.current) {
      current.current = target.current
      renderer.current?.draw(current.current)
    }
  }

  return (
    <div className="collectible-float relative mx-auto aspect-[768/1059] w-full max-w-none">
      <img
        src={artwork}
        alt={english
          ? 'Carmen’s collectible figure with design tools and Rodolfo'
          : 'Figura coleccionable de Carmen con portátil, móvil, muestras de color, cuaderno y Rodolfo'}
        className={ready ? 'pointer-events-none absolute inset-0 size-full object-contain opacity-0' : 'size-full object-contain'}
      />
      <canvas
        ref={canvas}
        role="img"
        aria-label={english
          ? 'Interactive 3D relief figure. Drag left or right, or use the arrow keys to rotate it.'
          : 'Figura interactiva con relieve 3D. Desliza a izquierda o derecha o usa las flechas para girarla.'}
        tabIndex={ready ? 0 : -1}
        onKeyDown={event => {
          if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
            event.preventDefault()
            rotate(target.current + (event.key === 'ArrowLeft' ? -8 : 8))
          } else if (event.key === 'Home') {
            rotate(0)
          }
        }}
        onPointerEnter={event => {
          if (event.pointerType === 'mouse') hovering.current = true
        }}
        onPointerLeave={() => { hovering.current = false }}
        onPointerDown={event => {
          if (!ready || !event.isPrimary || (event.pointerType === 'mouse' && event.button !== 0)) return
          drag.current = { x: event.clientX, angle: target.current }
          event.currentTarget.setPointerCapture(event.pointerId)
        }}
        onPointerMove={event => {
          if (!event.isPrimary) return
          if (drag.current) {
            rotate(drag.current.angle + (event.clientX - drag.current.x) * 170 / Math.max(1, event.currentTarget.clientWidth))
          } else if (event.pointerType === 'mouse' && hovering.current) {
            const rect = event.currentTarget.getBoundingClientRect()
            const distance = (event.clientX - rect.left) / rect.width - 0.5
            rotate(distance * 28)
          }
        }}
        onPointerUp={event => {
          if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId)
          drag.current = null
        }}
        onLostPointerCapture={() => { drag.current = null }}
        className={`absolute inset-0 size-full touch-pan-y outline-offset-4 ${ready ? 'cursor-grab active:cursor-grabbing' : 'invisible'}`}
      />
    </div>
  )
}
