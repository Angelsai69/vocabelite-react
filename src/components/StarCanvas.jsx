import { useEffect, useRef } from 'react'

const EMOJIS = ['⭐','🌟','✨','💫','🎉','🎊','🏆','💎','🔥']

export default function StarCanvas({ active }) {
  const canvasRef = useRef(null)
  const frameRef  = useRef(null)

  useEffect(() => {
    if (!active) return
    const canvas = canvasRef.current
    if (!canvas) return
    canvas.width  = window.innerWidth
    canvas.height = window.innerHeight
    const ctx = canvas.getContext('2d')

    const stars = Array.from({ length: 60 }, (_, i) => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height * 0.5,
      vx: (Math.random() - 0.5) * 5,
      vy: Math.random() * -6 - 2,
      alpha: 1,
      size: 18 + Math.random() * 18,
      emoji: EMOJIS[Math.floor(Math.random() * EMOJIS.length)],
      rotation: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.15,
      startTime: Date.now() + i * 28,
    }))

    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      let alive = false
      const now = Date.now()
      stars.forEach(s => {
        if (now < s.startTime) { alive = true; return }
        s.x += s.vx; s.y += s.vy; s.vy += 0.18
        s.alpha -= 0.012; s.rotation += s.rotSpeed
        if (s.alpha > 0) {
          alive = true
          ctx.save()
          ctx.globalAlpha = Math.max(0, s.alpha)
          ctx.translate(s.x, s.y)
          ctx.rotate(s.rotation)
          ctx.font = `${s.size}px serif`
          ctx.textAlign = 'center'; ctx.textBaseline = 'middle'
          ctx.fillText(s.emoji, 0, 0)
          ctx.restore()
        }
      })
      if (alive) frameRef.current = requestAnimationFrame(animate)
    }

    if (frameRef.current) cancelAnimationFrame(frameRef.current)
    animate()

    const onResize = () => {
      canvas.width  = window.innerWidth
      canvas.height = window.innerHeight
    }
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('resize', onResize)
      if (frameRef.current) cancelAnimationFrame(frameRef.current)
    }
  }, [active])

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed', inset: 0,
        pointerEvents: 'none', zIndex: 400,
        display: active ? 'block' : 'none',
      }}
    />
  )
}
