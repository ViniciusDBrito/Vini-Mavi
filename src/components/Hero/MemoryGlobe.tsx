import { useEffect, useRef } from 'react'
import type { KeyboardEvent as ReactKeyboardEvent, PointerEvent as ReactPointerEvent } from 'react'
import { timelineEvents } from '../../data/content'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { createGlobe, GLOBE_YEAR_VIEWS } from './globeRenderer'
import { UniverseAura } from './UniverseAura'

/*
 * "Nosso pequeno universo": globo de cristal (globeRenderer.ts) com anel e bolhas
 * em órbita. Gira apenas ao clicar e arrastar, pelas setas ou ao clicar numa bolha.
 */

const INITIAL_ROTATION = (100 * Math.PI) / 180
const INITIAL_ORBIT_ROTATION = (50 * Math.PI) / 180
const ORBIT_TILT = (-11 * Math.PI) / 180
const DEG_PER_PX = 0.4

const orbitMemories = [
  { year: '2024', memory: timelineEvents[3], cover: '/images/globo/capas/capa_2024.jpeg' },
  { year: '2025', memory: timelineEvents[4], cover: '/images/globo/capas/capa_2025.jpeg' },
  { year: '2026', memory: timelineEvents[5], cover: '/images/globo/capas/capa_2026.jpeg' },
]

// Cada bolha representa um ano e leva o globo diretamente ao conjunto daquele ano.
const orbitLayout: [number, number, number][] = [
  [0, -112, 0.95],
  [1, 112, 0.95],
  [2, 0, 1],
]

const orbitItems = orbitLayout.map(([yearIndex, angle, size]) => ({
  ...orbitMemories[yearIndex],
  id: `orbit-${yearIndex}`,
  angle: (angle * Math.PI) / 180,
  size,
  main: true,
  src: orbitMemories[yearIndex].cover,
  globeRotation: GLOBE_YEAR_VIEWS[orbitMemories[yearIndex].year],
}))

export function MemoryGlobe() {
  const reducedMotion = useReducedMotion()
  const artRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const thumbRefs = useRef<(HTMLButtonElement | null)[]>([])
  const backPathRef = useRef<SVGEllipseElement>(null)
  const frontPathRef = useRef<SVGEllipseElement>(null)
  const svgRef = useRef<SVGSVGElement>(null)
  const clipBackRef = useRef<SVGRectElement>(null)
  const clipFrontRef = useRef<SVGRectElement>(null)

  const rotationRef = useRef(INITIAL_ROTATION) // radianos
  const orbitRotationRef = useRef(INITIAL_ORBIT_ROTATION)
  const globeRef = useRef<ReturnType<typeof createGlobe>>(null)
  const sizeRef = useRef({ w: 0, h: 0 })
  const frameRef = useRef<number | null>(null)
  const inertiaRef = useRef<number | null>(null)
  const dragRef = useRef<{ id: number; startX: number; lastX: number; lastT: number; v: number; moved: boolean } | null>(null)
  const animRef = useRef<number | null>(null)

  const renderOrbit = () => {
    const { w, h } = sizeRef.current
    if (!w) return
    const cx = w / 2
    const cy = h / 2
    const rx = w * 0.56
    const ry = rx * 0.36
    const cosT = Math.cos(ORBIT_TILT)
    const sinT = Math.sin(ORBIT_TILT)
    orbitItems.forEach((item, i) => {
      const el = thumbRefs.current[i]
      if (!el) return
      const theta = item.angle + orbitRotationRef.current
      const x = rx * Math.sin(theta)
      const y = ry * Math.cos(theta)
      const depth = Math.cos(theta) // 1 = frente, -1 = atrás
      const X = cx + x * cosT - y * sinT
      const Y = cy + x * sinT + y * cosT
      const scale = item.size * (0.78 + 0.22 * ((depth + 1) / 2))
      el.style.transform = `translate(${X}px, ${Y}px) translate(-50%, -50%) scale(${scale})`
      el.style.zIndex = depth > -0.12 ? String(5 + Math.round(depth * 10)) : '1'
      el.style.opacity = String(0.82 + 0.18 * ((depth + 1) / 2))
      el.style.filter = depth < -0.12 ? 'blur(0.6px) saturate(0.8)' : 'none'
    })
    artRef.current?.querySelectorAll('.universe-orbit').forEach((svg) => svg.setAttribute('viewBox', `0 0 ${w} ${h}`))
    const tr = `rotate(${(ORBIT_TILT * 180) / Math.PI} ${cx} ${cy})`
    ;[backPathRef.current, frontPathRef.current].forEach((el) => {
      if (!el) return
      el.setAttribute('cx', String(cx))
      el.setAttribute('cy', String(cy))
      el.setAttribute('rx', String(rx))
      el.setAttribute('ry', String(ry))
      el.setAttribute('transform', tr)
    })
    clipBackRef.current?.setAttribute('x', '0')
    clipBackRef.current?.setAttribute('y', String(cy - h))
    clipBackRef.current?.setAttribute('width', String(w * 2))
    clipBackRef.current?.setAttribute('height', String(h))
    clipFrontRef.current?.setAttribute('x', String(-w))
    clipFrontRef.current?.setAttribute('y', String(cy))
    clipFrontRef.current?.setAttribute('width', String(w * 3))
    clipFrontRef.current?.setAttribute('height', String(h))
  }

  const scheduleRender = () => {
    if (frameRef.current !== null) return
    frameRef.current = requestAnimationFrame(() => {
      frameRef.current = null
      globeRef.current?.draw(rotationRef.current)
      renderOrbit()
    })
  }

  useEffect(() => {
    if (canvasRef.current) globeRef.current = createGlobe(canvasRef.current)
    const art = artRef.current
    const ro = new ResizeObserver(() => {
      if (art) sizeRef.current = { w: art.clientWidth, h: art.clientHeight }
      scheduleRender()
    })
    if (art) ro.observe(art)
    return () => {
      ro.disconnect()
      ;[frameRef, inertiaRef, animRef].forEach((r) => {
        if (r.current !== null) cancelAnimationFrame(r.current)
        r.current = null
      })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const stopMotion = () => {
    if (inertiaRef.current !== null) cancelAnimationFrame(inertiaRef.current)
    if (animRef.current !== null) cancelAnimationFrame(animRef.current)
    inertiaRef.current = null
    animRef.current = null
  }

  const rotateBy = (radians: number) => {
    rotationRef.current += radians
    orbitRotationRef.current += radians
    scheduleRender()
  }

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return
    stopMotion()
    dragRef.current = { id: event.pointerId, startX: event.clientX, lastX: event.clientX, lastT: performance.now(), v: 0, moved: false }
  }

  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current
    if (!drag || drag.id !== event.pointerId) return
    if (!drag.moved && Math.abs(event.clientX - drag.startX) > 4) {
      drag.moved = true
      event.currentTarget.setPointerCapture(event.pointerId)
      event.currentTarget.classList.add('is-dragging')
    }
    if (!drag.moved) return
    const dx = event.clientX - drag.lastX
    const now = performance.now()
    const dt = Math.max(1, now - drag.lastT)
    drag.v = (dx / dt) * 16 // px por frame
    drag.lastX = event.clientX
    drag.lastT = now
    rotateBy((dx * DEG_PER_PX * Math.PI) / 180)
  }

  const onPointerEnd = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current
    if (!drag || drag.id !== event.pointerId) return
    dragRef.current = null
    event.currentTarget.classList.remove('is-dragging')
    if (!drag.moved || reducedMotion) return
    // impede o clique na miniatura depois de arrastar
    const blockClick = (e: Event) => { e.stopPropagation(); e.preventDefault() }
    window.addEventListener('click', blockClick, { capture: true, once: true })
    setTimeout(() => window.removeEventListener('click', blockClick, { capture: true }), 0)
    let v = Math.max(-40, Math.min(40, drag.v))
    const glide = () => {
      v *= 0.94
      if (Math.abs(v) < 0.05) { inertiaRef.current = null; return }
      rotateBy((v * DEG_PER_PX * Math.PI) / 180)
      inertiaRef.current = requestAnimationFrame(glide)
    }
    inertiaRef.current = requestAnimationFrame(glide)
  }

  const spinTo = (target: number, orbitTarget?: number) => {
    stopMotion()
    if (reducedMotion) {
      rotationRef.current = target
      if (orbitTarget !== undefined) orbitRotationRef.current = orbitTarget
      scheduleRender()
      return
    }
    const start = rotationRef.current
    const orbitStart = orbitRotationRef.current
    const orbitEnd = orbitTarget ?? orbitStart
    const t0 = performance.now()
    const step = (now: number) => {
      const p = Math.min(1, (now - t0) / 900)
      const e = 1 - Math.pow(1 - p, 3)
      rotationRef.current = start + (target - start) * e
      orbitRotationRef.current = orbitStart + (orbitEnd - orbitStart) * e
      scheduleRender()
      animRef.current = p < 1 ? requestAnimationFrame(step) : null
    }
    animRef.current = requestAnimationFrame(step)
  }

  // traz a miniatura clicada para a frente e aponta o globo para o ano correspondente
  const bringToFront = (angle: number, globeRotation: number) => {
    const current = angle + orbitRotationRef.current
    const delta = -Math.atan2(Math.sin(current), Math.cos(current))
    spinTo(globeRotation, orbitRotationRef.current + delta)
  }

  const onKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
    event.preventDefault()
    const step = (2 * Math.PI) / 3
    const globeStep = event.key === 'ArrowRight' ? step : -step
    spinTo(rotationRef.current + globeStep, orbitRotationRef.current + globeStep)
  }

  return (
    <div
      ref={artRef}
      className="universe"
      role="group"
      aria-label="Universo de lembranças. Clique e arraste para os lados para girar, ou use as setas do teclado."
      tabIndex={0}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerEnd}
      onPointerCancel={onPointerEnd}
      onKeyDown={onKeyDown}
    >
      <UniverseAura />
      <div className="universe-sparkles" aria-hidden="true">
        {Array.from({ length: 14 }, (_, i) => (
          <span
            key={i}
            style={{
              left: `${(i * 37) % 100}%`,
              top: `${(i * 53 + 11) % 100}%`,
              animationDelay: `${(i % 7) * 0.6}s`,
              scale: String(0.5 + ((i * 13) % 10) / 10),
            }}
          />
        ))}
      </div>

      <span className="universe-script" aria-hidden="true">
        nosso pequeno<br />universo <em>♡</em>
      </span>

      <svg ref={svgRef} className="universe-orbit" aria-hidden="true">
        <defs>
          <clipPath id="orbit-back-clip"><rect ref={clipBackRef} /></clipPath>
          <clipPath id="orbit-front-clip"><rect ref={clipFrontRef} /></clipPath>
          <linearGradient id="orbit-gold" x1="0" x2="1">
            <stop offset="0" stopColor="#f3c58f" />
            <stop offset="0.5" stopColor="#fff1d6" />
            <stop offset="1" stopColor="#e9a77f" />
          </linearGradient>
        </defs>
        <g clipPath="url(#orbit-back-clip)">
          <ellipse ref={backPathRef} className="orbit-line" />
        </g>
      </svg>

      <div className="universe-sphere" aria-hidden="true">
        <canvas ref={canvasRef} className="universe-canvas" />
        <span className="sphere-heart">♥</span>
      </div>

      <svg className="universe-orbit universe-orbit-front" aria-hidden="true">
        <g clipPath="url(#orbit-front-clip)">
          <ellipse ref={frontPathRef} className="orbit-line" />
        </g>
      </svg>

      {orbitItems.map((item, i) => (
        <button
          key={item.id}
          ref={(el) => { thumbRefs.current[i] = el }}
          type="button"
          className="universe-thumb"
          aria-label={`Trazer para frente: ${item.memory.title} (${item.year})`}
          onClick={() => bringToFront(item.angle, item.globeRotation)}
        >
          <span className="universe-thumb-bubble">
            <img
              src={item.src}
              alt=""
              draggable={false}
              loading="lazy"
              onError={(event) => {
                const image = event.currentTarget
                if (image.dataset.fallback !== 'used') {
                  image.dataset.fallback = 'used'
                  image.src = item.memory.image
                }
              }}
            />
          </span>
          {item.main && <span className="universe-thumb-year">• {item.year}</span>}
        </button>
      ))}

      <p className="universe-hint" aria-hidden="true">
        <span>⟵</span> clique e arraste para girar <span>⟶</span>
      </p>
    </div>
  )
}
