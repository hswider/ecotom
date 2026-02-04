import { useRef, useLayoutEffect, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function Contact() {
  const ref = useRef(null)
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const inner = el.querySelector('.contact-inner')
    const tl = gsap.timeline({
      scrollTrigger: { trigger: el, start: 'top 80%', toggleActions: 'play none none none' }
    })
    tl.fromTo(inner, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8 })
    return () => tl.revert()
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    var subject = 'Zapytanie od ' + encodeURIComponent(form.name)
    var body = encodeURIComponent(form.message) + '%0A%0AOdpowiedź na: ' + encodeURIComponent(form.email)
    window.location.href = 'mailto:kontakt@ecotom.pl?subject=' + subject + '&body=' + body
  }

  return (
    <section id="contact" ref={ref} className="py-24 px-6" style={{ backgroundColor: 'var(--bg-primary)' }}>
      <div className="max-w-6xl mx-auto contact-inner">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16" style={{ color: 'var(--text-primary)' }}>Kontakt</h2>
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h3 className="text-xl font-semibold mb-6 text-[#3b82f6]">ECOTOM<sup className="text-xs">®</sup></h3>
            <div className="space-y-4" style={{ color: 'var(--text-muted)' }}>
              <p className="flex items-center gap-3">
                <span className="text-xl">📍</span> Kronowo, woj. warmińsko-mazurskie
              </p>
              <p className="flex items-center gap-3">
                <span className="text-xl">📞</span> <a href="tel:+48000000000" className="hover:text-[#3b82f6] transition-colors">[telefon do uzupełnienia]</a>
              </p>
              <p className="flex items-center gap-3">
                <span className="text-xl">✉️</span> <a href="mailto:kontakt@ecotom.pl" className="hover:text-[#3b82f6] transition-colors">[email do uzupełnienia]</a>
              </p>
            </div>
            <p className="mt-8 text-sm" style={{ color: 'var(--text-dim)' }}>Działamy od 1994 roku. Zapraszamy do kontaktu.</p>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              placeholder="Imię i nazwisko"
              required
              value={form.name}
              onChange={e => setForm({...form, name: e.target.value})}
              className="w-full px-4 py-3 rounded-lg focus:outline-none focus:border-[#3b82f6] transition-colors"
              style={{
                backgroundColor: 'var(--input-bg)',
                border: '1px solid var(--input-border)',
                color: 'var(--text-primary)'
              }}
            />
            <input
              type="email"
              placeholder="Email"
              required
              value={form.email}
              onChange={e => setForm({...form, email: e.target.value})}
              className="w-full px-4 py-3 rounded-lg focus:outline-none focus:border-[#3b82f6] transition-colors"
              style={{
                backgroundColor: 'var(--input-bg)',
                border: '1px solid var(--input-border)',
                color: 'var(--text-primary)'
              }}
            />
            <textarea
              placeholder="Wiadomość"
              rows="4"
              required
              value={form.message}
              onChange={e => setForm({...form, message: e.target.value})}
              className="w-full px-4 py-3 rounded-lg focus:outline-none focus:border-[#3b82f6] transition-colors resize-none"
              style={{
                backgroundColor: 'var(--input-bg)',
                border: '1px solid var(--input-border)',
                color: 'var(--text-primary)'
              }}
            />
            <button type="submit" className="w-full py-4 bg-[#1e40af] text-white font-semibold rounded-lg hover:bg-[#2563eb] transition-colors shadow-lg shadow-blue-900/20">Wyślij wiadomość</button>
          </form>
        </div>
        <div className="mt-16 pt-8 text-center text-sm" style={{ borderTop: '1px solid var(--border-color)', color: 'var(--text-dim)' }}>
          © {new Date().getFullYear()} ECOTOM. Wszelkie prawa zastrzeżone.
        </div>
      </div>
    </section>
  )
}
