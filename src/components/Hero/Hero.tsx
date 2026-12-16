import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { PetalCanvas } from '../PetalCanvas'
import {
  heroContent,
  MAVI_NAME,
  relationshipStartShort,
  relationshipStartYear,
  VINI_NAME,
} from '../../data/content'
import { MemoryGlobe } from './MemoryGlobe'

export function Hero() {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)
  const menuButtonRef = useRef<HTMLButtonElement>(null)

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

  const closeMenu = () => setMenuOpen(false)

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
            <a className="nav-note" href="#trilha-sonora">nossa trilha <span aria-hidden="true">↗</span></a>
            <a href="#retrospectiva">Retrospectiva</a>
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
              <a href="#trilha-sonora" onClick={closeMenu}><span>02</span> Trilha sonora</a>
              <a href="#retrospectiva" onClick={closeMenu}><span>03</span> Retrospectiva</a>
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
          <p className="hero-kicker"><span /> Uma coleção de momentos, desde {relationshipStartYear}</p>
          <h1>{VINI_NAME}<span className="hero-ampersand">&amp;</span>{MAVI_NAME}</h1>
          <p className="hero-subtitle">{heroContent.subtitle}</p>
          <a className="hero-link" href="#nossa-historia">
            Conheça a nossa história <span aria-hidden="true">↓</span>
          </a>
        </motion.div>

        <motion.div
          className="hero-art"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15, ease: 'easeOut' }}
        >
          <MemoryGlobe />
        </motion.div>
      </div>

      <div className="hero-bottomline" aria-hidden="true">
        <span>um amor em capítulos</span>
        <span>{relationshipStartShort} — para sempre em construção</span>
      </div>
    </section>
  )
}
