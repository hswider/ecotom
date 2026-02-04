import { useState, useEffect } from 'react'
import { useTheme } from '../context/ThemeContext'

const navLinks = [
  { label: 'O firmie', href: '#about' },
  { label: 'Usługi', href: '#services' },
  { label: 'Proces', href: '#process' },
  { label: 'Dlaczego my', href: '#why' },
  { label: 'Kontakt', href: '#contact' },
]

function SlotLink({ label, href, onClick }) {
  return (
    <a href={href} onClick={onClick} className="slot-link text-sm font-medium" style={{ color: 'var(--text-muted)' }}>
      <span className="slot-inner">
        <span>{label}</span>
        <span className="text-[#3b82f6]">{label}</span>
      </span>
    </a>
  )
}

function ThemeToggle() {
  const { isDark, toggleTheme } = useTheme()

  return (
    <button
      onClick={toggleTheme}
      className="p-2 rounded-lg transition-colors hover:bg-[var(--input-bg)]"
      style={{ color: 'var(--text-muted)' }}
      aria-label={isDark ? 'Włącz jasny motyw' : 'Włącz ciemny motyw'}
    >
      {isDark ? (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      ) : (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
        </svg>
      )}
    </button>
  )
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { isDark } = useTheme()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const navBg = scrolled
    ? 'backdrop-blur shadow-md py-3'
    : 'bg-transparent py-5'

  return (
    <nav
      className={'fixed top-0 left-0 w-full z-50 transition-all duration-300 ' + navBg}
      style={{ backgroundColor: scrolled ? 'var(--nav-bg)' : 'transparent' }}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        <a href="#" className="text-2xl font-extrabold tracking-tight" style={{ color: 'var(--text-primary)' }}>
          ECO<span className="bg-gradient-to-r from-[#3b82f6] via-[#8b5cf6] to-[#ec4899] bg-clip-text text-transparent">TOM</span><sup className="text-xs align-super" style={{ color: 'var(--text-dim)' }}>®</sup>
        </a>

        <div className="hidden md:flex gap-8 items-center">
          {navLinks.map(link => (
            <SlotLink key={link.href} label={link.label} href={link.href} />
          ))}
          <ThemeToggle />
        </div>

        <div className="md:hidden flex items-center gap-2">
          <ThemeToggle />
          <button onClick={() => setMenuOpen(!menuOpen)} className="flex flex-col gap-1.5 bg-transparent border-none cursor-pointer p-2" aria-label="Menu">
            <span className={'block w-6 h-0.5 transition-all' + (menuOpen ? ' rotate-45 translate-y-2' : '')} style={{ backgroundColor: 'var(--text-primary)' }} />
            <span className={'block w-6 h-0.5 transition-all' + (menuOpen ? ' opacity-0' : '')} style={{ backgroundColor: 'var(--text-primary)' }} />
            <span className={'block w-6 h-0.5 transition-all' + (menuOpen ? ' -rotate-45 -translate-y-2' : '')} style={{ backgroundColor: 'var(--text-primary)' }} />
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden backdrop-blur px-6 py-4 flex flex-col gap-4" style={{ backgroundColor: 'var(--nav-bg)' }}>
          {navLinks.map(link => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-sm font-medium hover:text-[#3b82f6] transition-colors"
              style={{ color: 'var(--text-muted)' }}
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  )
}
