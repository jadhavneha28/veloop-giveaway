import '../styles/Navbar.css'
import { useNavigate, useLocation } from 'react-router-dom'
import { useState } from 'react'

function Navbar() {
  const navigate = useNavigate()
  const location = useLocation()

  const [menuOpen, setMenuOpen] = useState(false)

  const isLoggedIn = sessionStorage.getItem('isLoggedIn') === 'true'

  const goTo = (path) => {
    setMenuOpen(false)
    navigate(path)
  }

  const handleLogout = () => {
    sessionStorage.removeItem('isLoggedIn')
    sessionStorage.removeItem('userEmail')

    setMenuOpen(false)
    navigate('/')
  }

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Giveaways', path: '/giveaways' },
    { name: 'How It Works', path: '/giveaways#how-it-works' },
    { name: 'Winners', path: '/winners' },
    { name: 'FAQ', path: '/faq' },
    { name: 'Rules', path: '/rules' },
  ]

  return (
    <nav className="navbar" aria-label="Main navigation">
      <a
        href="/"
        className="logo"
        onClick={(e) => {
          e.preventDefault()
          goTo('/')
        }}
      >
        VELOOP<span>.</span>
      </a>

      <div className={`nav-links ${menuOpen ? 'nav-open' : ''}`}>
        {navLinks.map((link) => {
          const linkPath = link.path.split('#')[0]
          const isActive = location.pathname === linkPath

          return (
            <a
              key={link.name}
              href={link.path}
              className={isActive ? 'nav-link active' : 'nav-link'}
              onClick={(e) => {
                e.preventDefault()
                goTo(link.path)
              }}
            >
              {link.name}
            </a>
          )
        })}
      </div>

      <div className="nav-buttons">
        <button
          type="button"
          className="wallet-nav-btn"
          onClick={() => goTo('/wallet')}
        >
          <span>◈</span> Wallet
        </button>

        {isLoggedIn ? (
          <button
            type="button"
            className="login-btn"
            onClick={handleLogout}
          >
            Logout
          </button>
        ) : (
          <>
            <button
              type="button"
              className="login-btn"
              onClick={() => goTo('/login')}
            >
              Login
            </button>

            <button
              type="button"
              className="signup-btn"
              onClick={() => goTo('/signup')}
            >
              Sign Up
            </button>
          </>
        )}
      </div>

      <button
        type="button"
        className="mobile-menu-btn"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation menu"
        aria-expanded={menuOpen}
      >
        {menuOpen ? '✕' : '☰'}
      </button>
    </nav>
  )
}

export default Navbar