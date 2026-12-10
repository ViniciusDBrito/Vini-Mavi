import { useEffect, useRef } from 'react'
import { fallingPetalsEnabled } from '../data/content'
import { useReducedMotion } from '../hooks/useReducedMotion'

interface Petal {
  x: number
  y: number
  size: number
  speed: number
  drift: number
  rotation: number
  rotationSpeed: number
  opacity: number
}

export function PetalCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || reducedMotion || !fallingPetalsEnabled) return

    const context = canvas.getContext('2d')
    if (!context) return

    let animationFrame = 0
    let width = 0
    let height = 0
    const petals: Petal[] = []
    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      width = canvas.parentElement?.clientWidth ?? window.innerWidth
      height = canvas.parentElement?.clientHeight ?? window.innerHeight
      canvas.width = width * ratio
      canvas.height = height * ratio
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      context.setTransform(ratio, 0, 0, ratio, 0, 0)
    }
    const edgeWidth = () => Math.min(140, width * 0.12)
    const createPetal = (initial: boolean): Petal => ({
      x: Math.random() < 0.5
        ? Math.random() * edgeWidth()
        : width - edgeWidth() + Math.random() * edgeWidth(),
      y: initial ? Math.random() * height : -20,
      size: 5 + Math.random() * 8,
      speed: 0.45 + Math.random() * 0.8,
      drift: (Math.random() - 0.5) * 0.45,
      rotation: Math.random() * Math.PI,
      rotationSpeed: (Math.random() - 0.5) * 0.025,
      opacity: 0.55 + Math.random() * 0.25,
    })

    resize()
    for (let index = 0; index < 24; index += 1) petals.push(createPetal(true))
    window.addEventListener('resize', resize)

    const draw = () => {
      context.clearRect(0, 0, width, height)
      for (let index = 0; index < petals.length; index += 1) {
        const petal = petals[index]
        petal.y += petal.speed
        petal.x += petal.drift + Math.sin(petal.y / 70) * 0.35
        petal.rotation += petal.rotationSpeed
        if (petal.y > height + 20) petals[index] = createPetal(false)
        context.save()
        context.translate(petal.x, petal.y)
        context.rotate(petal.rotation)
        context.globalAlpha = petal.opacity
        context.fillStyle = '#b42332'
        context.beginPath()
        context.ellipse(0, 0, petal.size * 0.58, petal.size, 0, 0, Math.PI * 2)
        context.fill()
        context.restore()
      }
      animationFrame = window.requestAnimationFrame(draw)
    }

    draw()
    return () => {
      window.cancelAnimationFrame(animationFrame)
      window.removeEventListener('resize', resize)
    }
  }, [reducedMotion])

  if (reducedMotion || !fallingPetalsEnabled) return null
  return <canvas ref={canvasRef} className="petal-canvas" aria-hidden="true" />
}
