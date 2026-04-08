import styles from "./Header.module.css";

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.topBar}>
        <div className={styles.container}>
          <span className={styles.ticker}>
            <span className={styles.tickerDot} />
            WTI $78.42 &nbsp;|&nbsp; WCS $61.18 &nbsp;|&nbsp; Natural Gas $2.84
          </span>
          <span className={styles.tagline}>Canada&apos;s Oil &amp; Gas Job Board</span>
        </div>
      </div>

      <div className={styles.hero}>
        <div className={styles.container}>
          <div className={styles.logoRow}>
            <div className={styles.logoIcon}>
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                <rect width="32" height="32" rx="4" fill="#e8a020" />
                <rect x="14" y="4" width="4" height="16" fill="#0a0a08" />
                <rect x="8" y="10" width="16" height="4" fill="#0a0a08" />
                <path d="M10 20 L16 28 L22 20" stroke="#0a0a08" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <h1 className={styles.wordmark}>OIL JOBS</h1>
          </div>
          <p className={styles.subtitle}>
            Drilling. Operations. Engineering. Field Work.
            <br />
            <span className={styles.subtitleAccent}>
              {/* prettier-ignore */}
              The careers that power Canada.
            </span>
          </p>
          <div className={styles.stats}>
            <div className={styles.stat}>
              <span className={styles.statNum}>6</span>
              <span className={styles.statLabel}>Open Roles</span>
            </div>
            <div className={styles.statDivider} />
            <div className={styles.stat}>
              <span className={styles.statNum}>6</span>
              <span className={styles.statLabel}>Companies Hiring</span>
            </div>
            <div className={styles.statDivider} />
            <div className={styles.stat}>
              <span className={styles.statNum}>AB</span>
              <span className={styles.statLabel}>Province</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
