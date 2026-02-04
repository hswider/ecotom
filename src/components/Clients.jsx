import { useRef, useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const clients = ['Zakłady produkcyjne', 'Firmy usługowo-techniczne', 'Obiekty infrastrukturalne', 'Instytucje publiczne']

export default function Clients() {
  const ref = useRef(null)

  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const content = el.querySelector('.clients-content')
    const pills = el.querySelectorAll('.client-pill')
    const tl = gsap.timeline({
      scrollTrigger: { trigger: el, start: 'top 80%', toggleActions: 'play none none none' }
    })
    tl.fromTo(content, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7 })
      .fromTo(pills, { scale: 0.8, opacity: 0 }, { scale: 1, opacity: 1, stagger: 0.1, duration: 0.4 }, '-=0.3')
    return () => tl.revert()
  }, [])

  return (
    <section ref={ref} className="py-24 px-6" style={{ backgroundColor: 'var(--bg-primary)' }}>
      <div className="max-w-4xl mx-auto text-center clients-content">
        <h2 className="text-3xl md:text-4xl font-bold mb-8" style={{ color: 'var(--text-primary)' }}>Dla kogo pracujemy</h2>
        <p className="text-lg leading-relaxed mb-10" style={{ color: 'var(--text-muted)' }}>
          Dla firm i instytucji, które potrzebują sprawnego wsparcia technicznego.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          {clients.map((c, i) => (
            <span
              key={i}
              className="client-pill px-6 py-3 rounded-full text-sm font-medium hover:bg-[#1e40af] hover:text-white transition-all cursor-default"
              style={{
                backgroundColor: 'var(--bg-card)',
                border: '1px solid var(--border-color)',
                color: 'var(--text-primary)'
              }}
            >
              {c}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
