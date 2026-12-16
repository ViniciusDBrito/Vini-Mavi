import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { retrospectiveCover, retrospectiveEvents, relationshipStartDisplay } from '../data/content'
import { useReducedMotion } from '../hooks/useReducedMotion'

export function Retrospective() {
  const [isStarted, setIsStarted] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)
  const reducedMotion = useReducedMotion()
  const event = retrospectiveEvents[activeIndex]
  const isFirstEvent = activeIndex === 0
  const isLastEvent = activeIndex === retrospectiveEvents.length - 1

  return (
    <section id="retrospectiva" className="retrospective-section">
      <AnimatePresence mode="wait" initial={false}>
        {!isStarted ? (
          <motion.div
            key="retrospective-cover"
            className="retrospective-intro"
            initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: reducedMotion ? 0.15 : 0.4, ease: 'easeOut' }}
          >
            <header className="retrospective-heading">
              <p className="eyebrow">03 / Retrospectiva dos últimos anos</p>
              <h2 id="retrospective-title">O que foi bom merece ser lembrado</h2>
              <p className="retrospective-subtitle">Retrospectiva do casal do momento!</p>
            </header>

            <div className="retrospective-card retrospective-cover">
              <div className="retrospective-cover-moment">
                <figure className="retrospective-cover-photo">
                  <img src={retrospectiveCover.image} alt={retrospectiveCover.alt} />
                  <figcaption>
                    <span>{retrospectiveCover.caption}</span>
                    <strong>{retrospectiveCover.date}</strong>
                  </figcaption>
                  <span className="retrospective-cover-stamp" aria-hidden="true">♥</span>
                </figure>
                <div className="retrospective-cover-copy">
                  <p className="retrospective-cover-date">desde {relationshipStartDisplay}</p>
                  <h3>Reviva cada capítulo!</h3>
                  <p className="retrospective-cover-description">
                    Muitos momentos incríveis, risadas e aprendizados
                  </p>
                  <button
                    type="button"
                    className="retrospective-start"
                    onClick={() => {
                      setActiveIndex(0)
                      setIsStarted(true)
                    }}
                  >
                    Iniciar retrospectiva <span aria-hidden="true">→</span>
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="retrospective-story"
            className="retrospective-story"
            initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: reducedMotion ? 0.15 : 0.4, ease: 'easeOut' }}
          >
            <header className="retrospective-heading">
              <p className="eyebrow">03 / Retrospectiva dos últimos anos</p>
              <h2>O que foi bom merece ser lembrado</h2>
              <p className="retrospective-subtitle">Retrospectiva do casal do momento!</p>
            </header>

            <div className="retrospective-card">
              <motion.article
                key={event.id}
                className={`retrospective-moment event-${event.id} ${activeIndex % 2 === 1 ? 'is-reversed' : ''} ${event.secondaryImage || event.secondaryVideo ? 'has-secondary-photos' : ''}`}
                aria-live="polite"
                initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: reducedMotion ? 0.15 : 0.35, ease: 'easeOut' }}
              >
                <div className="retrospective-photos">
                  <figure className="retrospective-photo">
                    <img src={event.image} alt={event.alt} />
                    <figcaption>um momento nosso</figcaption>
                  </figure>
                  {(event.secondaryImage || event.secondaryVideo) && (
                    <figure className={`retrospective-photo retrospective-photo-secondary ${event.secondaryPosition ? `is-${event.secondaryPosition}` : ''}`}>
                      {event.secondaryVideo ? (
                        <video
                          src={event.secondaryVideo}
                          controls
                          playsInline
                          preload="metadata"
                          aria-label={event.secondaryAlt ?? 'Vídeo do momento'}
                        />
                      ) : event.secondaryImage ? (
                        <img src={event.secondaryImage} alt={event.secondaryAlt ?? ''} />
                      ) : null}
                    </figure>
                  )}
                </div>
                <div className="retrospective-copy">
                  <p className="retrospective-date">{event.date}</p>
                  <h3>{event.title}</h3>
                  <p className="retrospective-description">{event.description}</p>
                </div>
              </motion.article>
            </div>
            <div className="retrospective-controls" aria-label="Navegar pela retrospectiva">
              <button
                type="button"
                className="retrospective-back"
                onClick={() => setActiveIndex((index) => Math.max(index - 1, 0))}
                disabled={isFirstEvent}
                aria-label="Voltar ao momento anterior"
              >
                ←
              </button>
              <button
                type="button"
                className="retrospective-next"
                onClick={() => setActiveIndex((index) => Math.min(index + 1, retrospectiveEvents.length - 1))}
                disabled={isLastEvent}
                aria-label={isLastEvent ? 'Fim da retrospectiva' : 'Ver próximo momento'}
              >
                <span aria-hidden="true">→</span>
              </button>
              {isLastEvent && (
                <button
                  type="button"
                  className="retrospective-restart"
                  onClick={() => setIsStarted(false)}
                >
                  Voltar à abertura
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
