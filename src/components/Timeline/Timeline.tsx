import { useCallback, useEffect, useRef, useState } from 'react'
import { timelineEvents } from '../../data/content'
import { PolaroidCard } from './PolaroidCard'

export function Timeline() {
  const carouselRef = useRef<HTMLDivElement>(null)
  const [canScrollPrev, setCanScrollPrev] = useState(false)
  const [canScrollNext, setCanScrollNext] = useState(true)

  const updateScrollState = useCallback(() => {
    const carousel = carouselRef.current
    if (!carousel) return

    setCanScrollPrev(carousel.scrollLeft > 2)
    setCanScrollNext(carousel.scrollLeft + carousel.clientWidth < carousel.scrollWidth - 2)
  }, [])

  useEffect(() => {
    const carousel = carouselRef.current
    if (!carousel) return

    updateScrollState()
    carousel.addEventListener('scroll', updateScrollState, { passive: true })
    window.addEventListener('resize', updateScrollState)

    return () => {
      carousel.removeEventListener('scroll', updateScrollState)
      window.removeEventListener('resize', updateScrollState)
    }
  }, [updateScrollState])

  const scrollCarousel = (direction: -1 | 1) => {
    const carousel = carouselRef.current
    const firstEvent = carousel?.querySelector<HTMLElement>('.timeline-event')
    if (!carousel || !firstEvent) return

    carousel.scrollBy({ left: direction * firstEvent.offsetWidth, behavior: 'smooth' })
  }

  return (
    <section id="nossa-historia" className="timeline-section">
      <div className="section-heading">
        <p className="eyebrow">01 / capítulos</p>
        <div className="timeline-heading-row">
          <h2>Os capítulos da nossa história</h2>
          <p>Momentos simples que, juntos, viraram a nossa história.</p>
        </div>
      </div>

      <div
        ref={carouselRef}
        className="timeline-track-area"
        role="region"
        aria-label="Carrossel da nossa história"
        tabIndex={0}
      >
        <div className="timeline-track">
          <div className="timeline-line" aria-hidden="true" />
          {timelineEvents.map((event, index) => (
            <div className="timeline-event" key={event.id}>
              <span className="timeline-heart" aria-hidden="true">♥</span>
              <PolaroidCard event={event} index={index} />
            </div>
          ))}
          <div className="timeline-end">
            <p className="timeline-end-note">E muito mais por vir...</p>
          </div>
        </div>
      </div>

      <div className="timeline-carousel-footer">
        <button
          type="button"
          className="timeline-arrow"
          onClick={() => scrollCarousel(-1)}
          disabled={!canScrollPrev}
          aria-label="Ver lembranças anteriores"
        >
          <span aria-hidden="true">←</span>
        </button>
        <p className="timeline-scroll-note">Use as setas ou deslize para ver cada capítulo</p>
        <button
          type="button"
          className="timeline-arrow"
          onClick={() => scrollCarousel(1)}
          disabled={!canScrollNext}
          aria-label="Ver próximas lembranças"
        >
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </section>
  )
}
