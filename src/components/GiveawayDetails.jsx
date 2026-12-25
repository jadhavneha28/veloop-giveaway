import { useEffect, useMemo, useState } from 'react'
import { useParams, useNavigate, useLocation } from 'react-router-dom'
import { giveaways } from '../data/giveawayData'
import { winners } from '../data/winnerData'
import ClaimPrize from './ClaimPrize'

import iphoneImage from '../assets/images/iphone.png'
import watchImage from '../assets/images/watch.png'
import airpodsImage from '../assets/images/airpods.png'

const DEFAULT_BALANCES = {
  VEs: 800,
  SVEs: 500,
  Tokens: 2000,
}

const IMAGES = {
  iphone: iphoneImage,
  watch: watchImage,
  airpods: airpodsImage,
}

function GiveawayDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const location = useLocation()

  const giveaway = giveaways.find((item) => item.id === id)

  const userEmail = (
    sessionStorage.getItem('userEmail') || ''
  ).trim().toLowerCase()

  const isLoggedIn =
    sessionStorage.getItem('isLoggedIn') === 'true' && !!userEmail

  const currency = giveaway?.currency || 'VEs'
  const fallbackBalance = DEFAULT_BALANCES[currency] || 0

  const participationKey = `giveawayParticipation_${userEmail}_${id}`
  const balanceKey = `balance_${userEmail}_${currency}`
  const claimKey = `giveawayClaim_${userEmail}_${id}`
  const notificationKey = `giveawayNotification_${userEmail}_${id}`
  const transactionKey = `transactions_${userEmail}`

  const initialSavedState = useMemo(() => {
    if (!isLoggedIn) {
      return {
        joined: false,
        entries: 0,
        balance: fallbackBalance,
        claimStatus: 'Not Submitted',
        notificationEnabled: false,
        error: '',
      }
    }

    try {
      const savedParticipation = localStorage.getItem(participationKey)
      let entries = 0

      if (savedParticipation) {
        const parsedData = JSON.parse(savedParticipation)
        entries = Number(parsedData.entries || 0)
      } else {
        const oldData = localStorage.getItem(`giveaway_${userEmail}_${id}`)
        entries = Number(oldData || 0)
      }

      if (!Number.isFinite(entries) || entries < 0) {
        entries = 0
      }

      const savedBalance = localStorage.getItem(balanceKey)
      const parsedBalance =
        savedBalance !== null ? Number(savedBalance) : fallbackBalance

      return {
        joined: entries > 0,
        entries,
        balance: Number.isFinite(parsedBalance)
          ? parsedBalance
          : fallbackBalance,
        claimStatus: localStorage.getItem(claimKey) || 'Not Submitted',
        notificationEnabled:
          localStorage.getItem(notificationKey) === 'true',
        error: '',
      }
    } catch {
      return {
        joined: false,
        entries: 0,
        balance: fallbackBalance,
        claimStatus: 'Not Submitted',
        notificationEnabled: false,
        error: 'Unable to load your giveaway information.',
      }
    }
  }, [
    isLoggedIn,
    userEmail,
    id,
    participationKey,
    balanceKey,
    claimKey,
    notificationKey,
    fallbackBalance,
  ])

  const [joined, setJoined] = useState(initialSavedState.joined)
  const [userEntries, setUserEntries] = useState(initialSavedState.entries)
  const [message, setMessage] = useState(initialSavedState.error)
  const [showModal, setShowModal] = useState(false)
  const [claimStatus, setClaimStatus] = useState(initialSavedState.claimStatus)
  const [notificationEnabled, setNotificationEnabled] = useState(
    initialSavedState.notificationEnabled
  )
  const [balance, setBalance] = useState(initialSavedState.balance)
  const [now, setNow] = useState(() => Date.now())

  // Countdown timer
  useEffect(() => {
    const timer = setInterval(() => {
      setNow(Date.now())
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  if (!giveaway) {
    return (
      <div className="giveaway-details">
        <h2>Giveaway Not Found</h2>
        <button onClick={() => navigate('/giveaways')}>
          Back to Giveaways
        </button>
      </div>
    )
  }

  const startTime = new Date(giveaway.startDate).getTime()
  const endTime = new Date(giveaway.endDate).getTime()

  const isUpcoming = now < startTime
  const isEnded = now > endTime
  const isActive = !isUpcoming && !isEnded

  const remainingTime = Math.max(0, endTime - now)

  const days = Math.floor(remainingTime / 86400000)
  const hours = Math.floor((remainingTime / 3600000) % 24)
  const minutes = Math.floor((remainingTime / 60000) % 60)
  const seconds = Math.floor((remainingTime / 1000) % 60)

  const remainingBalance = balance - giveaway.entryFee

  const winner = winners.find(
    (item) =>
      item.giveawayId === id &&
      item.winnerEmail?.trim().toLowerCase() === userEmail &&
      item.isFinalized === true &&
      giveaway.winnersFinalized === true &&
      isEnded
  )

  const readCurrentEntries = () => {
    const savedParticipation = localStorage.getItem(participationKey)

    try {
      const parsed = savedParticipation
        ? Number(JSON.parse(savedParticipation).entries || 0)
        : Number(localStorage.getItem(`giveaway_${userEmail}_${id}`) || 0)

      return Number.isFinite(parsed) && parsed >= 0 ? parsed : 0
    } catch {
      return 0
    }
  }

  // Get entries
  const handleJoin = () => {
    setMessage('')

    if (!isLoggedIn) {
      navigate('/login', {
        state: {
          from: location.pathname,
        },
      })
      return
    }

    if (!isActive) return

    const savedBalance = localStorage.getItem(balanceKey)
    const currentBalance =
      savedBalance !== null ? Number(savedBalance) : fallbackBalance

    setBalance(currentBalance)

    if (currentBalance < giveaway.entryFee) {
      setMessage(
        `Insufficient ${currency} balance. Please earn more balance to get an entry.`
      )
      return
    }

    setShowModal(true)
  }

  // Confirm and purchase one entry
  const confirmJoin = () => {
    if (!isLoggedIn) {
      setShowModal(false)

      navigate('/login', {
        state: {
          from: location.pathname,
        },
      })
      return
    }

    const savedBalance = localStorage.getItem(balanceKey)
    const currentBalance =
      savedBalance !== null ? Number(savedBalance) : fallbackBalance

    if (
      !Number.isFinite(currentBalance) ||
      currentBalance < giveaway.entryFee
    ) {
      setBalance(currentBalance)
      setMessage('Insufficient balance. Please earn more balance.')
      setShowModal(false)
      return
    }

    const currentEntries = readCurrentEntries()
    const updatedBalance = currentBalance - giveaway.entryFee
    const updatedEntries = currentEntries + 1

    // Save wallet balance
    localStorage.setItem(balanceKey, String(updatedBalance))

    // Save participation
    localStorage.setItem(
      participationKey,
      JSON.stringify({
        joined: true,
        entries: updatedEntries,
      })
    )

    // Keep old participation key compatible
    localStorage.setItem(
      `giveaway_${userEmail}_${id}`,
      String(updatedEntries)
    )

    // Save transaction history
    let transactionSaved = true

    try {
      const savedTransactions = JSON.parse(
        localStorage.getItem(transactionKey) || '[]'
      )

      const newTransaction = {
        id: `${id}-${Date.now()}`,
        giveawayId: id,
        giveawayName: giveaway.name,
        type: 'DEBIT',
        amount: giveaway.entryFee,
        currency,
        description: `Purchased 1 entry for ${giveaway.name}`,
        date: new Date().toISOString(),
      }

      localStorage.setItem(
        transactionKey,
        JSON.stringify([newTransaction, ...savedTransactions])
      )
    } catch {
      transactionSaved = false
    }

    setBalance(updatedBalance)
    setUserEntries(updatedEntries)
    setJoined(true)
    setShowModal(false)

    setMessage(
      transactionSaved
        ? `Successfully added 1 entry! Total entries: ${updatedEntries} 🎉`
        : `Entry added successfully, but transaction history could not be saved. Total entries: ${updatedEntries}.`
    )
  }

  // Notification preference
  const handleNotification = () => {
    if (!isLoggedIn) {
      navigate('/login', {
        state: {
          from: location.pathname,
        },
      })
      return
    }

    const updatedValue = !notificationEnabled

    setNotificationEnabled(updatedValue)

    localStorage.setItem(notificationKey, String(updatedValue))
  }

  // Claim status
  const handleClaimStatusChange = (newStatus) => {
    localStorage.setItem(claimKey, newStatus)
    setClaimStatus(newStatus)
  }

  return (
    <div className="giveaway-details">
      <button
        className="back-btn"
        onClick={() => navigate('/giveaways')}
      >
        ← Back to Giveaways
      </button>

      <div className="giveaway-details-card">
        <div className="giveaway-details-image">
          <img
            src={IMAGES[id] || giveaway.image}
            alt={giveaway.name}
          />
        </div>

        <div className="giveaway-details-content">
          <h1>{giveaway.name}</h1>

          <p>{giveaway.description}</p>

          <div className="giveaway-info">
            <p>
              <strong>Entry Fee:</strong>{' '}
              {giveaway.entryFee} {currency}
            </p>

            <p>
              <strong>Winners:</strong> {giveaway.winnerCount}
            </p>

            <p>
              <strong>Participants:</strong>{' '}
              {(giveaway.participants + (joined ? 1 : 0)).toLocaleString('en-IN')}
            </p>

            <p>
              <strong>Duration:</strong> {giveaway.duration}
            </p>

            <p>
              <strong>Your Entries:</strong> {userEntries}
            </p>

            <p>
              <strong>Your Balance:</strong>{' '}
              {balance.toLocaleString('en-IN')} {currency}
            </p>
          </div>

          <div className="giveaway-countdown">
            {isUpcoming ? (
              <h3>Giveaway starts soon</h3>
            ) : isEnded ? (
              <h3>Giveaway Ended</h3>
            ) : (
              <>
                <h3>Time Remaining</h3>

                <div className="countdown-timer">
                  <span>{days}d </span>
                  <span>{hours}h </span>
                  <span>{minutes}m </span>
                  <span>{seconds}s</span>
                </div>
              </>
            )}
          </div>

          {message && (
            <div className="giveaway-message" role="status">
              <p>{message}</p>

              {message.toLowerCase().includes('insufficient') && (
                <button
                  type="button"
                  onClick={() => navigate('/giveaways#how-it-works')}
                >
                  Earn More →
                </button>
              )}
            </div>
          )}

          <div className="giveaway-actions">
            <button
              onClick={handleJoin}
              disabled={!isActive}
            >
              {isUpcoming
                ? 'Coming Soon'
                : isEnded
                  ? 'Giveaway Ended'
                  : joined
                    ? 'Get More Entries'
                    : 'Join Now'}
            </button>

            <button onClick={handleNotification}>
              {notificationEnabled
                ? 'Notifications Enabled ✓'
                : 'Notify Me'}
            </button>

            {giveaway.winnersFinalized === true && isEnded && (
              <button
                onClick={() => navigate('/giveaways#winners')}
              >
                View Winners
              </button>
            )}
          </div>
        </div>
      </div>

      {winner ? (
        <div className="winner-claim-section">
          <h2>Congratulations! 🎉</h2>

          <p>You are the winner of this giveaway!</p>

          <ClaimPrize
            prizeType={winner.prizeType}
            status={claimStatus}
            onStatusChange={handleClaimStatusChange}
          />
        </div>
      ) : isEnded ? (
        <div className="winner-claim-section">
          <h3>Giveaway has ended</h3>

          <p>
            Winner details will be displayed once the winner selection
            is finalized.
          </p>
        </div>
      ) : null}

      {/* ENTRY CONFIRMATION MODAL */}
      {showModal && (
        <div className="modal-overlay">
          <div className="join-modal">
            <h2>Confirm Entry</h2>

            <p>
              Get 1 entry for {giveaway.name}?
            </p>

            <p>
              <strong>Entry Fee:</strong>{' '}
              {giveaway.entryFee} {currency}
            </p>

            <p>
              <strong>Available Balance:</strong>{' '}
              {balance} {currency}
            </p>

            <p>
              <strong>Remaining Balance:</strong>{' '}
              {remainingBalance} {currency}
            </p>

            <div className="modal-actions">
              <button onClick={confirmJoin}>
                Confirm & Get Entry
              </button>

              <button onClick={() => setShowModal(false)}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default GiveawayDetails