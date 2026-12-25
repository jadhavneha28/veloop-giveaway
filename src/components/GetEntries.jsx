
import { useNavigate } from 'react-router-dom'

function GetEntries() {
  const navigate = useNavigate()

  return (
    <div className="app my-entries-page">

      <div className="my-entries-container">

        {/* BACK BUTTON */}
        <button
          type="button"
          className="entries-back-button"
          onClick={() => navigate('/giveaways')}
        >
          ← Back to Giveaways
        </button>

        {/* PAGE HEADING */}
        <div className="my-entries-heading">

          <span>🎟️ VELOOP REWARDS</span>

          <h1>Get Entries</h1>

          <p>
            Complete simple tasks, earn entries and increase
            your chances of winning exciting rewards.
          </p>

        </div>

        {/* ENTRY STATISTICS */}
        <div className="my-entries-stats">

          <div className="my-entry-stat-card">
            <span>🎟️</span>
            <h2>0</h2>
            <p>Total Entries</p>
          </div>

          <div className="my-entry-stat-card">
            <span>🎁</span>
            <h2>0</h2>
            <p>Participated Giveaways</p>
          </div>

          <div className="my-entry-stat-card">
            <span>✅</span>
            <h2>0</h2>
            <p>Completed Tasks</p>
          </div>

        </div>

        {/* HOW TO EARN ENTRIES */}
        <div className="my-entries-history">

          <h2>How to Get Entries?</h2>

          <p>
            Complete the available tasks to earn giveaway entries.
          </p>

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

        {/* ENTRY HISTORY */}
        <div className="my-entries-history">

          <h2>Entry History</h2>

          <div className="entries-empty-state">

            <div>📋</div>

            <h3>No Entry History</h3>

            <p>
              Your earned entries will appear here
              after completing tasks.
            </p>

          </div>

        </div>

        {/* BOTTOM BUTTONS */}
        <div className="entries-bottom-actions">

          <button
            type="button"
            onClick={() => navigate('/giveaways')}
          >
            Explore Giveaways
          </button>

          <button
            type="button"
            onClick={() => navigate('/wallet')}
          >
            My Wallet →
          </button>

        </div>

      </div>

    </div>
  )
}

export default GetEntries
