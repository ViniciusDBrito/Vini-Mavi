export interface TimelineEvent {
  id: string
  date: string
  title: string
  description: string
  image: string
  alt: string
  secondaryImage?: string
  secondaryVideo?: string
  secondaryAlt?: string
  secondaryPosition?: 'top-left' | 'right' | 'bottom-left' | 'lower-right'
}

export interface SoundtrackTrack {
  id: string
  title: string
  artist?: string
  audioUrl: string
  duration?: number
}
