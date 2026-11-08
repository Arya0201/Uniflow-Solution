import { useEffect, useRef } from 'react'

const ROCKETS = [
  { launchAt: 0, x: 0.14, targetY: 0.32, hue: 48 },
  { launchAt: 280, x: 0.36, targetY: 0.22, hue: 190 },
  { launchAt: 520, x: 0.72, targetY: 0.27, hue: 285 },
  { launchAt: 760, x: 0.5, targetY: 0.16, hue: 112 },
  { launchAt: 1050, x: 0.88, targetY: 0.36, hue: 32 },
  { launchAt: 1320, x: 0.25, targetY: 0.18, hue: 325 },
  { launchAt: 1580, x: 0.64, targetY: 0.38, hue: 55 },
]
const FLIGHT_DURATION = 760
const DISPLAY_DURATION = 4600

export default function DiwaliFireworks({ onComplete }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d')
    if (!canvas || !context) {
      onComplete()
      return undefined
    }

    let frame = 0
    let particles = []
    let startTime
    let width = 0
    let height = 0
    const rockets = ROCKETS.map((rocket) => ({ ...rocket, burst: false }))
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2)

    const resizeCanvas = () => {
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.round(width * pixelRatio)
      canvas.height = Math.round(height * pixelRatio)
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)
    }

    const launchRocket = (rocket, now) => {
      const progress = Math.min((now - rocket.launchAt) / FLIGHT_DURATION, 1)
      const x = rocket.x * width
      const y = height * (0.92 - (0.92 - rocket.targetY) * progress)

      context.beginPath()
      context.moveTo(x, y + 20)
      context.lineTo(x, y)
      context.strokeStyle = `hsla(${rocket.hue}, 100%, 72%, ${1 - progress * 0.35})`
      context.lineWidth = 2
      context.shadowBlur = 14
      context.shadowColor = `hsl(${rocket.hue}, 100%, 65%)`
      context.stroke()
      context.beginPath()
      context.arc(x, y, 3, 0, Math.PI * 2)
      context.fillStyle = '#fff'
      context.fill()
      context.shadowBlur = 0
    }

    const burst = (rocket, count = 58, spread = 1) => {
      for (let index = 0; index < count; index += 1) {
        const angle = (index / count) * Math.PI * 2
        const speed = (1.2 + Math.random() * 3.2) * spread
        particles.push({
          x: rocket.x * width + (Math.random() - 0.5) * 28 * spread,
          y: height * rocket.targetY + (Math.random() - 0.5) * 28 * spread,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          hue: rocket.hue + Math.random() * 24 - 12,
          life: 0,
          maxLife: 48 + Math.random() * 28,
          size: 1 + Math.random() * 1.8,
        })
      }
    }

    const animate = (timestamp) => {
      if (startTime === undefined) startTime = timestamp
      const elapsed = timestamp - startTime
      context.clearRect(0, 0, width, height)

      rockets.forEach((rocket) => {
        const rocketElapsed = elapsed - rocket.launchAt
        if (rocketElapsed < 0) return
        if (rocketElapsed < FLIGHT_DURATION) {
          launchRocket(rocket, elapsed)
        } else if (rocketElapsed >= FLIGHT_DURATION && !rocket.burst) {
          rocket.burst = true
          rocket.burstAt = elapsed
          burst(rocket)
        }

        if (rocket.burst && !rocket.firstSkyshot && elapsed - rocket.burstAt >= 180) {
          rocket.firstSkyshot = true
          burst(rocket, 20, 0.48)
        }
        if (rocket.burst && !rocket.secondSkyshot && elapsed - rocket.burstAt >= 360) {
          rocket.secondSkyshot = true
          burst(rocket, 16, 0.32)
        }
      })

      particles = particles.filter((particle) => particle.life < particle.maxLife)
      particles.forEach((particle) => {
        particle.x += particle.vx
        particle.y += particle.vy
        particle.vy += 0.035
        particle.vx *= 0.985
        particle.life += 1

        const opacity = 1 - particle.life / particle.maxLife
        context.beginPath()
        context.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2)
        context.fillStyle = `hsla(${particle.hue}, 100%, 65%, ${opacity})`
        context.shadowBlur = 8
        context.shadowColor = `hsla(${particle.hue}, 100%, 65%, ${opacity})`
        context.fill()
      })
      context.shadowBlur = 0

      if (elapsed < DISPLAY_DURATION) {
        frame = window.requestAnimationFrame(animate)
      } else {
        onComplete()
      }
    }

    resizeCanvas()
    window.addEventListener('resize', resizeCanvas)
    frame = window.requestAnimationFrame(animate)

    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('resize', resizeCanvas)
    }
  }, [onComplete])

  return (
    <div className="diwali-fireworks" aria-hidden="true">
      <canvas className="diwali-fireworks__canvas" ref={canvasRef} />
      <span className="diwali-fireworks__greeting">Happy Diwali</span>
    </div>
  )
}
