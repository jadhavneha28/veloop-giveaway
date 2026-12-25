
import { useState } from 'react'
import styles from './ClaimPrize.module.css'

function ClaimPrize({ prizeType, status, onStatusChange }) {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    pinCode: '',
    email: '',
  })

  const [error, setError] = useState('')

  const isPhysical = prizeType === 'PHYSICAL'

  const handleChange = (event) => {
    const { name, value } = event.target

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setError('')

    if (isPhysical) {
      if (
        !formData.fullName.trim() ||
        !formData.phone.trim() ||
        !formData.address.trim() ||
        !formData.city.trim() ||
        !formData.state.trim() ||
        !formData.pinCode.trim()
      ) {
        setError('Please fill in all required fields.')
        return
      }

      if (!/^[6-9]\d{9}$/.test(formData.phone)) {
        setError('Please enter a valid 10-digit mobile number.')
        return
      }

      if (!/^\d{6}$/.test(formData.pinCode)) {
        setError('Please enter a valid 6-digit PIN code.')
        return
      }
    } else {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
        setError('Please enter a valid email address.')
        return
      }
    }

    // Demo only: production मध्ये हा data backend API कडे पाठव.
    onStatusChange('Submitted')
  }

  return (
    <div className={styles.claimContainer}>
      <h2>Claim Your Prize 🎁</h2>

      <p className={styles.description}>
        Please submit your details to claim your giveaway prize.
      </p>

      {status === 'Not Submitted' && (
        <form onSubmit={handleSubmit}>
          {isPhysical ? (
            <>
              <label htmlFor="fullName">Full Name</label>
              <input
                id="fullName"
                type="text"
                name="fullName"
                placeholder="Enter your full name"
                value={formData.fullName}
                onChange={handleChange}
                required
              />

              <label htmlFor="phone">Mobile Number</label>
              <input
                id="phone"
                type="tel"
                name="phone"
                placeholder="10-digit mobile number"
                value={formData.phone}
                onChange={handleChange}
                maxLength={10}
                required
              />

              <label htmlFor="address">Full Address</label>
              <textarea
                id="address"
                name="address"
                placeholder="Enter your full address"
                value={formData.address}
                onChange={handleChange}
                required
              />

              <label htmlFor="city">City</label>
              <input
                id="city"
                type="text"
                name="city"
                placeholder="Enter city"
                value={formData.city}
                onChange={handleChange}
                required
              />

              <label htmlFor="state">State</label>
              <input
                id="state"
                type="text"
                name="state"
                placeholder="Enter state"
                value={formData.state}
                onChange={handleChange}
                required
              />

              <label htmlFor="pinCode">PIN Code</label>
              <input
                id="pinCode"
                type="text"
                name="pinCode"
                placeholder="6-digit PIN code"
                value={formData.pinCode}
                onChange={handleChange}
                maxLength={6}
                required
              />
            </>
          ) : (
            <>
              <label htmlFor="email">Email Address</label>
              <input
                id="email"
                type="email"
                name="email"
                placeholder="Enter your email address"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </>
          )}

          {error && (
            <p className={styles.errorMessage}>
              {error}
            </p>
          )}

          <button type="submit" className={styles.submitButton}>
            Submit Claim Details
          </button>
        </form>
      )}

      {status === 'Submitted' && (
        <div className={styles.statusMessage}>
          <h3>Claim Submitted Successfully!</h3>
          <p>
            Your details have been submitted. Please wait for
            verification.
          </p>
        </div>
      )}

      {status === 'Processing' && (
        <div className={styles.statusMessage}>
          <h3>Claim Under Processing</h3>
          <p>Your claim is being verified by VELOOP.</p>
        </div>
      )}

      {status === 'Completed' && (
        <div className={styles.statusMessage}>
          <h3>Prize Claim Completed 🎉</h3>
          <p>Your prize claim has been completed successfully.</p>
        </div>
      )}

      {status === 'Expired' && (
        <div className={styles.statusMessage}>
          <h3>Claim Expired</h3>
          <p>The deadline to claim this prize has expired.</p>
        </div>
      )}
    </div>
  )
}

export default ClaimPrize
