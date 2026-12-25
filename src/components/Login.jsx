
import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { FiEye, FiEyeOff } from 'react-icons/fi'

function Login() {
  const navigate = useNavigate()
  const location = useLocation()

  const isSignup = location.pathname === '/signup'

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [message, setMessage] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()

    const trimmedEmail = email.trim().toLowerCase()

    if (!trimmedEmail || !password.trim()) {
      setMessage('Please enter your email and password.')
      return
    }

    if (isSignup) {
      if (!name.trim()) {
        setMessage('Please enter your full name.')
        return
      }

      if (password.length < 6) {
        setMessage('Password must be at least 6 characters.')
        return
      }

      if (password !== confirmPassword) {
        setMessage('Passwords do not match.')
        return
      }
    }

    sessionStorage.setItem('isLoggedIn', 'true')
    sessionStorage.setItem('userEmail', trimmedEmail)

    const returnTo = isSignup
      ? '/giveaways'
      : location.state?.from || '/giveaways'

    navigate(returnTo, { replace: true })
  }

  return (
    <section className="login-page">
      <div className="login-container">

        <h1>
          {isSignup ? 'Create Account!' : 'Welcome Back!'}
        </h1>

        <p>
          {isSignup
            ? 'Join VELOOP Rewards and unlock exciting rewards.'
            : 'Login to continue to VELOOP Rewards.'}
        </p>

        <form onSubmit={handleSubmit}>

          {isSignup && (
            <>
              <label htmlFor="signup-name">Full Name</label>

              <input
                id="signup-name"
                type="text"
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => {
                  setName(e.target.value)
                  setMessage('')
                }}
                required
              />
            </>
          )}

          <label htmlFor="login-email">Email Address</label>

          <input
            id="login-email"
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value)
              setMessage('')
            }}
            autoComplete="email"
            required
          />

          <label htmlFor="login-password">Password</label>

          <div className="password-field">
            <input
              id="login-password"
              type={showPassword ? 'text' : 'password'}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value)
                setMessage('')
              }}
              autoComplete={isSignup ? 'new-password' : 'current-password'}
              required
            />

            <button
              type="button"
              className="password-toggle"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword
                ? <FiEyeOff size={22} />
                : <FiEye size={22} />}
            </button>
          </div>

          {isSignup && (
            <>
              <label htmlFor="confirm-password">
                Confirm Password
              </label>

              <input
                id="confirm-password"
                type="password"
                placeholder="Confirm your password"
                value={confirmPassword}
                onChange={(e) => {
                  setConfirmPassword(e.target.value)
                  setMessage('')
                }}
                autoComplete="new-password"
                required
              />
            </>
          )}

          <button type="submit">
            {isSignup ? 'Create Account' : 'Login'}
          </button>

          {message && (
            <p role="alert" aria-live="polite">
              {message}
            </p>
          )}

          <p className="auth-switch">
            {isSignup
              ? 'Already have an account? '
              : "Don't have an account? "}

            <button
              type="button"
              onClick={() => {
                setMessage('')
                navigate(isSignup ? '/login' : '/signup')
              }}
            >
              {isSignup ? 'Login' : 'Sign Up'}
            </button>
          </p>

        </form>
      </div>
    </section>
  )
}

export default Login
