import { useEffect, useRef, useState } from 'react'
import { soundtrackTracks } from '../data/content'

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds) || seconds < 0) {
    return '0:00'
  }

  const minutes = Math.floor(seconds / 60)
  const remainingSeconds = Math.floor(seconds % 60).toString().padStart(2, '0')

  return `${minutes}:${remainingSeconds}`
}

export function Soundtrack() {
  const [activeTrackIndex, setActiveTrackIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(0.7)
  const [isVolumeOpen, setIsVolumeOpen] = useState(false)
  const [playbackError, setPlaybackError] = useState('')
  const audioRef = useRef<HTMLAudioElement>(null)
  const shouldAutoplayRef = useRef(false)
  const activeTrack = soundtrackTracks[activeTrackIndex]
  const displayDuration = duration || activeTrack?.duration || 0

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    audio.volume = volume
    if (shouldAutoplayRef.current) {
      shouldAutoplayRef.current = false
      void audio.play().catch(() => {
        setPlaybackError('Não foi possível reproduzir a próxima faixa.')
      })
    }
  }, [activeTrackIndex, volume])

  const skipTrack = () => {
    if (soundtrackTracks.length < 2) return

    shouldAutoplayRef.current = isPlaying
    setIsPlaying(false)
    setCurrentTime(0)
    setDuration(0)
    setPlaybackError('')
    setActiveTrackIndex((index) => (index + 1) % soundtrackTracks.length)
  }

  const togglePlayback = () => {
    const audio = audioRef.current
    if (!audio) return

    if (isPlaying) {
      audio.pause()
      return
    }

    setPlaybackError('')
    void audio.play().catch(() => {
      setPlaybackError('Não foi possível reproduzir esta faixa.')
    })
  }

  return (
    <section id="trilha-sonora" className="soundtrack-section">
      <div className="soundtrack-record" aria-hidden="true">
        <span className={isPlaying ? 'is-playing' : ''} />
      </div>
      <div className="soundtrack-copy">
        <p className="eyebrow">03 / trilha sonora</p>
        <h2>Uma canção, mil lembranças</h2>
        <p>
          Tem música que guarda um lugar, uma época e tudo o que a gente sentiu.
          Ouça a trilha da nossa história e pule para a próxima música quando quiser.
        </p>

        {activeTrack ? (
          <div className="soundtrack-player">
            <div className="soundtrack-current-track" aria-live="polite">
              <span className="soundtrack-track-title">{activeTrack.title}</span>
              {activeTrack.artist && (
                <span className="soundtrack-track-artist">{activeTrack.artist}</span>
              )}
            </div>
            <div className="soundtrack-controls">
              <span className="soundtrack-time" aria-live="off">
                {formatTime(currentTime)} / {formatTime(displayDuration)}
              </span>
              <button
                type="button"
                className="soundtrack-play-toggle"
                onClick={togglePlayback}
                aria-label={isPlaying ? 'Pausar música' : 'Reproduzir música'}
              >
                <span aria-hidden="true">{isPlaying ? 'Ⅱ' : '▶'}</span>
              </button>
              <div className="soundtrack-volume">
                <button
                  type="button"
                  className="soundtrack-volume-toggle"
                  onClick={() => setIsVolumeOpen((open) => !open)}
                  aria-label="Ajustar volume"
                  aria-expanded={isVolumeOpen}
                  aria-controls="soundtrack-volume-slider"
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M11 5 6 9H3v6h3l5 4V5Z" />
                    {volume > 0 && <path d="M15.5 8.5a5 5 0 0 1 0 7" />}
                    {volume > 0.5 && <path d="M18.5 5.5a9 9 0 0 1 0 13" />}
                    {volume === 0 && <path d="m16 9 5 6m0-6-5 6" />}
                  </svg>
                </button>
                {isVolumeOpen && (
                  <div className="soundtrack-volume-panel">
                    <label htmlFor="soundtrack-volume-slider">Volume</label>
                    <input
                      id="soundtrack-volume-slider"
                      type="range"
                      min="0"
                      max="1"
                      step="0.05"
                      value={volume}
                      onChange={(event) => {
                        const nextVolume = Number(event.currentTarget.value)
                        setVolume(nextVolume)
                        if (audioRef.current) {
                          audioRef.current.volume = nextVolume
                        }
                      }}
                    />
                  </div>
                )}
              </div>
              <button
                type="button"
                className="soundtrack-skip"
                onClick={skipTrack}
                disabled={soundtrackTracks.length < 2}
                aria-label="Pular para a próxima música"
              >
                <span aria-hidden="true">⏭</span>
              </button>
            </div>
            <audio
              ref={audioRef}
              key={activeTrack.id}
              className="soundtrack-audio"
              preload="metadata"
              src={activeTrack.audioUrl}
              aria-label={`Ouvir ${activeTrack.title}`}
              onLoadedMetadata={(event) => setDuration(event.currentTarget.duration)}
              onTimeUpdate={(event) => setCurrentTime(event.currentTarget.currentTime)}
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              onEnded={() => setIsPlaying(false)}
              onError={() => setPlaybackError('Não foi possível carregar esta faixa.')}
            />
            {playbackError && (
              <p className="soundtrack-error" role="status">{playbackError}</p>
            )}
          </div>
        ) : (
          <p className="soundtrack-empty">
            Adicione suas músicas em <code>src/data/content.ts</code> para montar esta playlist.
          </p>
        )}
      </div>
    </section>
  )
}
