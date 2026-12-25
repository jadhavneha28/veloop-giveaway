import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import iphoneImage from '../assets/images/iphone.png'

function getToday() {
  const date = new Date()
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
}

function getNeighbors(index) {
  const row = Math.floor(index / 3)
  const col = index % 3

  return [
    ...(row > 0 ? [index - 3] : []),
    ...(row < 2 ? [index + 3] : []),
    ...(col > 0 ? [index - 1] : []),
    ...(col < 2 ? [index + 1] : []),
  ]
}

function isSolved(board) {
  return board.every(
    (tile, index) => tile === (index === 8 ? 0 : index + 1)
  )
}

function shufflePuzzle() {
  const board = [1, 2, 3, 4, 5, 6, 7, 8, 0]
  let blank = 8
  let previous = -1

  for (let i = 0; i < 100; i++) {
    const choices = getNeighbors(blank).filter(
      (index) => index !== previous
    )
    const next = choices[Math.floor(Math.random() * choices.length)]
    ;[board[blank], board[next]] = [board[next], board[blank]]
    previous = blank
    blank = next
  }

  return board
}

function createPuzzleRecord(today) {
  const uniqueId =
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID()
      : `${today}-${Math.random().toString(36).slice(2, 10)}`

  return {
    id: uniqueId,
    task: 'Daily Picture Puzzle',
    entries: 10,
    coins: 20,
    date: today,
  }
}

function readPuzzleHistory(historyKey) {
  try {
    const parsed = JSON.parse(localStorage.getItem(historyKey) || '[]')
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function Tasks() {
  const navigate = useNavigate()

  const [userEmail] = useState(() =>
    (sessionStorage.getItem('userEmail') || '').trim().toLowerCase()
  )

  const [isLoggedIn] = useState(() =>
    sessionStorage.getItem('isLoggedIn') === 'true' &&
    !!(sessionStorage.getItem('userEmail') || '').trim()
  )

  const [board, setBoard] = useState(() => shufflePuzzle())

  const [completed, setCompleted] = useState(() => {
    const email = (sessionStorage.getItem('userEmail') || '').trim().toLowerCase()
    const loggedIn = sessionStorage.getItem('isLoggedIn') === 'true' && !!email
    if (!loggedIn) return false
    return localStorage.getItem(`puzzleRewardDate_${email}`) === getToday()
  })

  const [message, setMessage] = useState('')

  const moveTile = (index) => {
    if (!isLoggedIn || !userEmail || completed) return

    const blankIndex = board.indexOf(0)
    if (!getNeighbors(blankIndex).includes(index)) return

    const updatedBoard = [...board]
    ;[updatedBoard[blankIndex], updatedBoard[index]] = [
      updatedBoard[index],
      updatedBoard[blankIndex],
    ]

    setBoard(updatedBoard)

    if (isSolved(updatedBoard)) {
      const today = getToday()
      const rewardKey = `puzzleRewardDate_${userEmail}`

      if (localStorage.getItem(rewardKey) === today) {
        setCompleted(true)
        setMessage('Today’s reward has already been claimed.')
        return
      }

      const coinsKey = `coins_${userEmail}`
      const entriesKey = `bonusEntries_${userEmail}`
      const historyKey = `puzzleHistory_${userEmail}`

      const coins = Number(localStorage.getItem(coinsKey) || 0)
      const entries = Number(localStorage.getItem(entriesKey) || 0)

      localStorage.setItem(coinsKey, String(coins + 20))
      localStorage.setItem(entriesKey, String(entries + 10))
      localStorage.setItem(rewardKey, today)

      const existingHistory = readPuzzleHistory(historyKey)
      const newRecord = createPuzzleRecord(today)
      localStorage.setItem(
        historyKey,
        JSON.stringify([newRecord, ...existingHistory])
      )

      setCompleted(true)
      setMessage('Congratulations! You earned 20 Coins and 10 Entries!')
    }
  }

  // Testing साठी: आजचा reward lock काढून पुन्हा खेळायचं असल्यास
  const resetForTesting = () => {
    if (userEmail) {
      localStorage.removeItem(`puzzleRewardDate_${userEmail}`)
    }
    setCompleted(false)
    setBoard(shufflePuzzle())
    setMessage('')
  }

  const restartPuzzle = () => {
    if (completed) return
    setBoard(shufflePuzzle())
    setMessage('')
  }

  return (
    <main className="puzzle-page">
      <div className="puzzle-page-glow puzzle-glow-one" />
      <div className="puzzle-page-glow puzzle-glow-two" />

      <div className="puzzle-container">
        <button
          type="button"
          className="puzzle-back-button"
          onClick={() => navigate('/giveaways')}
        >
          <span>←</span> Back to Giveaways
        </button>

        <header className="puzzle-header">
          <span className="puzzle-eyebrow">
            <span>✦</span> VELOOP REWARDS CHALLENGE
          </span>
          <h1>Daily Picture <span>Puzzle</span></h1>
          <p>Play, solve and earn exciting rewards every day!</p>
        </header>

        <section className="puzzle-rewards">
          <div className="puzzle-reward-card">
            <div className="puzzle-reward-icon">🪙</div>
            <div>
              <span>YOUR REWARD</span>
              <strong>20 Coins</strong>
            </div>
          </div>

          <div className="puzzle-reward-card">
            <div className="puzzle-reward-icon">🎟️</div>
            <div>
              <span>GIVEAWAY BONUS</span>
              <strong>10 Entries</strong>
            </div>
          </div>
        </section>

        {!isLoggedIn ? (
          <section className="puzzle-login-card">
            <div className="puzzle-big-icon">🔐</div>
            <h2>Login to Play</h2>
            <p>Please login first to play the daily picture puzzle and earn rewards.</p>
            <button
              type="button"
              className="puzzle-primary-button"
              onClick={() => navigate('/login')}
            >
              Login Now <span>→</span>
            </button>
          </section>
        ) : (
          <section className="puzzle-game-card">
            <div className="puzzle-game-heading">
              <div className="puzzle-heading-icon">🧩</div>
              <div>
                <h2>Picture Puzzle Challenge</h2>
                <p>Arrange all 9 pieces to complete the iPhone picture.</p>
              </div>
            </div>

            <div className="puzzle-instruction">
              <span>💡</span>
              Tap a piece next to the empty space to move it.
            </div>

            <div className="puzzle-board">
              {board.map((tile, index) => {
                const tileNumber = tile - 1
                const blankIndex = board.indexOf(0)
                const canMove =
                  !completed &&
                  tile !== 0 &&
                  getNeighbors(blankIndex).includes(index)

                return (
                  <button
                    key={index}
                    type="button"
                    className={`puzzle-tile ${tile === 0 ? 'puzzle-empty-tile' : ''} ${canMove ? 'puzzle-tile-movable' : ''}`}
                    disabled={completed || tile === 0 || !canMove}
                    onClick={() => moveTile(index)}
                    aria-label={tile === 0 ? 'Empty space' : `Puzzle piece ${tile}`}
                    style={{
                      backgroundImage: tile === 0 ? 'none' : `url(${iphoneImage})`,
                      backgroundPosition:
                        tile === 0
                          ? 'center'
                          : `${(tileNumber % 3) * 50}% ${Math.floor(tileNumber / 3) * 50}%`,
                    }}
                  >
                    {tile === 0 && <span>✦</span>}
                  </button>
                )
              })}
            </div>

            {completed ? (
              <div className="puzzle-success">
                <div className="puzzle-success-icon">🏆</div>
                <h3>Puzzle Completed!</h3>
                <p>
                  {message || 'Amazing work! Come back tomorrow for another reward.'}
                </p>
                <div className="puzzle-success-rewards">
                  <span>🪙 +20 Coins</span>
                  <span>🎟️ +10 Entries</span>
                </div>

                <div className="puzzle-success-actions">
                  <button
                    type="button"
                    className="puzzle-primary-button"
                    onClick={() => navigate('/get-entries')}
                  >
                    View Entries <span>→</span>
                  </button>
                  <button
                    type="button"
                    className="puzzle-restart-button puzzle-secondary-button"
                    onClick={resetForTesting}
                  >
                    ↻ Play Again (Test)
                  </button>
                </div>
              </div>
            ) : (
              <div className="puzzle-game-footer">
                <button
                  type="button"
                  className="puzzle-restart-button"
                  onClick={restartPuzzle}
                >
                  ↻ Restart Puzzle
                </button>
                <span>Daily reward · Once per day</span>
              </div>
            )}
          </section>
        )}

        <footer className="puzzle-footer">
          <span>✦</span> Every puzzle brings you closer to exciting rewards!
        </footer>
      </div>
    </main>
  )
}

export default Tasks