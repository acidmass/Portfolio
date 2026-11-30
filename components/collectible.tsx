'use client'

import { useEffect, useRef } from 'react'
import { useLanguage } from './language-provider'

export function Collectible() {
  const { language } = useLanguage()
  const canvas = useRef<HTMLCanvasElement>(null)
  const poster = useRef<HTMLImageElement>(null)

  useEffect(() => {
    const element = canvas.current
    const still = poster.current
    if (!element || !still) return
    const target = element
    const fallback = still
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const controller = new AbortController()
    let scene: Awaited<ReturnType<typeof import('@/lib/blister-renderer').createBlisterRenderer>> = null
    let visible = false
    let loading = false
    let frame = 0
    let previous = 0
    let elapsed = 0
    function stop() {
      cancelAnimationFrame(frame)
      frame = 0
      previous = 0
    }
    function showPoster() {
      stop()
      fallback.style.visibility = 'visible'
      target.style.visibility = 'hidden'
    }
    function tick(now: number) {
      frame = 0
      if (!scene || !visible || document.hidden || motion.matches) return
      if (previous) elapsed = Math.min(5, elapsed + (now - previous) / 1000)
      previous = now
      scene.draw(elapsed)
      if (elapsed < 5) frame = requestAnimationFrame(tick)
    }
    async function refresh() {
      if (motion.matches) { showPoster(); return }
      if (!visible || document.hidden) { stop(); return }
      if (!scene && !loading) {
        loading = true
        try {
          const { createBlisterRenderer } = await import('@/lib/blister-renderer')
          if (controller.signal.aborted) return
          scene = await createBlisterRenderer(target, controller.signal)
        } catch { showPoster(); return }
      }
      if (!scene || controller.signal.aborted || !visible || document.hidden || motion.matches) return
      scene.resize()
      scene.draw(elapsed)
      fallback.style.visibility = 'hidden'
      target.style.visibility = 'visible'
      if (!frame && elapsed < 5) frame = requestAnimationFrame(tick)
    }
    const viewport = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      void refresh()
    })
    const resize = new ResizeObserver(() => {
      if (visible && scene && !motion.matches) { scene.resize(); scene.draw(elapsed) }
    })
    function lost() {
      showPoster()
      scene?.dispose()
      scene = null
    }
    viewport.observe(target)
    resize.observe(target)
    motion.addEventListener('change', refresh)
    document.addEventListener('visibilitychange', refresh)
    target.addEventListener('webglcontextlost', lost)
    return () => {
      controller.abort()
      stop()
      viewport.disconnect()
      resize.disconnect()
      motion.removeEventListener('change', refresh)
      document.removeEventListener('visibilitychange', refresh)
      target.removeEventListener('webglcontextlost', lost)
      scene?.dispose()
    }
  }, [])

  return (
    <div className="relative mx-auto aspect-[3/4] w-full" role="img"
      aria-label={language === 'en' ? 'Carmen and Rodolfo in a clear collectible pack with design tools' : 'Carmen y Rodolfo en un blíster transparente con sus herramientas de diseño'}>
      <img ref={poster} src="/images/collectible/poster.webp" width="768" height="1024" alt="" className="block size-full object-contain" />
      <canvas ref={canvas} aria-hidden="true" className="pointer-events-none invisible absolute inset-0 size-full" />
    </div>
  )
}
