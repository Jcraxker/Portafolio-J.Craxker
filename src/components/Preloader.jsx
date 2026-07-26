import { useEffect, useRef, useState } from 'react'

const bootLines = [
  { text: '[  OK  ] Started Portfolio Service', delay: 0 },
  { text: '[  OK  ] Reached target Graphical Interface', delay: 0.1 },
  { text: '[  OK  ] Started Arch Linux Desktop (Hyprland)', delay: 0.2 },
  { text: '[  OK  ] Loaded kernel modules', delay: 0.3 },
  { text: '[  OK  ] Started Network Manager', delay: 0.4 },
  { text: '[  OK  ] Mounted /dev/portfolio', delay: 0.5 },
  { text: '[  OK  ] Started jack@portfolio', delay: 0.6 },
  { text: '[  OK  ] Loading React components...', delay: 0.7 },
  { text: '[  OK  ] Initializing animations...', delay: 0.8 },
  { text: '[  OK  ] Portfolio ready!', delay: 0.9 },
]

const Preloader = ({ onComplete }) => {
  const [visibleLines, setVisibleLines] = useState([])
  const [showCount, setShowCount] = useState(true)
  const [count, setCount] = useState(0)
  const containerRef = useRef(null)

  useEffect(() => {
    bootLines.forEach((line) => {
      setTimeout(() => {
        setVisibleLines(prev => [...prev, line.text])
      }, line.delay * 1000)
    })

    const countInterval = setInterval(() => {
      setCount(prev => {
        if (prev >= 100) {
          clearInterval(countInterval)
          return 100
        }
        return prev + 4
      })
    }, 20)

    const timer = setTimeout(() => {
      setShowCount(false)
      const el = containerRef.current
      if (el) {
        el.style.transition = 'opacity 0.4s ease'
        el.style.opacity = '0'
        setTimeout(() => {
          el.style.pointerEvents = 'none'
          el.style.display = 'none'
          onComplete()
        }, 400)
      }
    }, 1400)

    return () => {
      clearInterval(countInterval)
      clearTimeout(timer)
    }
  }, [onComplete])

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[9999] bg-[#0a0e14] flex items-center justify-center overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-[#0a0e14] via-[#0d1117] to-[#0a0e14]" />

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-[1px] bg-gradient-to-b from-transparent via-[#00d4ff]/20 to-transparent"
            style={{
              left: `${10 + (i * 4) % 80}%`,
              height: `${50 + (i * 7) % 100}px`,
              top: `${(i * 13) % 100}%`,
              animation: `pulse ${3 + (i % 4)}s ease-in-out infinite`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 w-full max-w-2xl px-6">
        {showCount && (
          <div className="text-center mb-8">
            <div className="text-7xl md:text-8xl font-bold font-[Outfit] gradient-text mb-2">
              {count}
            </div>
            <div className="text-[#00d4ff]/70 font-mono text-xs tracking-[0.4em] uppercase">
              Loading System
            </div>
          </div>
        )}

        <div className="font-mono text-xs md:text-sm space-y-1">
          {visibleLines.map((line, i) => (
            <div key={i} className="flex items-center gap-2">
              <span className={line.includes('OK') ? 'text-green-400' : 'text-[#00d4ff]'}>
                {line}
              </span>
            </div>
          ))}
          <span className="inline-block w-2 h-4 bg-[#00d4ff] animate-pulse" />
        </div>

        <div className="mt-6 w-full h-1 bg-[#1a1f2e] rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[#00d4ff] to-[#00ffff] transition-all duration-100"
            style={{ width: `${count}%` }}
          />
        </div>
      </div>
    </div>
  )
}

export default Preloader
