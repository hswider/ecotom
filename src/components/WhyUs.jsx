import { useRef, useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const reasons = [
  { icon: '🏆', title: 'Od 1994 roku', desc: 'Praktyka zdobywana w realnych warunkach eksploatacji.' },
  { icon: '⚡', title: 'Ciągłość przede wszystkim', desc: 'Szybkie przywracanie sprawności i ograniczanie awaryjności.' },
  { icon: '🤝', title: 'Rzetelność', desc: 'Jasna komunikacja, konkretne ustalenia, uporządkowane działania.' },
  { icon: '🔄', title: 'Elastyczność', desc: 'Interwencje serwisowe, prace wdrożeniowe i usprawnienia.' },
]

export default function WhyUs() {
  const ref = useRef(null)

  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const cards = el.querySelectorAll('.why-card')
    const tl = gsap.timeline({
      scrollTrigger: { trigger: el, start: 'top 80%', toggleActions: 'play none none none' }
    })
    tl.fromTo(cards, { y: 40, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.12, duration: 0.6 })
    return () => tl.revert()
  }, [])

  return (
    <section id="why" ref={ref} className="py-24 px-6" style={{ backgroundColor: 'var(--bg-primary)' }}>
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16" style={{ color: 'var(--text-primary)' }}>Dlaczego ECOTOM</h2>
        <div className="why-grid grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((r, i) => (
            <div
              key={i}
              className="why-card rounded-2xl p-8 text-center transition-all"
              style={{
                backgroundColor: 'var(--bg-card)',
                border: '1px solid var(--border-color)'
              }}
            >
              <div className="text-4xl mb-4">{r.icon}</div>
              <h3 className="text-lg font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>{r.title}</h3>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--text-dim)' }}>{r.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
