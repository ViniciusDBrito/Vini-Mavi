import { motion } from 'framer-motion'
import type { TimelineEvent } from '../../types'

interface PolaroidCardProps {
  event: TimelineEvent
  index: number
}

export function PolaroidCard({ event, index }: PolaroidCardProps) {
  const rotation = [-5, 3, -2, 5, -4, 2][index % 6]
  const above = index % 2 === 0

  return (
    <motion.article
      className={`polaroid-card ${above ? 'timeline-above' : 'timeline-below'}`}
      style={{ rotate: rotation }}
      whileHover={{ y: -10, rotate: 0, scale: 1.04 }}
      transition={{ type: 'spring', stiffness: 260, damping: 18 }}
    >
      <div className="polaroid-photo">
        <img src={event.image} alt={event.alt} loading="lazy" />
      </div>
      <p className="polaroid-date">{event.date}</p>
      <h3 className="font-serif text-lg font-semibold text-wine">{event.title}</h3>
      <p className="mt-1 text-sm leading-relaxed text-stone-600">{event.description}</p>
    </motion.article>
  )
}
