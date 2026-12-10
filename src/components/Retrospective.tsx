import { motion } from 'framer-motion'
import { useState } from 'react'
import { timelineEvents } from '../data/content'
import { useReducedMotion } from '../hooks/useReducedMotion'

export function Retrospective() {
  const [activeIndex, setActiveIndex] = useState(0)
  const reducedMotion = useReducedMotion()
  const event = timelineEvents[activeIndex]
  const isFirstEvent = activeIndex === 0
  const isLastEvent = activeIndex === timelineEvents.length - 1

  return (
    <section id="retrospectiva" className="retrospective-section">
      <header className="retrospective-heading">
        <p className="eyebrow">02 / em retrospectiva</p>
        <h2>Tudo desses últimos 2 anos</h2>
        <p className="retrospective-subtitle">Retrospectiva do casal</p>
      </header>

      <div className="retrospective-card">
        <motion.article
          key={event.id}
          className={`retrospective-moment ${activeIndex % 2 === 1 ? 'is-reversed' : ''}`}
          aria-live="polite"
          initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reducedMotion ? 0.15 : 0.35, ease: 'easeOut' }}
        >
          <figure className="retrospective-photo">
            <img src={event.image} alt={event.alt} />
            <figcaption>um momento nosso</figcaption>
          </figure>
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
          onClick={() => setActiveIndex((index) => Math.min(index + 1, timelineEvents.length - 1))}
          disabled={isLastEvent}
          aria-label={isLastEvent ? 'Fim da retrospectiva' : 'Ver próximo momento'}
        >
          <span aria-hidden="true">→</span>
        </button>
        {isLastEvent && (
          <button
            type="button"
            className="retrospective-restart"
            onClick={() => setActiveIndex(0)}
          >
            Reiniciar retrospectiva
          </button>
        )}
      </div>
    </section>
  )
}
