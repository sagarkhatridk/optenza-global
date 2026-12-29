import { useEffect, useRef } from 'react'

// A moving water surface along the top edge of the footer: the page "ends in water". Canvas 2D, our own code.
// Four layered wave lines (sum of sines) in the footer colours, with a sea-glass glint on the front crest.
// Scrolling stirs the water: scroll speed raises the swell, which settles back over a second or two.
// Decorative (aria-hidden). Runs only while visible; reduced motion → one still frame; no JS → no surface.

// amp is a share of the canvas height, so the crest never clips at full swell on any band height:
// amp × 1.35 (second sine) × MAX_SWELL stays below the layer's resting line (offset + 0.3).
const LAYERS = [
  { token: 'wave-haze', alpha: 0.32, amp: 0.13, len: 520, speed: 0.42, offset: 0.12, phase: 1.3 }, // haze, back
  { token: 'wave-mid', alpha: 0.65, amp: 0.105, len: 330, speed: -0.6, offset: 0.26, phase: 4.1 },
  { token: 'forest', alpha: 0.88, amp: 0.09, len: 260, speed: 0.75, offset: 0.36, phase: 2.2 }, // band colour
  { token: 'sand', alpha: 1, amp: 0.08, len: 300, speed: 0.95, offset: 0.46, phase: 0 }, // front = footer colour (sand shore)
]
// Colours come from the palette in index.css (--color-<token>), so a palette change needs no edit here.
const tokenRgba = (token, alpha) => {
  const hex = getComputedStyle(document.documentElement).getPropertyValue(`--color-${token}`).trim()
  const n = parseInt(hex.slice(1), 16)
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${alpha})`
}
const MAX_SWELL = 2.2

export default function WaterSurface({ className = '' }) {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!ctx) return undefined
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let w = 0
    let h = 0
    let dpr = 1
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()

    let swell = 1 // extra amplitude from scrolling, decays to 1
    let lastY = window.scrollY
    const onScroll = () => {
      const dy = Math.abs(window.scrollY - lastY)
      lastY = window.scrollY
      swell = Math.min(MAX_SWELL, swell + dy / 260)
    }

    const fills = LAYERS.map((L) => tokenRgba(L.token, L.alpha))
    const crest = tokenRgba('wave-haze', 0.8)
    const draw = (t) => {
      ctx.clearRect(0, 0, w, h)
      LAYERS.forEach((L, i) => {
        const base = h * (L.offset + 0.3)
        const y = (x) =>
          base +
          Math.sin((x / L.len) * Math.PI * 2 + t * L.speed + L.phase) * L.amp * h * swell +
          Math.sin((x / (L.len * 0.43)) * Math.PI * 2 - t * L.speed * 1.7 + L.phase) * L.amp * h * 0.35 * swell
        ctx.beginPath()
        ctx.moveTo(0, h)
        for (let x = 0; x <= w + 8; x += 8) ctx.lineTo(x, y(x))
        ctx.lineTo(w, h)
        ctx.closePath()
        ctx.fillStyle = fills[i]
        ctx.fill()
        if (i === LAYERS.length - 1) {
          ctx.beginPath()
          for (let x = 0; x <= w + 8; x += 8) (x ? ctx.lineTo : ctx.moveTo).call(ctx, x, y(x))
          ctx.strokeStyle = crest
          ctx.lineWidth = 1.5
          ctx.stroke()
        }
      })
    }

    if (still) {
      draw(4)
      const onResize = () => {
        resize()
        draw(4)
      }
      window.addEventListener('resize', onResize)
      return () => window.removeEventListener('resize', onResize)
    }

    let raf = 0
    let visible = false
    const t0 = performance.now()
    const loop = (now) => {
      raf = requestAnimationFrame(loop)
      swell += (1 - swell) * 0.022
      draw((now - t0) / 1000)
    }
    const run = () => {
      if (!raf && visible && !document.hidden) raf = requestAnimationFrame(loop)
    }
    const stop = () => {
      cancelAnimationFrame(raf)
      raf = 0
    }
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      if (visible) run()
      else stop()
    })
    io.observe(canvas)
    const onVisibility = () => (document.hidden ? stop() : run())
    document.addEventListener('visibilitychange', onVisibility)
    // Resizing clears a canvas, so redraw at once (the loop may be paused while the footer is off screen).
    const onResize = () => {
      resize()
      draw((performance.now() - t0) / 1000)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize)
    draw(0)
    return () => {
      stop()
      io.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  return <canvas ref={ref} aria-hidden="true" className={`pointer-events-none block h-full w-full ${className}`} />
}
