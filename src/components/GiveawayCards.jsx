import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { giveaways } from '../data/giveawayData'
import styles from './GiveawayCards.module.css'

function GiveawayCards() {
  const navigate = useNavigate()

  const isDataArray = Array.isArray(giveaways)

  const hasInvalidData =
    isDataArray &&
    giveaways.some(
      (giveaway) => !giveaway || !giveaway.id || !giveaway.name
    )

  const giveawayList = isDataArray ? giveaways : []

  const [currentTime, setCurrentTime] = useState(() => Date.now())
  const [isLoading, setIsLoading] = useState(true)
  const [showAll, setShowAll] = useState(false)

  const [joinedGiveaways] = useState(() => {
    const userEmail = (
      sessionStorage.getItem('userEmail') || ''
    ).trim().toLowerCase()

    const isLoggedIn =
      sessionStorage.getItem('isLoggedIn') === 'true' && !!userEmail

    const savedJoinedGiveaways = {}

    if (isLoggedIn) {
      giveawayList.forEach((giveaway) => {
        if (!giveaway?.id) return

        const storageKey =
          `giveawayParticipation_${userEmail}_${giveaway.id}`

        try {
          const savedData = JSON.parse(
            localStorage.getItem(storageKey) ||
            '{"joined":false,"entries":0}'
          )

          savedJoinedGiveaways[giveaway.id] =
            savedData.joined === true
        } catch {
          savedJoinedGiveaways[giveaway.id] = false
        }
      })
    }

    return savedJoinedGiveaways
  })

  const featuredGiveaways = showAll
    ? giveawayList
    : giveawayList.slice(0, 4)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(Date.now())
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    const loadingTimer = setTimeout(() => {
      setIsLoading(false)
    }, 1000)

    return () => clearTimeout(loadingTimer)
  }, [])

  const getStatus = (giveaway) => {
    const start = new Date(giveaway.startDate).getTime()
    const end = new Date(giveaway.endDate).getTime()

    if (currentTime < start) return 'Upcoming'
    if (currentTime > end) return 'Ended'

    return 'Active'
  }

  const getRemainingTime = (giveaway) => {
    const status = getStatus(giveaway)

    if (status === 'Ended') return 'Giveaway Ended'

    const targetDate =
      status === 'Upcoming'
        ? new Date(giveaway.startDate).getTime()
        : new Date(giveaway.endDate).getTime()

    const difference = Math.max(0, targetDate - currentTime)

    const days = Math.floor(
      difference / (1000 * 60 * 60 * 24)
    )

    const hours = Math.floor(
      (difference / (1000 * 60 * 60)) % 24
    )

    const minutes = Math.floor(
      (difference / (1000 * 60)) % 60
    )

    const seconds = Math.floor(
      (difference / 1000) % 60
    )

    return `${days}d ${hours}h ${minutes}m ${seconds}s`
  }

  return (
    <section id="giveaways" className={styles.featuredSection}>

      <div className={styles.featuredHeader}>

        <div>
          <span className={styles.sectionLabel}>
            EXPLORE REWARDS
          </span>

          <h2>Featured Giveaways</h2>

          <p>
            Discover exciting rewards and join your favourite giveaways.
          </p>
        </div>

        <button
          type="button"
          className={styles.viewAllButton}
          onClick={() => setShowAll((previous) => !previous)}
        >
          {showAll ? 'Show Featured' : 'View All Giveaways'}
          <span> →</span>
        </button>

      </div>

      {isLoading ? (

        <div className={styles.featuredGrid} aria-busy="true">

          {giveawayList.slice(0, 4).map((giveaway, index) => (
            <div
              className={styles.skeletonCard}
              key={giveaway?.id || index}
              aria-hidden="true"
            >
              <div className={styles.skeletonImage}></div>
              <div className={styles.skeletonTitle}></div>
              <div className={styles.skeletonText}></div>
              <div className={styles.skeletonButton}></div>
            </div>
          ))}

        </div>

      ) : !isDataArray || hasInvalidData ? (

        <div className="giveaway-empty-state" role="alert">
          <h3>Unable to Load Giveaways</h3>
          <p>
            Something went wrong while loading giveaway information.
            Please try again later.
          </p>
        </div>

      ) : giveawayList.length === 0 ? (

        <div className="giveaway-empty-state" role="status">
          <h3>No Giveaways Available</h3>
          <p>There are currently no giveaways available.</p>
        </div>

      ) : (

        <div className={styles.featuredGrid}>

          {featuredGiveaways.map((giveaway) => {
            const status = getStatus(giveaway)

            const isJoined =
              joinedGiveaways[giveaway.id] === true

            return (
              <article
                className={styles.featuredItem}
                key={giveaway.id}
              >

                <div className={styles.imageWrapper}>

                  <img
                    src={giveaway.image}
                    alt={giveaway.name}
                    loading="lazy"
                  />

                  <span
                    className={`${styles.status} ${styles[status.toLowerCase()]}`}
                  >
                    {status}
                  </span>

                </div>

                {isJoined && (
                  <span className={styles.joinedStatus}>
                    Joined ✓
                  </span>
                )}

                <h3>{giveaway.name}</h3>

                <p className={styles.description}>
                  {giveaway.description}
                </p>

                <div className={styles.prizeInfo}>

                  <p>
                    <strong>Entry Fee:</strong>{' '}
                    {giveaway.entryFee} {giveaway.currency}
                  </p>

                  <p>
                    <strong>Participants:</strong>{' '}
                    {giveaway.participants.toLocaleString('en-IN')}
                  </p>

                  <p>
                    <strong>Time:</strong>{' '}
                    {getRemainingTime(giveaway)}
                  </p>

                </div>

                <button
                  type="button"
                  className={styles.detailsButton}
                  onClick={() =>
                    navigate(`/giveaway/${giveaway.id}`)
                  }
                >
                  View Details →
                </button>

              </article>
            )
          })}

        </div>
      )}

    </section>
  )
}

export default GiveawayCards