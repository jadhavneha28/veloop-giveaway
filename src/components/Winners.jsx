
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { giveaways } from '../data/giveawayData'
import { winners } from '../data/winnerData'
import styles from './Winners.module.css'

function Winners() {
  const navigate = useNavigate()

  const [activeTab, setActiveTab] = useState('current')
  const [activeSlide, setActiveSlide] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  const userEmail = sessionStorage.getItem('userEmail')?.trim().toLowerCase()

  // Previous finalized winners
  const previousWinners = winners
    .filter((winner) => {
      const giveaway = giveaways.find(
        (item) => item.id === winner.giveawayId
      )

      return (
        giveaway &&
        giveaway.status === 'completed' &&
        giveaway.winnersFinalized === true &&
        winner.isFinalized === true
      )
    })
    .map((winner) => {
      const giveaway = giveaways.find(
        (item) => item.id === winner.giveawayId
      )

      return {
        ...winner,
        prize: giveaway.name,
        prizeImage: giveaway.image,
        description: giveaway.description,
        date: new Date(giveaway.endDate).toLocaleDateString('en-IN', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
        }),
      }
    })

  // Finalized giveaways
  const finalizedGiveaways = giveaways.filter((giveaway) => {
    return (
      giveaway.status === 'completed' &&
      giveaway.winnersFinalized === true &&
      winners.some(
        (winner) =>
          winner.giveawayId === giveaway.id &&
          winner.isFinalized === true
      )
    )
  })

  const getUserResult = (giveaway) => {
    if (!userEmail) return 'login'

    const won = winners.some(
      (winner) =>
        winner.giveawayId === giveaway.id &&
        winner.winnerEmail?.trim().toLowerCase() === userEmail &&
        winner.isFinalized === true
    )

    return won ? 'winner' : 'non-winner'
  }

  useEffect(() => {
    if (
      activeTab !== 'previous' ||
      isPaused ||
      previousWinners.length <= 1
    ) {
      return
    }

    const timer = window.setTimeout(() => {
      setActiveSlide((current) =>
        (current + 1) % previousWinners.length
      )
    }, 3000)

    return () => window.clearTimeout(timer)
  }, [activeTab, activeSlide, isPaused, previousWinners.length])

  const showPrevious = () => {
    setActiveSlide(
      (current) =>
        (current - 1 + previousWinners.length) %
        previousWinners.length
    )
  }

  const showNext = () => {
    setActiveSlide(
      (current) => (current + 1) % previousWinners.length
    )
  }

  return (
    <section
      id="winners"
      className="winners-section"
      aria-labelledby="winners-heading"
    >
      {/* Back Button */}
      <button
        type="button"
        className={styles.backButton}
        onClick={() => navigate(-1)}
        aria-label="Back to Giveaways"
      >
        ← Back to Giveaways
      </button>

      <div className={styles.winnerHeader}>
        <span className={styles.headerBadge}>
          ✨ VELOOP REWARDS
        </span>

        <h2 id="winners-heading">
          Our <span>Winners</span>
        </h2>

        <p>
          Celebrating our lucky winners and amazing rewards.
        </p>

        <div className={styles.headerDecoration}>
          🏆 🎁 ✨
        </div>
      </div>

      <div
        className={styles.tabs}
        role="tablist"
        aria-label="Winner categories"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'current'}
          aria-controls="current-winners-panel"
          className={activeTab === 'current' ? styles.activeTab : ''}
          onClick={() => setActiveTab('current')}
        >
          🏆 Current Winners
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'previous'}
          aria-controls="previous-winners-panel"
          className={activeTab === 'previous' ? styles.activeTab : ''}
          onClick={() => {
            setActiveTab('previous')
            setActiveSlide(0)
          }}
        >
          🎖️ Previous Winners
        </button>
      </div>

      <div className={styles.winnerContent}>
        {activeTab === 'current' ? (
          <div id="current-winners-panel" role="tabpanel">
            {finalizedGiveaways.length === 0 ? (
              <div className={styles.emptyState}>
                <div className={styles.emptyIcon}>🏆</div>

                <h3>Winners Coming Soon!</h3>

                <p>
                  Winners will be announced after the
                  giveaway ends and results are finalized.
                </p>

                <span>
                  No winners have been announced yet.
                </span>
              </div>
            ) : (
              <div className={styles.currentGrid}>
                {finalizedGiveaways.map((giveaway) => {
                  const result = getUserResult(giveaway)

                  return (
                    <div
                      className={styles.resultCard}
                      key={giveaway.id}
                    >
                      <div className={styles.resultIcon}>🏆</div>

                      <h3>{giveaway.name}</h3>

                      {result === 'login' && (
                        <p>Please login to check your result.</p>
                      )}

                      {result === 'winner' && (
                        <p className={styles.winnerMessage}>
                          🎉 Congratulations! You won this giveaway!
                        </p>
                      )}

                      {result === 'non-winner' && (
                        <p className={styles.nonWinnerMessage}>
                          Thank you for participating.
                          Better luck next time!
                        </p>
                      )}
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        ) : (
          <div id="previous-winners-panel" role="tabpanel">
            {previousWinners.length === 0 ? (
              <div className={styles.emptyState}>
                <div className={styles.emptyIcon}>🏆</div>

                <h3>Previous Winners Coming Soon!</h3>

                <p>
                  Finalized winners will appear here automatically.
                </p>
              </div>
            ) : (
              <div
                className={styles.slider}
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
                onFocus={() => setIsPaused(true)}
                onBlur={(event) => {
                  if (
                    !event.currentTarget.contains(event.relatedTarget)
                  ) {
                    setIsPaused(false)
                  }
                }}
              >
                <div className={styles.sliderWindow}>
                  <div
                    className={styles.sliderTrack}
                    style={{
                      transform: `translateX(-${activeSlide * 100}%)`,
                    }}
                  >
                    {previousWinners.map((winner) => (
                      <div
                        className={styles.slide}
                        key={winner.id}
                      >
                        <div
                          className={`${styles.winnerCard} ${styles.gold}`}
                        >
                          <div className={styles.winnerTopLine}>
                            <span className={styles.rankBadge}>
                              🏆 WINNER
                            </span>

                            <span className={styles.verifiedBadge}>
                              ✓ VERIFIED
                            </span>
                          </div>

                          <div className={styles.winnerShowcase}>
                            <div className={styles.prizeGlow}>
                              <img
                                src={winner.prizeImage}
                                alt={winner.prize}
                                style={{
                                  width: '180px',
                                  height: '180px',
                                  objectFit: 'contain',
                                  display: 'block',
                                  position: 'relative',
                                  zIndex: 2,
                                }}
                              />

                              <span className={styles.prizeSparkle}>
                                ✨
                              </span>
                            </div>

                            <div className={styles.prizeCaption}>
                              <span>EXCLUSIVE REWARD</span>
                              <h3>{winner.prize}</h3>
                              <p>{winner.description}</p>
                            </div>
                          </div>

                          <div className={styles.winnerProfile}>
                            <div className={styles.profileAvatar}>
                              👑
                            </div>

                            <div className={styles.profileInfo}>
                              <span>LUCKY WINNER</span>
                              <strong>{winner.maskedUserId}</strong>
                            </div>

                            <div className={styles.profileCrown}>
                              👑
                            </div>
                          </div>

                          <div className={styles.winnerDetails}>
                            <p>
                              <span>Winning Date</span>
                              <strong>{winner.date}</strong>
                            </p>
                          </div>

                          <span className={styles.completedBadge}>
                            ✓ Completed
                          </span>

                          <div className={styles.cardBottomDecoration}>
                            ✦ &nbsp; VELOOP REWARDS &nbsp; ✦
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {previousWinners.length > 1 && (
                  <div className={styles.sliderControls}>
                    <button
                      type="button"
                      onClick={showPrevious}
                      aria-label="Show previous winner"
                    >
                      <span>←</span> Previous
                    </button>

                    <span aria-live="polite">
                      {activeSlide + 1} / {previousWinners.length}
                    </span>

                    <button
                      type="button"
                      onClick={showNext}
                      aria-label="Show next winner"
                    >
                      Next <span>→</span>
                    </button>
                  </div>
                )}

                <p className={styles.pauseNote}>
                  ✨ Winner highlights update automatically.
                  Hover over the card to pause.
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  )
}

export default Winners
