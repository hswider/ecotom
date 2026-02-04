import { useRef, useLayoutEffect } from 'react'
import gsap from 'gsap'

export default function Hero() {
  const heroRef = useRef(null)

  useLayoutEffect(() => {
    const el = heroRef.current
    if (!el) return

    const lines = el.querySelectorAll('.reveal-line')
    const cta = el.querySelector('.hero-cta')

    gsap.set(lines, { y: '100%', opacity: 0 })
    gsap.set(cta, { y: 30, opacity: 0 })

    const tl = gsap.timeline({
      defaults: { ease: 'power4.out' },
      delay: 0.5,
    })

    lines.forEach((line, i) => {
      tl.to(line, {
        y: '0%',
        opacity: 1,
        duration: 1.2,
        ease: 'power4.out',
      }, 0.15 + i * 0.12)
    })

    tl.to(cta, { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }, '-=0.4')

    return () => tl.revert()
  }, [])

  return (
    <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden" style={{ backgroundColor: 'var(--bg-primary)' }}>
      <div className="relative z-10 text-center px-6 max-w-4xl">
        <h1 className="text-5xl md:text-7xl font-extrabold leading-tight" style={{ color: 'var(--text-primary)' }}>
          <span className="block overflow-hidden">
            <span className="reveal-line block">ECO<span className="bg-gradient-to-r from-[#3b82f6] via-[#8b5cf6] to-[#ec4899] bg-clip-text text-transparent">TOM</span><sup className="text-lg md:text-2xl align-super" style={{ color: 'var(--text-dim)' }}>®</sup></span>
          </span>
        </h1>

        <div className="mt-6 text-lg md:text-2xl font-light max-w-2xl mx-auto leading-relaxed" style={{ color: 'var(--text-muted)' }}>
          <span className="block overflow-hidden">
            <span className="reveal-line block">Automatyka przemysłowa</span>
          </span>
          <span className="block overflow-hidden">
            <span className="reveal-line block">Utrzymanie ruchu</span>
          </span>
          <span className="block overflow-hidden">
            <span className="reveal-line block">Serwis i wdrożenia techniczne</span>
          </span>
        </div>

        <p className="mt-4 overflow-hidden">
          <span className="reveal-line block text-base" style={{ color: 'var(--text-dim)' }}>Działamy od 1994 roku • Kronowo, woj. warmińsko-mazurskie</span>
        </p>

        <a href="#about" className="hero-cta inline-flex flex-col items-center gap-2 mt-12 transition-colors group" style={{ color: 'var(--text-dim)' }}>
          <span className="text-sm font-medium tracking-wider uppercase">Przewiń w dół</span>
          <svg className="w-5 h-5 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </a>
      </div>
    </section>
  )
}
