import { useEffect, useRef, useState } from 'react'

const reasons = [
  'Porque você é a minha baby baby do birulaibe laby.',
  'Porque até os momentos simples ficam especiais ao seu lado.',
  'Porque você me faz sempre querer ser uma pessoa melhor.',
  'Porque com você tudo é diferente e importante',
  'Porque posso ser eu mesmo quando estou com você.',
  'Porque você até brava comigo é maravilhosa',
  'Porque você acredita nos meus sonhos e me incentiva.',
  'Porque você é a mulher mais linda do mundo',
  'Porque a cada dia tenho mais orgulho em você e me admira',
  'Porque toda risada com você é ainda mais engraçada',
  'Porque seu olhar sempre me lembra do que importa.',
  'Porque você torna os planos de amanhã ainda mais bonitos.',
  'Porque você é todos os meus sonhos em realidade',
  'Porque ao seu lado sempre encontro um motivo para agradecer.',
  'Porque você transforma qualquer dia comum em um dia especial.',
  'Porque seu jeito carinhoso me faz sentir amado.',
  'Porque seu sorriso melhora até os meus dias mais difíceis.',
  'Porque você tem um coração enorme, ingual eu.',
  'Porque cada abraço seu me traz paz.',
  'Porque juntos transformamos pequenos momentos em grandes lembranças.',
  'Porque você me ensina a olhar a vida com mais leveza.',
  'Porque escolher você todos os dias é a minha parte favorita da vida.',
]

export function ReasonsJar() {
  const [currentReason, setCurrentReason] = useState<string | null>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const context = canvas.getContext('2d')
    if (!context) return

    let animationFrame = 0
    let width = 0
    let height = 0

    interface CloudOrigin {
      x: number
      y: number
      width: number
      height: number
    }

    interface FallingHeart {
      x: number
      y: number
      size: number
      speed: number
      drift: number
      swing: number
      opacity: number
    }

    const hearts: FallingHeart[] = []
    let cloudOrigins: CloudOrigin[] = []
    const section = canvas.parentElement
    if (!section) return

    const createHeart = (initial: boolean): FallingHeart => {
      const source = cloudOrigins[Math.floor(Math.random() * cloudOrigins.length)]

      return {
        x: source.x + source.width * (0.18 + Math.random() * 0.64),
        y: source.y + source.height * 0.75 + (initial ? Math.random() * Math.min(70, height * 0.12) : 0),
        size: 7 + Math.random() * 7,
        speed: 0.45 + Math.random() * 0.75,
        drift: (Math.random() - 0.5) * 0.45,
        swing: 35 + Math.random() * 35,
        opacity: 0.55 + Math.random() * 0.35,
      }
    }

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      const sectionBounds = section.getBoundingClientRect()
      const nextWidth = section.clientWidth
      const nextHeight = section.clientHeight
      const nextCloudOrigins: CloudOrigin[] = []

      section.querySelectorAll<SVGSVGElement>('.reasons-cloud').forEach((cloud) => {
        const bounds = cloud.getBoundingClientRect()
        if (window.getComputedStyle(cloud).display === 'none' || !bounds.width || !bounds.height) return
        nextCloudOrigins.push({
          x: bounds.left - sectionBounds.left,
          y: bounds.top - sectionBounds.top,
          width: bounds.width,
          height: bounds.height,
        })
      })

      if (nextCloudOrigins.length === 0 && nextWidth > 0 && nextHeight > 0) {
        const sourceWidth = Math.min(70, nextWidth * 0.12)
        const hiddenCloudSources = [
          { x: 0.25, y: 0.34 },
          { x: 0.29, y: 0.68 },
          { x: 0.78, y: 0.36 },
        ]
        hiddenCloudSources.forEach((source) => {
          nextCloudOrigins.push({
            x: nextWidth * source.x - sourceWidth / 2,
            y: nextHeight * source.y,
            width: sourceWidth,
            height: 0,
          })
        })
      }

      const layoutChanged = nextWidth !== width
        || nextHeight !== height
        || nextCloudOrigins.length !== cloudOrigins.length
        || nextCloudOrigins.some((origin, index) => {
          const previous = cloudOrigins[index]
          return !previous
            || Math.abs(origin.x - previous.x) > 0.5
            || Math.abs(origin.y - previous.y) > 0.5
            || Math.abs(origin.width - previous.width) > 0.5
            || Math.abs(origin.height - previous.height) > 0.5
        })

      width = nextWidth
      height = nextHeight
      cloudOrigins = nextCloudOrigins
      canvas.width = width * ratio
      canvas.height = height * ratio
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      context.setTransform(ratio, 0, 0, ratio, 0, 0)

      if (layoutChanged) {
        hearts.length = 0
        for (let index = 0; index < 20 && cloudOrigins.length > 0; index += 1) {
          hearts.push(createHeart(true))
        }
      }
    }

    const drawHeart = (heart: FallingHeart, time: number) => {
      const x = heart.x + Math.sin(time * 0.0015 + heart.swing) * heart.drift * 18
      context.save()
      context.translate(x, heart.y)
      context.rotate(Math.sin(time * 0.001 + heart.swing) * 0.12)
      context.globalAlpha = heart.opacity
      context.fillStyle = '#dc4960'
      context.beginPath()
      context.moveTo(0, heart.size * 0.35)
      context.bezierCurveTo(-heart.size * 0.95, -heart.size * 0.25, -heart.size * 0.55, -heart.size * 0.95, 0, -heart.size * 0.45)
      context.bezierCurveTo(heart.size * 0.55, -heart.size * 0.95, heart.size * 0.95, -heart.size * 0.25, 0, heart.size * 0.35)
      context.fill()
      context.restore()
    }

    resize()
    window.addEventListener('resize', resize)
    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(section)
    section.querySelectorAll<SVGSVGElement>('.reasons-cloud').forEach((cloud) => resizeObserver.observe(cloud))

    const draw = (time: number) => {
      context.clearRect(0, 0, width, height)
      for (let index = 0; index < hearts.length; index += 1) {
        const heart = hearts[index]
        heart.y += heart.speed
        heart.x += heart.drift
        if (heart.y > height + 20) hearts[index] = createHeart(false)
        drawHeart(heart, time)
      }
      animationFrame = window.requestAnimationFrame(draw)
    }

    animationFrame = window.requestAnimationFrame(draw)
    return () => {
      window.cancelAnimationFrame(animationFrame)
      window.removeEventListener('resize', resize)
      resizeObserver.disconnect()
    }
  }, [])

  const drawReason = () => {
    const availableReasons = reasons.filter((reason) => reason !== currentReason)
    const nextReason = availableReasons[Math.floor(Math.random() * availableReasons.length)]
    setCurrentReason(nextReason)
  }

  return (
    <section id="motivos" className="reasons-section" aria-labelledby="reasons-title">
      <canvas ref={canvasRef} className="reasons-heart-rain" aria-hidden="true" />
      <svg className="reasons-cloud reasons-cloud--left-small" viewBox="0 0 170 90" aria-hidden="true">
        <path d="M35 25C43 9 64 2 80 8C96 13 103 24 108 32C119 25 137 27 149 38C162 50 161 67 151 76C141 85 126 82 115 75C106 86 88 90 74 81C64 91 43 90 31 80C21 72 18 60 22 50C10 50 3 43 5 34C7 25 21 20 35 25Z" />
      </svg>
      <svg className="reasons-cloud reasons-cloud--left-medium" viewBox="0 0 170 90" aria-hidden="true">
        <path d="M35 25C43 9 64 2 80 8C96 13 103 24 108 32C119 25 137 27 149 38C162 50 161 67 151 76C141 85 126 82 115 75C106 86 88 90 74 81C64 91 43 90 31 80C21 72 18 60 22 50C10 50 3 43 5 34C7 25 21 20 35 25Z" />
      </svg>
      <svg className="reasons-cloud reasons-cloud--right" viewBox="0 0 170 90" aria-hidden="true">
        <path d="M35 25C43 9 64 2 80 8C96 13 103 24 108 32C119 25 137 27 149 38C162 50 161 67 151 76C141 85 126 82 115 75C106 86 88 90 74 81C64 91 43 90 31 80C21 72 18 60 22 50C10 50 3 43 5 34C7 25 21 20 35 25Z" />
      </svg>
      <div className="reasons-content">
        <p className="reasons-kicker">um bilhetinho por vez</p>
        <h2 id="reasons-title">Pote de Motivos</h2>
        <p className="reasons-intro">Clique no pote para sortear um motivo pelo qual eu te amo.</p>
        <button className="reasons-button" type="button" onClick={drawReason}>
          <span aria-hidden="true">✦</span>
          Puxar um motivo
        </button>
        <p className="reasons-result" aria-live="polite" aria-atomic="true">
          {currentReason}
        </p>
      </div>
    </section>
  )
}
