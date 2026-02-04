import MagicBento from './MagicBento/MagicBento'

const cardData = [
  {
    color: 'var(--bg-card-alt)',
    title: 'Serwis i naprawa maszyn',
    description: 'Szybka diagnoza usterek i skuteczne naprawy maszyn oraz urządzeń przemysłowych. Pomagamy ograniczać przestoje i przywracać sprawność instalacji.',
    label: 'Serwis'
  },
  {
    color: 'var(--bg-card-alt)',
    title: 'Konserwacja i przeglądy okresowe',
    description: 'Regularne przeglądy, konserwacja i działania prewencyjne, które zmniejszają ryzyko awarii. Raport z wykonanych prac i zalecenia eksploatacyjne.',
    label: 'Konserwacja'
  },
  {
    color: 'var(--bg-card-alt)',
    title: 'Modernizacje i usprawnienia techniczne',
    description: 'Modyfikacje i doposażenie urządzeń pod realne potrzeby produkcji. Poprawa niezawodności, bezpieczeństwa i ergonomii pracy.',
    label: 'Modernizacje'
  },
  {
    color: 'var(--bg-card-alt)',
    title: 'Produkcja i montaż urządzeń',
    description: 'Wykonanie i montaż maszyn oraz urządzeń ogólnego przeznaczenia zgodnie ze specyfikacją. Testy funkcjonalne i przygotowanie do eksploatacji.',
    label: 'Produkcja'
  },
  {
    color: 'var(--bg-card-alt)',
    title: 'Części zamienne i osprzęt',
    description: 'Dobór i dostawa części oraz materiałów eksploatacyjnych do napraw i modernizacji. Kompletacja komponentów pod konkretne zlecenie.',
    label: 'Handel'
  },
  {
    color: 'var(--bg-card-alt)',
    title: 'Szkolenia techniczne i serwis elektroniki',
    description: 'Szkolenia stanowiskowe z obsługi i podstawowej diagnostyki (program dopasowany do potrzeb). Dodatkowo: diagnostyka i naprawa wybranych urządzeń elektronicznych.',
    label: 'Szkolenia'
  },
]

export default function Services() {
  return (
    <section id="services" className="py-24 px-6" style={{ backgroundColor: 'var(--bg-primary)' }}>
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16" style={{ color: 'var(--text-primary)' }}>Zakres usług</h2>
        <div className="flex justify-center">
          <MagicBento
            cardData={cardData}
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
