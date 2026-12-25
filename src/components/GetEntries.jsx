import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

function readEntriesData() {
  const email = (sessionStorage.getItem('userEmail') || '').trim().toLowerCase()
  if (!email) {
    return { bonusEntries: 0, history: [] }
  }

  const bonusEntries = Number(localStorage.getItem(`bonusEntries_${email}`) || 0)

  try {
    const raw = JSON.parse(localStorage.getItem(`puzzleHistory_${email}`) || '[]')
    return {
      bonusEntries,
      history: Array.isArray(raw) ? raw : [],
    }
  } catch {
    return { bonusEntries, history: [] }
  }
}

function GetEntries() {
  const navigate = useNavigate()

  const [entriesData, setEntriesData] = useState(() => readEntriesData())

  useEffect(() => {
    const syncEntries = () => {
      setEntriesData(readEntriesData())
    }

    window.addEventListener('storage', syncEntries)
    return () => window.removeEventListener('storage', syncEntries)
  }, [])

  const bonusEntries = entriesData.bonusEntries
  const history = entriesData.history
  const completedTasks = history.length

  return (
    <div className="app my-entries-page">
      <div className="my-entries-container">
        <button
          type="button"
          className="entries-back-button"
          onClick={() => navigate('/giveaways')}
        >
          ← Back to Giveaways
        </button>

        <div className="my-entries-heading">
          <span>🎟️ VELOOP REWARDS</span>
          <h1>Get Entries</h1>
          <p>
            Complete simple tasks, earn entries and increase
            your chances of winning exciting rewards.
          </p>
        </div>

        <div className="my-entries-stats">
          <div className="my-entry-stat-card">
            <span>🎟️</span>
            <h2>{bonusEntries}</h2>
            <p>Total Entries</p>
          </div>

          <div className="my-entry-stat-card">
            <span>🎁</span>
            <h2>0</h2>
            <p>Participated Giveaways</p>
          </div>

          <div className="my-entry-stat-card">
            <span>✅</span>
            <h2>{completedTasks}</h2>
            <p>Completed Tasks</p>
          </div>
        </div>

        <div className="my-entries-history">
          <h2>How to Get Entries?</h2>
          <p>Complete the available tasks to earn giveaway entries.</p>

          <div className="entries-empty-state">
            <div>🎯</div>
            <h3>Start Earning Entries!</h3>
            <p>
              You haven't earned any entries yet.
              Complete tasks and participate in giveaways
              to increase your winning chances.
            </p>
            <button
              type="button"
              onClick={() => navigate('/picture-puzzle')}
            >
              Complete Tasks →
            </button>
          </div>
        </div>

        <div className="my-entries-history">
          <h2>Entry History</h2>

          {history.length === 0 ? (
            <div className="entries-empty-state">
              <div>📋</div>
              <h3>No Entry History</h3>
              <p>Your earned entries will appear here after completing tasks.</p>
            </div>
          ) : (
            <div className="entries-history-list">
              {history.map((item) => (
                <div key={item.id} className="entries-history-item">
                  <div>
                    <strong>{item.task}</strong>
                    <span>{item.date}</span>
                  </div>
                  <div>
                    <span>+{item.entries} Entries</span>
                    {item.coins ? <span> · +{item.coins} Coins</span> : null}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="entries-bottom-actions">
          <button type="button" onClick={() => navigate('/giveaways')}>
            Explore Giveaways
          </button>
          <button type="button" onClick={() => navigate('/wallet')}>
            My Wallet →
          </button>
        </div>
      </div>
    </div>
  )
}

export default GetEntries