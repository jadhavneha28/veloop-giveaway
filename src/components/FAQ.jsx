
import { useState } from 'react'
import styles from './FAQ.module.css'

const faqs = [
  {
    question: 'How can I participate in a giveaway?',
    answer: 'Choose your favourite giveaway, check the entry fee and click Join Now.'
  },
  {
    question: 'What are VEs, SVEs and Tokens?',
    answer: 'They are the different currencies used for participating in specific giveaways.'
  },
  {
    question: 'Can I join multiple giveaways?',
    answer: 'Yes, you can join multiple giveaways if you have sufficient balance.'
  },
  {
    question: 'How will I know if I win?',
    answer: 'Winner details will be displayed after the respective giveaway ends.'
  },
  {
    question: 'How can winners claim their prizes?',
    answer: 'Winners will need to submit the required claim details for their prize.'
  },
  {
    question: 'Can I join the same giveaway more than once?',
    answer: 'Duplicate entries are not allowed in the current participation flow.'
  }
]

function FAQ() {
  const [openIndex, setOpenIndex] = useState(null)

  const toggleFAQ = (index) => {
    setOpenIndex((currentIndex) =>
      currentIndex === index ? null : index
    )
  }

  return (
    <section
      className={styles.faqSection}
      id="faq"
      aria-labelledby="faq-heading"
    >
      <h2 id="faq-heading">Frequently Asked Questions</h2>

      <p>Find answers to common questions about VELOOP giveaways.</p>

      <div className={styles.faqList}>
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index
          const questionId = `faq-question-${index}`
          const answerId = `faq-answer-${index}`

          return (
            <div className={styles.faqItem} key={questionId}>
              <button
                type="button"
                id={questionId}
                className={styles.faqQuestion}
                onClick={() => toggleFAQ(index)}
                aria-expanded={isOpen}
                aria-controls={answerId}
              >
                {faq.question}

                <span aria-hidden="true">
                  {isOpen ? '−' : '+'}
                </span>
              </button>

              {isOpen && (
                <div
                  className={styles.faqAnswer}
                  id={answerId}
                  role="region"
                  aria-labelledby={questionId}
                >
                  {faq.answer}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </section>
  )
}

export default FAQ
