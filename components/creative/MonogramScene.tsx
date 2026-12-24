import { useEffect, useRef } from 'react'
import { Rotate3D } from 'lucide-react'
import { asset } from './portfolio'
import type { Portfolio } from './portfolio'
import type { createSculpture } from './sculpture'

export default function MonogramScene({ t }: Pick<Portfolio, 't'>) {
  const stage = useRef<HTMLButtonElement>(null)
  const surface = useRef<HTMLCanvasElement>(null)
  const poster = useRef<HTMLImageElement>(null)

  useEffect(() => {
    const button = stage.current!
    const canvas = surface.current!
    const image = poster.current!
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    let scene: ReturnType<typeof createSculpture> = null
    let frame = 0,
      lastTime = 0,
      resetTimer = 0,
      startTimer = 0
    let x = 0,
      y = 0,
      toX = 0,
      toY = 0
    let drag: { id: number; left: number; top: number; startX: number; startY: number } | null = null
    let moved = false,
      disposed = false

    // Request frames only while the model is moving. The poster doubles as a
    // lightweight, tilt-responsive fallback for devices without WebGL 2.
    function draw(now: number) {
      frame = 0
      const dt = Math.min(now - lastTime, 48)
      lastTime = now
      const blend = reduced.matches ? 1 : 1 - Math.exp(-dt * (drag ? 0.025 : 0.009))
      x += (toX - x) * blend
      y += (toY - y) * blend
      const moving = Math.abs(toX - x) + Math.abs(toY - y) > 0.001
      let drawn = true
      if (scene && !canvas.hasAttribute('data-lost')) {
        drawn = scene.draw(x, y, moving)
        if (drawn) canvas.toggleAttribute('data-ready', true)
      } else {
        image.style.transform = `perspective(900px) rotateX(${Math.sin(x) * 28}deg) rotateY(${Math.sin(y) * 36}deg) rotateZ(${Math.sin(y) * 0.19}rad)`
      }
      if (moving || !drawn) frame = requestAnimationFrame(draw)
    }

    function update() {
      if (!frame) frame = requestAnimationFrame(draw)
    }

    function reset() {
      clearTimeout(resetTimer)
      resetTimer = 0
      toX = 0
      toY = 0
      update()
    }

    function restLater() {
      if (!reduced.matches) resetTimer = window.setTimeout(reset, 2400)
    }

    function pointerDown(event: PointerEvent) {
      if (!event.isPrimary || event.button !== 0) return
      clearTimeout(resetTimer)
      resetTimer = 0
      button.setPointerCapture(event.pointerId)
      moved = false
      drag = { id: event.pointerId, left: event.clientX, top: event.clientY, startX: x, startY: y }
    }

    function pointerMove(event: PointerEvent) {
      if (drag && event.pointerId === drag.id) {
        const dx = event.clientX - drag.left,
          dy = event.clientY - drag.top
        if (Math.abs(dx) + Math.abs(dy) > 4) moved = true
        const speed = 6.8 / canvas.clientWidth
        toX = drag.startX + dy * speed
        toY = drag.startY + dx * speed
      } else if (!drag && event.pointerType === 'mouse' && !reduced.matches && !resetTimer) {
        const box = canvas.getBoundingClientRect()
        toX = 0.2 * ((event.clientY - box.top) / box.height - 0.5)
        toY = 0.29 * ((event.clientX - box.left) / box.width - 0.5)
      } else return
      update()
    }

    function endDrag(event: PointerEvent) {
      if (drag?.id !== event.pointerId) return
      drag = null
      restLater()
    }

    function leave() {
      if (!drag && !resetTimer && !reduced.matches) reset()
    }

    function turn(event: MouseEvent) {
      if (moved && event.detail !== 0) return
      clearTimeout(resetTimer)
      // A tap reveals the other side of the bevel without turning the initials edge-on.
      toX = 0
      toY = toY > 0.35 ? 0 : 0.68
      restLater()
      update()
    }

    function keyDown(event: KeyboardEvent) {
      switch (event.key) {
        case 'ArrowUp':
          toX -= 0.4
          break
        case 'ArrowDown':
          toX += 0.4
          break
        case 'ArrowLeft':
          toY -= 0.4
          break
        case 'ArrowRight':
          toY += 0.4
          break
        case 'Home':
          reset()
          break
        default:
          return
      }
      event.preventDefault()
      clearTimeout(resetTimer)
      resetTimer = 0
      update()
    }

    function lost(event: Event) {
      event.preventDefault()
      canvas.removeAttribute('data-ready')
      canvas.setAttribute('data-lost', '')
      update()
    }

    function resize() {
      scene?.resize()
      update()
    }

    function restore() {
      canvas.removeAttribute('data-lost')
      resize()
    }

    const observer = new ResizeObserver(resize)
    async function start() {
      try {
        const { createSculpture } = await import('./sculpture')
        if (disposed) return
        scene = createSculpture(canvas)
        if (scene) {
          scene.resize()
          observer.observe(canvas)
        }
      } catch {
        scene = null
      }
    }
    // Let the content paint before initializing the WebGL context.
    const init = requestAnimationFrame(() => {
      startTimer = window.setTimeout(start, 40)
    })
    canvas.addEventListener('webglcontextlost', lost)
    canvas.addEventListener('webglcontextrestored', restore)
    button.addEventListener('pointerdown', pointerDown)
    button.addEventListener('pointermove', pointerMove)
    button.addEventListener('lostpointercapture', endDrag)
    button.addEventListener('pointerleave', leave)
    button.addEventListener('click', turn)
    button.addEventListener('keydown', keyDown)
    return () => {
      disposed = true
      clearTimeout(startTimer)
      clearTimeout(resetTimer)
      cancelAnimationFrame(init)
      cancelAnimationFrame(frame)
      observer.disconnect()
      scene?.dispose()
      canvas.removeEventListener('webglcontextlost', lost)
      canvas.removeEventListener('webglcontextrestored', restore)
      button.removeEventListener('pointerdown', pointerDown)
      button.removeEventListener('pointermove', pointerMove)
      button.removeEventListener('lostpointercapture', endDrag)
      button.removeEventListener('pointerleave', leave)
      button.removeEventListener('click', turn)
      button.removeEventListener('keydown', keyDown)
    }
  }, [])

  return (
    <button
      className="monogram-stage"
      type="button"
      ref={stage}
      aria-label={t(
        'Drag to rotate the SP logo or use the arrow keys. Press Home to reset.',
        'لوگوی سه‌بعدی SP. برای چرخاندن بکشید یا از کلیدهای جهت‌دار استفاده کنید. برای بازنشانی کلید Home را بزنید.',
      )}
    >
      <span className="monogram-art" aria-hidden="true">
        <canvas ref={surface} />
        <img
          ref={poster}
          src={asset("sp-3d.webp")}
          alt=""
          width="1216"
          height="1216"
          fetchPriority="high"
          draggable={false}
        />
      </span>
      <span className="rotate-hint flex items-center gap-2.5" aria-hidden="true">
        <Rotate3D size={22} strokeWidth={1.6} /> {t('Drag to rotate', 'برای چرخاندن بکشید')}
      </span>
    </button>
  )
}
