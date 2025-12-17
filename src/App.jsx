import { useEffect, useState } from 'react'

const NAME = 'ARLETTE'.split('')

export default function App() {
  const [time, setTime] = useState({ minutes: 0, seconds: 0 })

  useEffect(() => {
    const update = () => {
      const now = new Date()
      const target = new Date()
      target.setHours(18, 30, 0, 0)

      const diff = Math.max(Math.floor((target - now) / 1000), 0)

      setTime({
        minutes: Math.floor(diff / 60),
        seconds: diff % 60,
      })
    }

    update()
    const interval = setInterval(update, 1000)
    return () => clearInterval(interval)
  }, [])

  const hasTime = time.minutes > 0 || time.seconds > 0

  return (
      <div className="container">
        <div className="card">
          {hasTime ? (
              <>
                <h1 className="title">Faltan</h1>

                <div className="minutes">
                  {time.minutes}
                  <span>min</span>
                </div>

                <div className="hearts">
                  {NAME.map((letter, i) => (
                      <div
                          key={i}
                          className="heart"
                          style={{
                            left: `${40 + (i - (NAME.length - 1) / 2) * 12}%`,
                            animationDelay: `${i * 0.4}s`,
                          }}
                      >
                        <span className="letter">{letter}</span>
                        ❤️
                      </div>
                  ))}
                </div>

                <p className="subtitle">No olvides bañarte !!!</p>
              </>
          ) : (
              <p className="done">Ya es hora 😏✨</p>
          )}
        </div>
      </div>
  )
}
