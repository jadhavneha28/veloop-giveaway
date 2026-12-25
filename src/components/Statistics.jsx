
import { useEffect, useState } from 'react'

function Statistics() {
  const targetDate = new Date('2026-12-31T23:59:00+05:30').getTime()

  const calculateTimeLeft = () => {
    const difference = targetDate - Date.now()

    if (difference <= 0) {
      return {
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0,
      }
    }

    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / (1000 * 60)) % 60),
      seconds: Math.floor((difference / 1000) % 60),
    }
  }

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft)

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft())
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const formatTime = (value) => String(value).padStart(2, '0')

  return (
    <section className="statistics">

      <div className="stat-card">
        <div className="stat-icon">🎁</div>
        <div>
          <h2>24</h2>
          <p>Total Giveaways</p>
        </div>
      </div>

      <div className="stat-card">
        <div className="stat-icon">👥</div>
        <div>
          <h2>8.5K+</h2>
          <p>Total Participants</p>
        </div>
      </div>

      <div className="stat-card">
        <div className="stat-icon">🏆</div>
        <div>
          <h2>1.2K+</h2>
          <p>Prizes Won</p>
        </div>
      </div>

      <div className="stat-card countdown-card">
        <div className="stat-icon">⏰</div>

        <div className="countdown-content">
          <p>Rewards Ends In</p>

          <div className="countdown-timer">
            <div className="countdown-item">
              <h2>{formatTime(timeLeft.days)}</h2>
              <span>Days</span>
            </div>

            <div className="countdown-item">
              <h2>{formatTime(timeLeft.hours)}</h2>
              <span>Hours</span>
            </div>

            <div className="countdown-item">
              <h2>{formatTime(timeLeft.minutes)}</h2>
              <span>Minutes</span>
            </div>

            <div className="countdown-item">
              <h2>{formatTime(timeLeft.seconds)}</h2>
              <span>Seconds</span>
            </div>
          </div>
        </div>
      </div>

    </section>
  )
}

export default Statistics
