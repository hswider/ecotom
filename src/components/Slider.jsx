import { useState, useEffect } from 'react'

const images = [
  '/449279673_793540406294250_4283273876812916060_n.jpg',
  '/476349069_945934977721458_5773107417394489017_n.jpg',
  '/476621336_941943284793710_5405585747484632695_n.jpg',
  '/481995942_966934902288132_2614719764193833340_n.jpg',
  '/555613561_1124881746493446_4299782971463379843_n.jpg',
  '/556146702_1124881789826775_4512638431772256440_n.jpg',
]

export default function Slider() {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent(function(prev) { return (prev + 1) % images.length })
    }, 3000)
    return function() { clearInterval(timer) }
  }, [])

  function goTo(idx) {
    setCurrent(idx)
  }

  return (
    <section className="bg-[#0a0a0a]">
      <div className="w-full">
        <div className="relative w-full aspect-[16/7] overflow-hidden">
          {images.map(function(src, i) {
            var isActive = i === current
            return (
              <img
                key={i}
                src={src}
                alt={'ECOTOM - zdj\u0119cie ' + (i + 1)}
                className="absolute inset-0 w-full h-full object-cover transition-opacity duration-700"
                style={{ opacity: isActive ? 1 : 0 }}
              />
            )
          })}

          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
            {images.map(function(_, i) {
              var dotClass = 'w-2 h-2 rounded-full transition-all cursor-pointer'
              if (i === current) {
                dotClass += ' bg-white w-6'
              } else {
                dotClass += ' bg-white/40 hover:bg-white/60'
              }
              return (
                <button key={i} className={dotClass} onClick={function() { goTo(i) }} aria-label={'Slide ' + (i + 1)} />
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
