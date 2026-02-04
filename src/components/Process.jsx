import { useRef, useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const steps = [
  { num: '01', title: 'Analiza potrzeb', desc: 'Ustalenie objawów, priorytetów i warunków pracy.' },
  { num: '02', title: 'Diagnoza i plan', desc: 'Wskazanie przyczyn, zakresu prac i optymalnej ścieżki naprawy.' },
  { num: '03', title: 'Realizacja', desc: 'Sprawnie, z naciskiem na bezpieczeństwo i minimalizację przestojów.' },
  { num: '04', title: 'Podsumowanie', desc: 'Informacja co wykonano, co obserwować i jakie działania prewencyjne rekomendujemy.' },
]

export default function Process() {
  const ref = useRef(null)

  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const items = el.querySelectorAll('.step-item')
    const line = el.querySelector('.step-line')
    const tl = gsap.timeline({
      scrollTrigger: { trigger: el, start: 'top 75%', toggleActions: 'play none none none' }
    })
    tl.fromTo(line, { scaleY: 0 }, { scaleY: 1, transformOrigin: 'top', duration: 1.2, ease: 'power2.out' })
      .fromTo(items, { x: -40, opacity: 0 }, { x: 0, opacity: 1, stagger: 0.2, duration: 0.7 }, '-=0.8')
    return () => tl.revert()
  }, [])

  return (
    <section id="process" ref={ref} className="py-24 px-6" style={{ backgroundColor: 'var(--bg-primary)' }}>
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16" style={{ color: 'var(--text-primary)' }}>Jak pracujemy</h2>
        <div className="steps-container relative">
          <div className="step-line absolute left-6 md:left-8 top-0 bottom-0 w-0.5 bg-[#3b82f6]/20" />
          <div className="space-y-12">
            {steps.map((s, i) => (
              <div key={i} className="step-item flex items-start gap-6 relative">
                <div className="relative z-10 w-12 h-12 md:w-16 md:h-16 rounded-full bg-[#1e40af] flex items-center justify-center text-white font-bold text-sm md:text-base shrink-0 shadow-lg shadow-blue-900/30">
                  {s.num}
                </div>
                <div className="pt-2 md:pt-4">
                  <h3 className="text-lg md:text-xl font-semibold" style={{ color: 'var(--text-primary)' }}>{s.title}</h3>
                  <p className="mt-1 text-sm md:text-base leading-relaxed" style={{ color: 'var(--text-dim)' }}>{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
