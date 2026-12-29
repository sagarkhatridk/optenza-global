import { useEffect, useRef } from 'react'

// Hero background film: a sunlit kelp forest (8.5 s seamless loop, no sound). Our own, generated with Gemini on
// 29 Dec 2026 (see CREDITS.md); the loop crossfades the clip's last 1.5 s into its start.
// Plays only when the visitor allows motion and the hero is on screen; otherwise the poster frame stays.
const base = import.meta.env.BASE_URL

export default function HeroVideo({ className = '' }) {
  const ref = useRef(null)

  useEffect(() => {
    const video = ref.current
    if (!video) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    let visible = true
    const sync = () => {
      if (reduce.matches || !visible) video.pause()
      else video.play().catch(() => {}) // autoplay refused (e.g. data saver): the poster stays
    }
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      sync()
    })
    io.observe(video)
    reduce.addEventListener('change', sync)
    sync()
    return () => {
      io.disconnect()
      reduce.removeEventListener('change', sync)
    }
  }, [])

  return (
    <video
      ref={ref}
      className={className}
      poster={`${base}video/hero-poster.jpg`}
      muted
      loop
      playsInline
      preload="metadata"
      aria-hidden="true"
      tabIndex={-1}
    >
      <source src={`${base}video/hero-854.mp4`} type="video/mp4" media="(max-width: 767px)" />
      <source src={`${base}video/hero-1280.mp4`} type="video/mp4" />
    </video>
  )
}
