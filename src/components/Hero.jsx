import { useNavigate } from 'react-router-dom'
import giftBoxImage from '../assets/images/gift-box-1.png'
import giveawayTicket from '../assets/images/giveaways.png'

function Hero() {
  const navigate = useNavigate()

  return (
    <main id="home" className="hero">
      <span className="hero-label">
        🎁 Giveaway Code
      </span>

      {/* Gift Box */}
      <div className="hero-gift">
        <div className="gift-glow" aria-hidden="true"></div>

        <div className="hero-gift-art">
          <img
            src={giftBoxImage}
            alt="Gift Box"
            loading="eager"
            decoding="async"
          />
        </div>

        <span className="hero-sparkle sparkle-one" aria-hidden="true">✦</span>
        <span className="hero-sparkle sparkle-two" aria-hidden="true">✧</span>
        <span className="hero-sparkle sparkle-three" aria-hidden="true">✦</span>
      </div>

      {/* Center Content */}
      <div className="hero-content">
        <p className="hero-tagline">
          ✦ Unlock Amazing Rewards ✦
        </p>

        <h1>
          Exclusive Giveaway
          <br />
          <span className="hero-highlight">Rewards</span>
        </h1>

        <p className="hero-description">
          Enter special giveaway codes and
          <br />
          unlock exciting VEs rewards instantly.
        </p>

        <div className="hero-features">
          <div className="hero-feature">
            <span className="hero-feature-icon" aria-hidden="true">🛡️</span>
            <div className="hero-feature-text">
              <strong>100% Safe</strong>
              <small>Secure &amp; Trusted</small>
            </div>
          </div>

          <div className="hero-feature">
            <span className="hero-feature-icon" aria-hidden="true">⚡</span>
            <div className="hero-feature-text">
              <strong>Instant Rewards</strong>
              <small>Get Rewards Fast</small>
            </div>
          </div>

          <div className="hero-feature">
            <span className="hero-feature-icon" aria-hidden="true">🎁</span>
            <div className="hero-feature-text">
              <strong>Exclusive VEs</strong>
              <small>Special for You</small>
            </div>
          </div>
        </div>

        <div className="hero-buttons">
          <button
            type="button"
            className="join-btn"
            onClick={() => navigate('/giveaways')}
          >
            Enter Giveaway →
          </button>
        </div>
      </div>

      {/* Giveaway Ticket */}
      <div className="hero-ticket-area">
        <div className="hero-ticket-image">
          <img
            src={giveawayTicket}
            alt="Giveaway Ticket"
            loading="eager"
            decoding="async"
          />
        </div>
      </div>
    </main>
  )
}

export default Hero