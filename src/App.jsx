import './App.css'
import { useEffect, useState } from 'react'
import { useLocation, useNavigate, BrowserRouter, Routes, Route } from 'react-router-dom'

import Hero from './components/Hero'
import GiveawayCards from './components/GiveawayCards'
import GiveawayDetails from './components/GiveawayDetails'
import Login from './components/Login'
import Loader from './components/Loader'
import Winners from './components/Winners'
import TrustSection from './components/TrustSection'
import Rules from './components/Rules'
import FAQ from './components/FAQ'
import HowItWorks from './components/HowItWorks'
import Wallet from './components/Wallet'
import Tasks from './components/Tasks'
import GetEntries from './components/GetEntries'

import giftBox2 from './assets/images/gift-box-2.png'

// COMMON HEADER
function CommonHeader() {
  const navigate = useNavigate()
  const location = useLocation()

  const [authState, setAuthState] = useState(() => ({
    pathname: location.pathname,
    isLoggedIn: sessionStorage.getItem('isLoggedIn') === 'true',
  }))

  const [profileOpenForPath, setProfileOpenForPath] = useState(null)

  const isLoggedIn =
    authState.pathname === location.pathname
      ? authState.isLoggedIn
      : sessionStorage.getItem('isLoggedIn') === 'true'

  const showProfile = profileOpenForPath === location.pathname

  const userEmail = sessionStorage.getItem('userEmail') || ''

  useEffect(() => {
    const syncAuth = () => {
      setAuthState({
        pathname: location.pathname,
        isLoggedIn: sessionStorage.getItem('isLoggedIn') === 'true',
      })
      setProfileOpenForPath(null)
    }

    window.addEventListener('storage', syncAuth)
    return () => window.removeEventListener('storage', syncAuth)
  }, [location.pathname])

  const handleLogout = () => {
    sessionStorage.removeItem('isLoggedIn')
    sessionStorage.removeItem('userEmail')

    setAuthState({
      pathname: '/',
      isLoggedIn: false,
    })
    setProfileOpenForPath(null)

    navigate('/', { replace: true })
  }

  const authPage =
    location.pathname === '/login' ||
    location.pathname === '/signup'

  if (!isLoggedIn || authPage) {
    return null
  }

  return (
    <header className="common-header">
      <div className="common-header-brand">
        <div className="common-header-logo">VR</div>
        <div>
          <strong>VELOOP</strong>
          <span>REWARDS</span>
        </div>
      </div>

      <div className="common-header-actions">
        <button
          type="button"
          className="profile-button"
          onClick={() =>
            setProfileOpenForPath((prev) =>
              prev === location.pathname ? null : location.pathname
            )
          }
        >
          <span className="profile-avatar">👤</span>
          <span>Profile</span>
          <span className="profile-arrow">
            {showProfile ? '▲' : '▼'}
          </span>
        </button>

        {showProfile && (
          <div className="profile-dropdown">
            <div className="profile-user-info">
              <div className="profile-avatar large">👤</div>
              <div className="profile-email">
                <strong>My Account</strong>
                <span>{userEmail}</span>
              </div>
            </div>

            <div className="profile-menu">
              <button type="button" onClick={() => navigate('/wallet')}>
                💰 My Wallet
              </button>

              <button type="button" onClick={() => navigate('/get-entries')}>
                🎟️ My Entries
              </button>

              <button type="button" onClick={() => navigate('/winners')}>
                🏆 My Prizes
              </button>
            </div>

            <button
              type="button"
              className="profile-logout"
              onClick={handleLogout}
            >
              ↪ Logout
            </button>
          </div>
        )}
      </div>
    </header>
  )
}

// HOME PAGE
function HomePage() {
  return (
    <div className="app">
      <Hero />
    </div>
  )
}

// GIVEAWAYS PAGE
function GiveawaysPage() {
  return (
    <div className="app giveaways-page">
      <div className="giveaways-page-content">

        <section className="gv-hero">
          <div className="gv-top-row">
            <div className="gv-brand">
              <div className="gv-brand-icon">VR</div>
              <div className="gv-brand-text">
                <strong>VELOOP</strong>
                <span>REWARDS</span>
              </div>
            </div>

            <span className="gv-pill">🎁 EXCLUSIVE GIVEAWAYS</span>
          </div>

          <img
            src={giftBox2}
            alt=""
            className="gv-gift gv-gift-left"
          />

          <img
            src={giftBox2}
            alt=""
            className="gv-gift gv-gift-right"
          />

          <div className="gv-center">
            <h1>
              Giveaway <span>Section</span>
            </h1>

            <p className="gv-subtitle">
              Join exciting giveaways, complete simple tasks and
              <br />
              win amazing rewards from VELOOP Rewards.
            </p>

            <p className="gv-tagline">
              ✦ More participation, more chances to win! ✦
            </p>
          </div>

          <div className="gv-stats-bar">
            <div className="gv-stat">
              <div className="gv-icon gv-purple">🎁</div>
              <div>
                <div className="gv-label">Total Giveaways</div>
                <div className="gv-value">
                  24 <span className="gv-txt-purple">Active</span>
                </div>
              </div>
            </div>

            <div className="gv-stat">
              <div className="gv-icon gv-blue">👥</div>
              <div>
                <div className="gv-label">Total Participants</div>
                <div className="gv-value">
                  8.5K+ <span className="gv-txt-blue">Users</span>
                </div>
              </div>
            </div>

            <div className="gv-stat">
              <div className="gv-icon gv-green">🏆</div>
              <div>
                <div className="gv-label">Prizes Won</div>
                <div className="gv-value">
                  1.2K+ <span className="gv-txt-green">Rewards</span>
                </div>
              </div>
            </div>

            <div className="gv-stat">
              <div className="gv-icon gv-amber">🕒</div>
              <div>
                <div className="gv-label">Ends In</div>
                <div className="gv-value gv-timer">12d : 08h : 45m</div>
                <div className="gv-txt-amber">Remaining</div>
              </div>
            </div>
          </div>
        </section>

        <div className="giveaway-main-layout">
          <GiveawayCards />
          <HowItWorks />
        </div>

        <TrustSection />
      </div>
    </div>
  )
}

// MAIN APP
function AppContent() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false)
    }, 1500)

    return () => clearTimeout(timer)
  }, [])

  if (loading) {
    return <Loader />
  }

  return (
    <>
      <CommonHeader />

      <Routes>
        <Route path="/" element={<HomePage />} />

        <Route path="/giveaways" element={<GiveawaysPage />} />

        <Route path="/picture-puzzle" element={<Tasks />} />

        <Route path="/get-entries" element={<GetEntries />} />

        <Route path="/giveaway/:id" element={<GiveawayDetails />} />

        <Route path="/winners" element={<Winners />} />

        <Route path="/faq" element={<FAQ />} />

        <Route path="/login" element={<Login />} />

        <Route path="/signup" element={<Login />} />

        <Route path="/rules" element={<Rules />} />

        <Route path="/wallet" element={<Wallet />} />
      </Routes>
    </>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  )
}

export default App