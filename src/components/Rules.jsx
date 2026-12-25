
import styles from './Rules.module.css'

function Rules() {
  const rules = [
    {
      title: '1. Eligibility',
      description: 'Participants must meet the eligibility requirements mentioned in each giveaway.',
    },
    {
      title: '2. Entry Fee',
      description: 'Each giveaway has a specified entry fee and currency. Check the cost before joining.',
    },
    {
      title: '3. Winner Selection',
      description: 'Winner selection details will be shared according to the rules of each giveaway.',
    },
    {
      title: '4. Prize Claim',
      description: 'Winners must provide the required details to claim their prizes.',
    },
    {
      title: '5. Duplicate Entries',
      description: 'Once a user joins a giveaway, duplicate entries are not allowed.',
    },
    {
      title: '6. Refund Policy',
      description: 'Refund policy details will be announced when officially finalized.',
    },
  ]

  return (
    <section id="rules-guidelines" className={styles.rulesSection}>
      <h2>Rules & Guidelines</h2>

      <p className={styles.rulesSubtitle}>
        Please read all rules carefully before participating in any giveaway.
      </p>

      <div className={styles.rulesContent}>
        {rules.map((rule) => (
          <div className={styles.ruleItem} key={rule.title}>
            <h3>{rule.title}</h3>
            <p>{rule.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Rules
