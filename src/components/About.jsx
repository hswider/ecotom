import { useRef, useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import MagicBento from './MagicBento/MagicBento'

gsap.registerPlugin(ScrollTrigger)

const aboutCards = [
  { color: 'var(--bg-card-alt)', title: 'Doświadczenie', description: 'Ponad 30 lat praktyki w realnych warunkach eksploatacji przemysłowej.', label: 'Od 1994' },
  { color: 'var(--bg-card-alt)', title: 'Ciągłość pracy', description: 'Priorytetem jest szybkie przywracanie sprawności i minimalizacja przestojów.', label: 'Priorytet' },
  { color: 'var(--bg-card-alt)', title: 'Rzetelność', description: 'Jasna komunikacja, konkretne ustalenia i uporządkowane działania.', label: 'Zasada' },
]

export default function About() {
  const ref = useRef(null)

  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const textEl = el.querySelector('.about-text')
    const tl = gsap.timeline({
      scrollTrigger: { trigger: el, start: 'top 80%', toggleActions: 'play none none none' }
    })
    tl.fromTo(textEl, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8 })
    return () => tl.revert()
  }, [])

  return (
    <section id="about" ref={ref} className="py-24 px-6" style={{ backgroundColor: 'var(--bg-primary)' }}>
      <div className="max-w-6xl mx-auto">
        <div className="about-text max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>O firmie</h2>
          <p className="leading-relaxed text-lg" style={{ color: 'var(--text-muted)' }}>
            <strong style={{ color: 'var(--text-primary)' }}>ECO<span className="bg-gradient-to-r from-[#3b82f6] via-[#8b5cf6] to-[#ec4899] bg-clip-text text-transparent">TOM</span></strong> to firma z Kronowa (woj. warmińsko-mazurskie), działająca na rynku od <strong style={{ color: 'var(--text-primary)' }}>1994 roku</strong>. Świadczymy usługi techniczne dla przemysłu i obiektów, w których kluczowe są ciągłość pracy, niezawodność oraz szybka reakcja serwisowa.
          </p>
          <p className="leading-relaxed mt-4" style={{ color: 'var(--text-dim)' }}>
            Naszą mocną stroną jest praktyczne podejście: skupiamy się na tym, co realnie poprawia funkcjonowanie zakładu lub infrastruktury technicznej.
          </p>
        </div>
        <div className="flex justify-center">
          <MagicBento
            cardData={aboutCards}
            textAutoHide={true}
            enableStars
            enableSpotlight
            enableBorderGlow={true}
            enableTilt={false}
            enableMagnetism={false}
            clickEffect
            spotlightRadius={400}
            particleCount={12}
            glowColor="59, 130, 246"
            disableAnimations={false}
          />
        </div>
      </div>
    </section>
  )
}
