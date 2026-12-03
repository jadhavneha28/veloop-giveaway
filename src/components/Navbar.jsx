
import '../styles/Navbar.css'

function Navbar() {
  return (
    <nav className="navbar">
      <a href="/" className="logo">
        VELOOP<span>.</span>
      </a>

      <div className="nav-links">
        <a href="#home">Home</a>
        <a href="#giveaways">GiveAways</a>
        <a href="#how-it-works">How It Works</a>
        <a href="#faq">FAQ</a>
      </div>

      <div className="nav-buttons">
        <button className="login-btn">Login</button>
        <button className="signup-btn">Sign Up</button>
      </div>
    </nav>
  )
}

export default Navbar
