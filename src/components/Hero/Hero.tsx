import { useEffect, useRef, useState } from 'react'
import type {
  CSSProperties,
  KeyboardEvent as ReactKeyboardEvent,
  PointerEvent as ReactPointerEvent,
} from 'react'
import { motion } from 'framer-motion'
import { PetalCanvas } from '../PetalCanvas'
import { heroContent, MAVI_NAME, relationshipStartDate, timelineEvents, VINI_NAME } from '../../data/content'
import { useCountdown } from '../../hooks/useCountdown'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const globePhotoTiles = [
  { latitude: -60, count: 4, offset: 45 },
  { latitude: -30, count: 8, offset: 22.5 },
  { latitude: 0, count: 12, offset: 0 },
  { latitude: 30, count: 8, offset: 22.5 },
  { latitude: 60, count: 4, offset: 45 },
].flatMap(({ latitude, count, offset }, rowIndex) => (
  Array.from({ length: count }, (_, tileIndex) => ({
    id: `${rowIndex}-${tileIndex}`,
    latitude,
    longitude: (360 * tileIndex) / count + offset,
    width: (100 * Math.PI * Math.cos((latitude * Math.PI) / 180)) / count,
    memory: timelineEvents[
      (rowIndex === 2 ? Math.floor(tileIndex / 2) : tileIndex + rowIndex * 2) % timelineEvents.length
    ],
  }))
))

const currentYear = String(new Date().getFullYear())
const rotationStep = 360 / timelineEvents.length
const globeAnchorOffset = 15

function getMemoryIndexForRotation(rotationY: number) {
  const normalizedRotation = ((rotationY % 360) + 360) % 360
  return Math.round((360 - normalizedRotation - globeAnchorOffset) / rotationStep) % timelineEvents.length
}

export function Hero() {
  const duration = useCountdown(relationshipStartDate)
  const reducedMotion = useReducedMotion()
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeMemoryIndex, setActiveMemoryIndex] = useState(5)
  const [globeRotation, setGlobeRotation] = useState({
    x: -6,
    y: -(globeAnchorOffset + rotationStep * 5),
  })
  const [isDraggingGlobe, setIsDraggingGlobe] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const dragRef = useRef<{
    pointerId: number
    lastX: number
    lastY: number
    velocityX: number
    velocityY: number
  } | null>(null)
  const globeRotationRef = useRef(globeRotation)
  const inertiaFrameRef = useRef<number | null>(null)
  const activeMemory = timelineEvents[activeMemoryIndex]

  useEffect(() => {
    if (!menuOpen) return

    const closeOnOutsideClick = (event: PointerEvent) => {
      if (event.target instanceof Node && menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuOpen(false)
      }
    }
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        menuButtonRef.current?.focus()
      }
    }

    document.addEventListener('pointerdown', closeOnOutsideClick)
    document.addEventListener('keydown', closeOnEscape)
    return () => {
      document.removeEventListener('pointerdown', closeOnOutsideClick)
      document.removeEventListener('keydown', closeOnEscape)
    }
  }, [menuOpen])

  useEffect(() => {
    return () => {
      if (inertiaFrameRef.current !== null) {
        window.cancelAnimationFrame(inertiaFrameRef.current)
      }
    }
  }, [])

  const closeMenu = () => setMenuOpen(false)
  const updateGlobeRotation = (x: number, y: number) => {
    const nextRotation = {
      x: Math.max(-78, Math.min(78, x)),
      y: ((y % 360) + 360) % 360,
    }
    globeRotationRef.current = nextRotation
    setGlobeRotation(nextRotation)
    setActiveMemoryIndex(getMemoryIndexForRotation(nextRotation.y))
  }
  const selectMemory = (index: number) => {
    setActiveMemoryIndex(index)
    updateGlobeRotation(
      globeRotationRef.current.x,
      -(globeAnchorOffset + rotationStep * index),
    )
  }
  const handleGlobePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return
    if (inertiaFrameRef.current !== null) {
      window.cancelAnimationFrame(inertiaFrameRef.current)
      inertiaFrameRef.current = null
    }
    dragRef.current = {
      pointerId: event.pointerId,
      lastX: event.clientX,
      lastY: event.clientY,
      velocityX: 0,
      velocityY: 0,
    }
    event.currentTarget.setPointerCapture(event.pointerId)
    setIsDraggingGlobe(true)
  }
  const handleGlobePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current
    if (!drag || drag.pointerId !== event.pointerId) return

    const deltaX = event.clientX - drag.lastX
    const deltaY = event.clientY - drag.lastY
    drag.lastX = event.clientX
    drag.lastY = event.clientY
    drag.velocityY = Math.max(-12, Math.min(12, deltaX * 0.45))
    drag.velocityX = Math.max(-12, Math.min(12, -deltaY * 0.35))

    updateGlobeRotation(
      globeRotationRef.current.x - deltaY * 0.35,
      globeRotationRef.current.y + deltaX * 0.45,
    )
  }
  const finishGlobeDrag = (event: ReactPointerEvent<HTMLDivElement>, cancelled = false) => {
    const drag = dragRef.current
    if (!drag || drag.pointerId !== event.pointerId) return
    dragRef.current = null
    setIsDraggingGlobe(false)

    if (cancelled || reducedMotion) return
    let velocityX = drag.velocityX
    let velocityY = drag.velocityY
    const continueGliding = () => {
      velocityX *= 0.92
      velocityY *= 0.92
      if (Math.abs(velocityX) < 0.08 && Math.abs(velocityY) < 0.08) {
        inertiaFrameRef.current = null
        return
      }
      updateGlobeRotation(
        globeRotationRef.current.x + velocityX,
        globeRotationRef.current.y + velocityY,
      )
      inertiaFrameRef.current = window.requestAnimationFrame(continueGliding)
    }
    inertiaFrameRef.current = window.requestAnimationFrame(continueGliding)
  }
  const handleGlobePointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    finishGlobeDrag(event)
  }
  const handleGlobeKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    const keyRotations: Record<string, [number, number]> = {
      ArrowDown: [12, 0],
      ArrowLeft: [0, -rotationStep],
      ArrowRight: [0, rotationStep],
      ArrowUp: [-12, 0],
    }
    const rotation = keyRotations[event.key]
    if (!rotation) return
    event.preventDefault()
    updateGlobeRotation(
      globeRotationRef.current.x + rotation[0],
      globeRotationRef.current.y + rotation[1],
    )
  }

  return (
    <section id="inicio" className="hero-section">
      <PetalCanvas />
      <header className="site-header">
        <a className="brand-mark" href="#inicio" aria-label="Vini e Mavi — início">
          <span className="brand-monogram">V<span>&amp;</span>M</span>
          <span className="brand-caption">arquivo afetivo</span>
        </a>
        <div className="header-actions">
          <nav className="site-nav" aria-label="Navegação principal">
            <a href="#nossa-historia">Nossa história</a>
            <a href="#retrospectiva">Retrospectiva</a>
            <a className="nav-note" href="#trilha-sonora">nossa trilha <span aria-hidden="true">↗</span></a>
          </nav>
          <div className="site-menu" ref={menuRef}>
            <button
              ref={menuButtonRef}
              className="menu-toggle"
              type="button"
              aria-expanded={menuOpen}
              aria-controls="site-menu-panel"
              aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span className={`menu-toggle-icon${menuOpen ? ' is-open' : ''}`} aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
              <span className="menu-toggle-label">Menu</span>
            </button>
            <nav
              id="site-menu-panel"
              className="site-menu-panel"
              aria-label="Menu de navegação"
              hidden={!menuOpen}
            >
              <p>explore o arquivo</p>
              <a href="#inicio" onClick={closeMenu}><span>00</span> Início</a>
              <a href="#nossa-historia" onClick={closeMenu}><span>01</span> Nossa história</a>
              <a href="#retrospectiva" onClick={closeMenu}><span>02</span> Retrospectiva</a>
              <a href="#trilha-sonora" onClick={closeMenu}><span>03</span> Trilha sonora</a>
              <a href="#motivos" onClick={closeMenu}><span>04</span> Pote de motivos</a>
            </nav>
          </div>
        </div>
      </header>

      <div className="hero-layout">
        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: 'easeOut' }}
        >
          <p className="hero-kicker"><span /> Uma coleção de momentos, desde 2021</p>
          <h1>{VINI_NAME}<span className="hero-ampersand">&amp;</span>{MAVI_NAME}</h1>
          <p className="hero-subtitle">{heroContent.subtitle}</p>
          <div className="hero-meta">
            <span className="hero-meta-rule" />
            <p>
              Juntos há <strong>{duration.years} anos, {duration.months} meses e {duration.days} dias</strong>
            </p>
          </div>
          <a className="hero-link" href="#nossa-historia">
            Conheça a nossa história <span aria-hidden="true">↓</span>
          </a>
        </motion.div>

        <motion.div
          className="hero-art"
          role="region"
          aria-label="Universo de lembranças"
          aria-roledescription="carrossel"
          initial={{ opacity: 0, y: 24, rotate: 1.5 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ duration: 0.9, delay: 0.15, ease: 'easeOut' }}
        >
          <div className="hero-art-backdrop" aria-hidden="true" />
          <span className="hero-art-script" aria-hidden="true">nosso pequeno<br />universo ♡</span>
          <div className="hero-orbit-ring" aria-hidden="true" />
          <div className="hero-orbit-wheel">
            {timelineEvents.map((event, index) => (
              <div
                key={event.id}
                className="hero-orbit-planet"
                style={{
                  '--planet-angle': `${(360 * index) / timelineEvents.length}deg`,
                } as CSSProperties}
              >
                <button
                  className="hero-orbit-thumb"
                  type="button"
                  aria-label={`Mostrar lembrança: ${event.title}`}
                  aria-pressed={index === activeMemoryIndex}
                  onClick={() => selectMemory(index)}
                >
                  <span className="hero-orbit-thumb-face">
                    <img src={event.image} alt="" loading="lazy" />
                    <span className="hero-orbit-year" aria-hidden="true">
                      {event.date.match(/\d{4}/)?.[0] ?? currentYear}
                    </span>
                  </span>
                </button>
              </div>
            ))}
          </div>
          <figure className="hero-memory-globe" aria-label={activeMemory.alt}>
            <div
              className={`hero-globe-surface${isDraggingGlobe ? ' is-dragging' : ''}`}
              role="group"
              aria-label="Globo de fotos. Arraste para girar ou use as setas do teclado."
              tabIndex={0}
              onPointerDown={handleGlobePointerDown}
              onPointerMove={handleGlobePointerMove}
              onPointerUp={handleGlobePointerUp}
              onPointerCancel={(event) => finishGlobeDrag(event, true)}
              onKeyDown={handleGlobeKeyDown}
            >
              <div
                className="hero-globe-photos"
                style={{
                  '--globe-rotation-x': `${globeRotation.x}deg`,
                  '--globe-rotation-y': `${globeRotation.y}deg`,
                } as CSSProperties}
                aria-hidden="true"
              >
                {globePhotoTiles.map((tile) => (
                  <img
                    key={tile.id}
                    className="hero-globe-photo-tile"
                    src={tile.memory.image}
                    alt=""
                    draggable={false}
                    loading="lazy"
                    style={{
                      '--tile-longitude': `${tile.longitude}deg`,
                      '--tile-tilt': `${-tile.latitude}deg`,
                      '--tile-width': `${tile.width}%`,
                    } as CSSProperties}
                  />
                ))}
                <span className="hero-globe-heart">♡</span>
              </div>
              <span className="hero-globe-shade" aria-hidden="true" />
            </div>
            <figcaption>
              <span>momento em destaque</span>
              <strong>{activeMemory.title}</strong>
              <time>{activeMemory.date.match(/\d{4}/)?.[0] ?? currentYear}</time>
            </figcaption>
          </figure>
          <div className="hero-orbit-controls" aria-label="Controles do universo">
            <span>arraste para girar</span>
            <span>{String(activeMemoryIndex + 1).padStart(2, '0')} / {String(timelineEvents.length).padStart(2, '0')}</span>
          </div>
        </motion.div>
      </div>

      <div className="hero-bottomline" aria-hidden="true">
        <span>um amor em capítulos</span>
        <span>12°06'21 — para sempre em construção</span>
      </div>
    </section>
  )
}
