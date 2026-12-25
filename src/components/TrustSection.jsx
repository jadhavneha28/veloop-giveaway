
import styles from './TrustSection.module.css'

function TrustSection() {
  const trustItems = [
    {
      icon: '🔍',
      title: '100% Transparent',
      description: 'Giveaway rules and participation details are clearly displayed.',
    },
    {
      icon: '🔒',
      title: 'Secure',
      description: 'User information is handled responsibly.',
    },
    {
      icon: '⚖️',
      title: 'Fair Participation',
      description: 'Participation rules are clearly explained to everyone.',
    },
    {
      icon: '🏆',
      title: 'Reward Transparency',
      description: 'Prize details are clearly displayed for every giveaway.',
    },
  ]

  return (
    <section className={styles.trustSection}>

      <div className={styles.trustGrid}>
        {trustItems.map((item) => (
          <div className={styles.trustCard} key={item.title}>
            <div className={styles.trustIcon}>
              {item.icon}
            </div>

            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default TrustSection
