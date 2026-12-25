
import styles from './Loader.module.css'

function Loader({ message = 'Preparing your rewards...' }) {
  return (
    <div
      className={styles.loaderOverlay}
      role="status"
      aria-live="polite"
      aria-label={message}
    >
      <div className={styles.loaderContent}>
        <div className={styles.giftLoader}>
          <div className={styles.giftLid}></div>
          <div className={styles.giftBox}></div>
          <div className={styles.giftRibbon}></div>
        </div>

        <h2>VELOOP<span>.</span></h2>
        <p>{message}</p>

        <div className={styles.loadingDots} aria-hidden="true">
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </div>
  )
}

export default Loader
