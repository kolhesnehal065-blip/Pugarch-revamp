
import { useEffect, useRef } from 'react'

export default function Particles() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')

    let width = 0
    let height = 0
    let animation
    let time = 0
    let mouseX = 0.5
    let mouseY = 0.5
    let targetX = 0.5
    let targetY = 0.5

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = width * dpr
      canvas.height = height * dpr
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const pointerMove = (event) => {
      targetX = event.clientX / width
      targetY = event.clientY / height
    }

    const pointerLeave = () => {
      targetX = 0.5
      targetY = 0.5
    }

    const drawWave = (layer, phase, mouseInfluence) => {
      const center = height * layer.center
      const amplitude = height * layer.amplitude
      const thickness = height * layer.thickness
      const segments = 100

      const points = []

      for (let i = 0; i <= segments; i++) {
        const x = (i / segments) * width
        const u = i / segments

        const wave = Math.sin(u * Math.PI * 2 * layer.frequency + phase)
        const detail = Math.sin(u * Math.PI * 4 + phase * 0.7)

        const pointerBend =
          Math.exp(-Math.pow((u - mouseX) * 3, 2)) *
          (mouseY - 0.5) *
          height *
          mouseInfluence

        const y =
          center +
          wave * amplitude +
          detail * amplitude * 0.22 +
          pointerBend

        const depth =
          thickness *
          (0.78 + Math.sin(u * Math.PI * 2 + phase) * 0.22)

        points.push({ x, top: y - depth, bottom: y + depth, y })
      }

      ctx.beginPath()
      ctx.moveTo(points[0].x, points[0].top)

      points.forEach((p) => ctx.lineTo(p.x, p.top))

      for (let i = points.length - 1; i >= 0; i--) {
        ctx.lineTo(points[i].x, points[i].bottom)
      }

      ctx.closePath()

      const gradient = ctx.createLinearGradient(0, 0, 0, height)
      gradient.addColorStop(0, '#68717c')
      gradient.addColorStop(0.12, '#f7f8fa')
      gradient.addColorStop(0.24, '#a5abb4')
      gradient.addColorStop(0.37, '#ffffff')
      gradient.addColorStop(0.49, '#747b84')
      gradient.addColorStop(0.58, '#f9fafb')
      gradient.addColorStop(0.72, '#a0a7b1')
      gradient.addColorStop(0.84, '#ffffff')
      gradient.addColorStop(1, '#626b76')

      ctx.fillStyle = gradient
      ctx.shadowColor = 'rgba(65,75,90,0.2)'
      ctx.shadowBlur = 18
      ctx.fill()
      ctx.shadowBlur = 0

      ctx.save()
      ctx.globalAlpha = 0.65
      ctx.strokeStyle = '#ffffff'
      ctx.lineWidth = 2
      ctx.beginPath()
      points.forEach((p, i) => {
        if (i === 0) ctx.moveTo(p.x, p.top + thickness * 0.15)
        else ctx.lineTo(p.x, p.top + thickness * 0.15)
      })
      ctx.stroke()
      ctx.restore()

      ctx.save()
      ctx.globalAlpha = 0.45
      ctx.strokeStyle = '#303741'
      ctx.lineWidth = 2
      ctx.beginPath()
      points.forEach((p, i) => {
        if (i === 0) ctx.moveTo(p.x, p.bottom - thickness * 0.1)
        else ctx.lineTo(p.x, p.bottom - thickness * 0.1)
      })
      ctx.stroke()
      ctx.restore()
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height)

      mouseX += (targetX - mouseX) * 0.035
      mouseY += (targetY - mouseY) * 0.035

      if (!reducedMotion) time += 0.007

      drawWave(
        { center: 0.55, amplitude: 0.23, thickness: 0.105, frequency: 0.85 },
        time,
        0.8
      )

      drawWave(
        { center: 0.64, amplitude: 0.17, thickness: 0.045, frequency: 1.1 },
        -time * 0.8 + 1.8,
        0.5
      )

      drawWave(
        { center: 0.45, amplitude: 0.13, thickness: 0.025, frequency: 1.3 },
        time * 0.6 + 3,
        0.35
      )

      if (!reducedMotion) {
        animation = requestAnimationFrame(render)
      }
    }

    resize()
    render()

    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', pointerMove)
    window.addEventListener('pointerleave', pointerLeave)

    return () => {
      cancelAnimationFrame(animation)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', pointerMove)
      window.removeEventListener('pointerleave', pointerLeave)
    }
  }, [])

  return (
    <div className="chrome-bg" aria-hidden="true">
      <canvas ref={canvasRef} />
    </div>
  )
}
