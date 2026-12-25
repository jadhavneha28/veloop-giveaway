import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Wallet() {
  const navigate = useNavigate()

  const email = sessionStorage.getItem('userEmail')

  const [veBalance] = useState(() =>
    email
      ? Number(localStorage.getItem(`balance_${email}_VEs`) ?? 800)
      : 800
  )

  const [sveBalance] = useState(() =>
    email
      ? Number(localStorage.getItem(`balance_${email}_SVEs`) ?? 500)
      : 500
  )

  const [tokenBalance] = useState(() =>
    email
      ? Number(localStorage.getItem(`balance_${email}_Tokens`) ?? 2000)
      : 2000
  )

  const [transactions] = useState(() => {
    if (!email) return []

    try {
      const savedTransactions = JSON.parse(
        localStorage.getItem(`transactions_${email}`) || '[]'
      )

      return Array.isArray(savedTransactions) ? savedTransactions : []
    } catch {
      return []
    }
  })

  const formatDate = (date) => {
    const parsedDate = new Date(date)

    if (Number.isNaN(parsedDate.getTime())) {
      return 'Date unavailable'
    }

    return parsedDate.toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  return (
    <div className="wallet-page">
      <div className="wallet-container">

        <button
          className="wallet-back-btn"
          onClick={() => navigate('/giveaways')}
        >
          ← Back to Giveaways
        </button>

        <div className="wallet-heading">
          <h1>My Wallet</h1>
          <p>Manage your VELOOP rewards and balances.</p>
        </div>

        <div className="wallet-balance-grid">
          <div className="wallet-card">
            <h2>{veBalance.toLocaleString('en-IN')}</h2>
            <h3>VEs</h3>
            <p>Giveaway Entry Credits</p>
          </div>

          <div className="wallet-card">
            <h2>{sveBalance.toLocaleString('en-IN')}</h2>
            <h3>SVEs</h3>
            <p>Special Reward Credits</p>
          </div>

          <div className="wallet-card">
            <h2>{tokenBalance.toLocaleString('en-IN')}</h2>
            <h3>Tokens</h3>
            <p>Reward Tokens</p>
          </div>
        </div>

        <div className="wallet-earn-section">
          <h2>Earn More Rewards</h2>
          <p>Complete activities and collect more rewards.</p>

          <div className="wallet-earn-grid">
            <div className="wallet-earn-card">
              <h3>Daily Login</h3>
              <p>Login daily and collect rewards.</p>
              <span>Coming Soon</span>
            </div>

            <div className="wallet-earn-card">
              <h3>Complete Tasks</h3>
              <p>Complete activities to earn rewards.</p>
              <span>Coming Soon</span>
            </div>

            <div className="wallet-earn-card">
              <h3>Refer Friends</h3>
              <p>Invite friends and earn rewards.</p>
              <span>Coming Soon</span>
            </div>
          </div>
        </div>

        <div className="wallet-history">
          <h2>Transaction History</h2>

          {transactions.length === 0 ? (
            <p>No transactions yet.</p>
          ) : (
            <div className="wallet-transaction-list">
              {transactions.map((transaction) => (
                <div
                  className="wallet-transaction"
                  key={transaction.id}
                >
                  <div>
                    <h3>{transaction.giveawayName}</h3>
                    <p>{transaction.description}</p>
                    <small>{formatDate(transaction.date)}</small>
                  </div>

                  <div className="wallet-transaction-amount">
                    <strong>
                      - {Number(transaction.amount).toLocaleString('en-IN')} {transaction.currency}
                    </strong>
                    <span>Debit</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  )
}

export default Wallet