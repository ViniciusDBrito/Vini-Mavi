export interface TimelineEvent {
  id: string
  date: string
  title: string
  description: string
  image: string
  alt: string
}

export interface SoundtrackTrack {
  id: string
  title: string
  artist?: string
  audioUrl: string
  duration?: number
}
