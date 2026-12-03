/** Progressive enhancement shared by the case and its standalone review. */
export function enableDeviceMotion(root: HTMLElement) {
  const controller = new AbortController()
  const { signal } = controller
  const reveal = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue
      entry.target.classList.add('minas-arrived')
      reveal.unobserve(entry.target)
    }
  })
  for (const img of root.querySelectorAll<HTMLImageElement>('[data-minas-device]')) {
    reveal.observe(img)
    let active: number | null = null
    let startX = 0
    let startY = 0
    function move(x: number, y: number) {
      const rect = img.getBoundingClientRect()
      const currentX = Number.parseFloat(img.style.getPropertyValue('--drag-x')) || 0
      const left = rect.left - currentX
      const maxX = Math.max(0, Math.min(80, document.documentElement.clientWidth - left - rect.width))
      const minX = Math.min(0, Math.max(-80, -left))
      img.style.setProperty('--drag-x', Math.max(minX, Math.min(x, maxX)) + 'px')
      img.style.setProperty('--drag-y', Math.max(-35, Math.min(y, 35)) + 'px')
    }
    function reset() {
      active = null
      img.classList.remove('minas-dragging')
      img.style.removeProperty('--drag-x')
      img.style.removeProperty('--drag-y')
    }
    img.addEventListener('pointerdown', event => {
      if (!event.isPrimary || event.button !== 0) return
      active = event.pointerId
      startX = event.clientX
      startY = event.clientY
      img.setPointerCapture(active)
      img.classList.add('minas-dragging')
    }, { signal })
    img.addEventListener('pointermove', event => {
      if (active === event.pointerId) move(event.clientX - startX, event.pointerType === 'touch' ? 0 : event.clientY - startY)
    }, { signal })
    img.addEventListener('lostpointercapture', reset, { signal })
    img.addEventListener('pointercancel', reset, { signal })
    img.addEventListener('pointerup', reset, { signal })
    img.addEventListener('keydown', event => {
      const offset = Number.parseFloat(img.style.getPropertyValue('--drag-x')) || 0
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault()
        move(offset + (event.key === 'ArrowLeft' ? -16 : 16), 0)
      } else if (event.key === 'Escape') reset()
    }, { signal })
    img.addEventListener('blur', reset, { signal })
  }
  return () => { reveal.disconnect(); controller.abort() }
}
