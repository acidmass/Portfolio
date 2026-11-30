'use client'

import { useEffect, useRef } from 'react'
import { useLanguage } from './language-provider'

export function Collectible() {
  const {language}=useLanguage()
  const frame=useRef<HTMLDivElement>(null)
  useEffect(()=>{
    const host=frame.current
    if(!host)return
    const canvas=host.querySelector('canvas')!
    const poster=host.querySelector('img')!
    const motion=matchMedia('(prefers-reduced-motion: reduce)')
    const controller=new AbortController()
    let model: Awaited<ReturnType<typeof import('@/lib/blister-renderer').createBlisterRenderer>>=null
    let visible=false, loading=false, raf=0, last=0
    let yaw=0,pitch=0,goalX=0,goalY=0
    let drag: {id:number;x:number;y:number}|null=null
    const clamp=(n:number)=>Math.max(-1,Math.min(1,n))
    function stop(){cancelAnimationFrame(raf);raf=0;last=0}
    function tick(now:number){
      raf=0
      if(!model||!visible||document.hidden||motion.matches)return
      const dt=last?Math.min(.08,(now-last)/1000):1/60
      last=now
      const weight=1-Math.exp(-12*dt)
      yaw+=(goalX-yaw)*weight;pitch+=(goalY-pitch)*weight
      model.draw(yaw,pitch)
      if(Math.abs(yaw-goalX)+Math.abs(pitch-goalY)>.0005)raf=requestAnimationFrame(tick)
      else last=0
    }
    function wake(){if(!raf && visible && model && !motion.matches)raf=requestAnimationFrame(tick)}
    function center(){goalX=0;goalY=0;wake()}
    function move(e:PointerEvent){
      if(!e.isPrimary)return
      const rect=canvas.getBoundingClientRect()
      if(e.pointerType==='mouse'){
        goalX=clamp(2*(e.clientX-rect.left)/rect.width-1)*.49
        goalY=-clamp(2*(e.clientY-rect.top)/rect.height-1)*.12
      }else if(drag?.id===e.pointerId){
        goalX=clamp((e.clientX-drag.x)/(rect.width*.42))*.49
        goalY=-clamp((e.clientY-drag.y)/(rect.height*.4))*.12
      }else return
      wake()
    }
    function down(e:PointerEvent){
      if(!e.isPrimary || e.pointerType==='mouse')return
      drag={id:e.pointerId,x:e.clientX,y:e.clientY}
      canvas.setPointerCapture(e.pointerId)
    }
    function release(){drag=null;center()}
    function key(e:KeyboardEvent){
      if(!model||motion.matches)return
      if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
        e.preventDefault();goalX=clamp((goalX+(e.key==='ArrowRight'?.12:-.12))/.49)*.49;wake()
      }else if(e.key==='Home')center()
    }
    function staticView(){stop();poster.style.visibility='visible';canvas.style.visibility='hidden';canvas.tabIndex=-1}
    async function refresh(){
      if(motion.matches){goalX=goalY=yaw=pitch=0;staticView();return}
      if(!visible||document.hidden){stop();return}
      if(!model&&!loading){
        loading=true
        try{
          const {createBlisterRenderer}=await import('@/lib/blister-renderer')
          if(controller.signal.aborted)return
          model=await createBlisterRenderer(canvas,controller.signal)
        }catch{staticView();return}
      }
      if(!model||!visible||document.hidden||motion.matches||controller.signal.aborted)return
      model.resize();model.draw(yaw,pitch)
      poster.style.visibility='hidden';canvas.style.visibility='visible';canvas.tabIndex=0;wake()
    }
    const viewport=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;void refresh()})
    const resize=new ResizeObserver(()=>{if(model&&visible&&!motion.matches){model.resize();model.draw(yaw,pitch)}})
    viewport.observe(host);resize.observe(host)
    const opts={signal:controller.signal}
    canvas.addEventListener('pointermove',move,opts);canvas.addEventListener('pointerdown',down,opts)
    for(const type of ['pointercancel','pointerup','pointerleave','lostpointercapture','blur'])canvas.addEventListener(type,release,opts)
    canvas.addEventListener('keydown',key,opts)
    canvas.addEventListener('webglcontextlost',staticView,opts)
    document.addEventListener('visibilitychange',refresh,opts)
    motion.addEventListener('change',refresh,opts)
    return ()=>{controller.abort();stop();viewport.disconnect();resize.disconnect();model?.dispose()}
  },[])
  const en=language==='en'
  return <div ref={frame} className="relative mx-auto aspect-[3/4] w-full">
    <img src="/images/collectible/reference-poster.webp" width="1200" height="1600" alt={en?'Carmen and Rodolfo in a clear collectible pack with design tools':'Carmen y Rodolfo en un blíster transparente con herramientas de diseño'} className="block size-full object-contain"/>
    <canvas tabIndex={-1} role="img" aria-label={en?'Collectible pack. Move the pointer, drag, or use the arrow keys to tilt.':'Blíster coleccionable. Mueve el puntero, arrastra o usa las flechas para inclinarlo.'} className="invisible absolute inset-0 size-full touch-pan-y focus-visible:outline-[#002FA7]"/>
  </div>
}
