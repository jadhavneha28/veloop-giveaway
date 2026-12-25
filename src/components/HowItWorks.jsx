
import { useNavigate } from 'react-router-dom'

function HowItWorks() {
  const navigate = useNavigate()

  const steps = [
    {
      number: '01',
      icon: '👤',
      title: 'Signup / Login',
      description: 'Create your account or login to get started.',
      action: () => navigate('/signup'),
    },
    {
      number: '02',
      icon: '✅',
      title: 'Complete Task',
      description: 'Complete the available tasks to participate.',
      action: () => navigate('/picture-puzzle'),
    },
    {
      number: '03',
      icon: '🎟️',
      title: 'Get Entries',
      description: 'Earn entries and increase your winning chances.',
      action: () => navigate('/get-entries'),
    },
    {
      number: '04',
      icon: '🏆',
      title: 'Win Rewards',
      description: 'Wait for the results and win exciting rewards.',
      action: () => navigate('/winners'),
    },
  ]

  const handleViewRules = () => {
    navigate('/rules')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <aside id="how-it-works" className="how-it-works participate-section">

      <div className="participate-heading">
        <span>✨ SIMPLE PROCESS</span>
        <h2>How to Participate</h2>
        <p>Win exciting rewards in four easy steps.</p>
      </div>

      <div className="participate-steps">

        {steps.map((step) => (
          <div
            className="participate-step"
            key={step.number}
            onClick={step.action}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                step.action()
              }
            }}
          >
            <div className="participate-icon">
              {step.icon}
            </div>

            <div className="participate-info">
              <span>STEP {step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </div>
          </div>
        ))}

      </div>

      <button
        type="button"
        className="view-rules-button"
        onClick={handleViewRules}
      >
        View Rules and Guidelines →
      </button>

    </aside>
  )
}

export default HowItWorks
